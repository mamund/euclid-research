/** Offline formal controller lifecycle checks; no hosted inference. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, writeFile, rm, cp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:net';
import { formal, verify } from '../controller/formal.js';
import { experiment } from '../controller/experiment.js';

const read = async path => JSON.parse(await readFile(path, 'utf8'));
const ledger = async dir => (await readFile(join(dir, 'attempts.jsonl'), 'utf8')).trim().split('\n').map(JSON.parse);
async function temporary(fn) {
    const root = await mkdtemp(join(tmpdir(), 'euclid-formal-'));
    try { await fn(root); } finally { await rm(root, { recursive: true, force: true }); }
}
async function simulated(slot, options, output, tokens = 20) {
    slot = structuredClone(slot);
    const probe = createServer();
    await new Promise(resolve => probe.listen(0, '127.0.0.1', resolve));
    slot.harness.entryUri = `http://127.0.0.1:${probe.address().port}/`;
    await new Promise(resolve => probe.close(resolve));
    return experiment(slot, { ...options, progress: false, modelFactory: () => ({
        provenance: async () => ({ name: slot.harness.model.name, provider: 'ollama', execution: 'cloud', provenanceVerified: false, options: slot.harness.model.options }),
        generate: async () => {
            if (output instanceof Error) throw output;
            return { output, metrics: { inputTokens: tokens, outputTokens: 1 } };
        }
    }) });
}
const stop = '{"action":"stop","outcome":"failure","result":"offline test"}';
test('formal lifecycle retains malformed action, pauses on infrastructure error and audits slots', async () => temporary(async root => {
    const { plan } = await verify();
    let count = 0;
    const execute = (slot, options) => {
        assert.equal(slot.id, plan.slots[count].id);
        return simulated(slot, options, [stop, 'invalid JSON', Error('simulated provider failure')][count++]);
    };
    const args = { phase: 'F1', batch: 'test', root, commit: 'offline-test', execute };
    await assert.rejects(formal(args), /Paused at/);
    assert.equal(count, 3);
    const dir = join(root, 'test');
    const rows = await ledger(dir);
    assert.equal(rows.length, 6);
    assert.deepEqual(rows.filter(r => r.event === 'completed').map(r => [r.result.reason, r.result.validity]), [['agent-stop','valid'],['malformed-action','valid'],['model-error','incomplete']]);
    await assert.rejects(formal(args), /manual review/);
    assert.equal(count, 3);
    const registry = await read(join(dir, 'cohort-registry.json'));
    assert.equal(registry.runs.length, 2);
    const paths = rows.filter(r => r.event === 'completed' && r.result.validity === 'valid').map(r => r.result.path);
    const out = join(root, 'analysis');
    execFileSync(process.execPath, ['analysis/analyze.js', ...paths, '--cohort-registry', join(dir, 'cohort-registry.json'), '--out', out]);
    const issues = await read(join(out, 'issues.json'));
    assert.deepEqual(issues, []);
    const audit = await read(join(out, 'plan.json'));
    assert.equal(audit.slots.filter(s => s.status === 'valid').length, 2);
    assert.equal(audit.slots.filter(s => s.status === 'unexecuted').length, 1510);
    assert.equal(audit.comparisonEligibleRunIds.length, 0);
}));
test('formal resource ceiling suspends between runs and prevents F2 before F1 completion', async () => temporary(async root => {
    const { plan } = await verify();
    let count = 0;
    const args = { phase: 'F1', batch: 'test', root, commit: 'offline-test', execute: (slot, options) => {
        count++;
        return simulated(slot, options, stop, plan.ceilings.tokens);
    } };
    await assert.rejects(formal(args), /Administrative ceiling/);
    assert.equal(count, 1);
    await assert.rejects(formal(args), /Administrative ceiling/);
    await assert.rejects(formal({ ...args, phase: 'F2' }), /F1 incomplete/);
    assert.equal(count, 1);
}));
test('apparatus mismatch refuses execution in isolated copy', async () => temporary(async root => {
    const { manifest } = await verify();
    for (const path of [...Object.keys(manifest.files), 'research/formal/plans/plan-v0.1.json', 'research/formal/plans/apparatus-v0.1.json']) {
        await cp(path, join(root, path), { recursive: true });
    }
    await writeFile(join(root, 'prompts/baseline.txt'), 'changed');
    const module = resolve('controller/formal.js');
    const script = `import { formal } from ${JSON.stringify('file://' + module)}; await formal({phase:'F1',commit:'test',execute:()=>{throw Error('unexpected inference')}});`;
    assert.throws(() => execFileSync(process.execPath, ['--input-type=module', '-e', script], { cwd: root, stdio: 'pipe' }), e => e.stderr.toString().includes('Apparatus mismatch: prompts/baseline.txt'));
}));
