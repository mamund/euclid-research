/** Offline qualification plan, ledger and evidence classification checks. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'node:net';
import { preflight } from '../controller/preflight.js';
import { experiment } from '../controller/experiment.js';
import { cohortIdentity } from '../analysis/cohort.js';

const plan = JSON.parse(await readFile('research/formal/preflight/plan-v0.1.json'));
test('F0 plan preserves reference controls and six matched cases per model', async () => {
    const groups = new Map();
    for (const slot of plan.slots) {
        const base = JSON.parse(await readFile(`experiments/reference/${slot.goalId}.json`));
        base.harness.model.name = slot.harness.model.name;
        assert.deepEqual(slot.harness, base.harness);
        const name = slot.harness.model.name;
        groups.set(name, [...(groups.get(name) ?? []), `${slot.goalId}/${slot.environment.treatment}/${slot.environment.uriMode}`]);
    }
    assert.equal(groups.size, 3);
    for (const cases of groups.values()) assert.deepEqual(cases.sort(), [...groups.values()][0].sort());
    assert.equal(plan.slots.length, 18);
});
test('F0 sequential ledger retains failures and pauses on infrastructure error', async () => {
    const root = await mkdtemp(join(tmpdir(), 'euclid-f0-'));
    try {
        let count = 0;
        const dir = await preflight({ root, execute: async () => {
            count++;
            return { validity: 'preflight-only', evaluation: 'failure', reason: 'malformed-action' };
        } });
        assert.equal(count, 18);
        assert.equal((await readFile(join(dir, 'attempts.jsonl'), 'utf8')).trim().split('\n').length, 36);
        count = 0;
        await assert.rejects(preflight({ root, execute: async () => {
            count++;
            return { validity: 'preflight-only', reason: 'model-error' };
        } }), /paused/);
        assert.equal(count, 1);
    } finally { await rm(root, { recursive: true, force: true }); }
});
test('F0 controller records preflight classification and excludes formal eligibility', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'euclid-f0-controller-'));
    try {
        const slot = structuredClone(plan.slots[0]);
        const probe = createServer();
        await new Promise(resolve => probe.listen(0, "127.0.0.1", resolve));
        slot.harness.entryUri = `http://127.0.0.1:${probe.address().port}/`;
        await new Promise(resolve => probe.close(resolve));
        const result = await experiment(slot, { evidenceDir: dir, modelFactory: () => ({
            provenance: async () => ({ name: 'scripted' }),
            generate: async () => ({ output: '{"action":"stop","outcome":"failure","result":"test"}' })
        }) });
        assert.equal(result.validity, 'preflight-only');
        const events = (await readFile(result.path, 'utf8')).trim().split('\n').map(JSON.parse);
        assert.equal(events.find(e => e.type === 'run.started').data.manifest.classification, 'preflight');
        assert.equal(cohortIdentity({ classification: 'preflight' }).formalEligible, false);
    } finally { await rm(dir, { recursive: true, force: true }); }
});
