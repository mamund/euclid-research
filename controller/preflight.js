/**
 * EUCLID Research
 * Sequential F0 qualification runner. No formal execution is authorized here.
 * Preserve each attempt and stop on infrastructure errors for manual review.
 */
import { readFile, mkdir, writeFile, appendFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { experiment } from './experiment.js';

export async function preflight({ execute = experiment, root = 'evidence/local/preflight' } = {}) {
    const bytes = await readFile('research/formal/preflight/plan-v0.1.json');
    const plan = JSON.parse(bytes);
    if (plan.classification !== 'preflight' || plan.slots.length !== 18 ||
        new Set(plan.slots.map(s => s.id)).size !== 18 ||
        plan.slots.some(s => s.classification !== 'preflight' || s.harness.model.endpoint !== 'https://ollama.com')) {
        throw Error('Invalid qualification plan');
    }
    const dir = join(root, randomUUID());
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, 'plan.json'), bytes, { flag: 'wx' });
    const ledger = join(dir, 'attempts.jsonl');
    const digest = createHash('sha256').update(bytes).digest('hex');
    for (const [index, slot] of plan.slots.entries()) {
        const start = { slot: slot.id, index, digest, started: new Date().toISOString() };
        await appendFile(ledger, JSON.stringify({ ...start, event: 'started' }) + '\n');
        let result;
        try {
            result = await execute(slot, { evidenceDir: dir, progress: true });
        } catch (error) {
            result = { validity: 'incomplete', error: error.message };
        }
        await appendFile(ledger, JSON.stringify({ ...start, event: 'completed', ended: new Date().toISOString(), result }) + '\n');
        if (result.validity !== 'preflight-only' || ['model-error', 'transport-error', 'timeout'].includes(result.reason)) {
            throw Error(`Qualification paused at ${slot.id}; review ${ledger}`);
        }
    }
    return dir;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    try {
        if (!process.env.OLLAMA_API_KEY) throw Error('OLLAMA_API_KEY required');
        console.log(await preflight());
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}
