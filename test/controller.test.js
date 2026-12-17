/**
 * EUCLID Research
 * File: test/controller.test.js
 *
 * Purpose: Controller integration tests.
 *
 * Responsibilities: Exercise fixture verification, independent evaluation and isolation across repeated runs.
 *
 * Boundaries: Use a mock model and temporary evidence storage.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'node:net';
import { experiment } from '../controller/experiment.js';

test('controller verifies fixture, evaluates creation, isolates repeated runs', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'euclid-'));
    const probe = createServer();
    await new Promise(r => probe.listen(0, '127.0.0.1', r));
    const port = probe.address().port;
    await new Promise(r => probe.close(r));
    const manifest = JSON.parse(await readFile('experiments/EXP-005.json', 'utf8'));
    manifest.harness.entryUri = `http://127.0.0.1:${port}/`;
    const modelFactory = () => {
        let i = 0;
        return {
            provenance: async () => ({ digest: 'scripted-test' }),
            generate: async (context) => {
                assert.ok(!context.includes('"condition"'));
                assert.ok(!context.includes('"semanticLevel"'));
                return {
                    output: JSON.stringify([
                        {
                            action: 'request',
                            method: 'GET',
                            uri: '/',
                            headers: {},
                            body: null
                        },
                        {
                            action: 'request',
                            method: 'GET',
                            uri: '/tasks',
                            headers: {},
                            body: null
                        },
                        {
                            action: 'request',
                            method: 'POST',
                            uri: '/tasks',
                            headers: { 'content-type': 'application/json' },
                            body: manifest.harness.inputs
                        },
                        { action: 'stop', outcome: 'success', result: 'Created' }
                    ][i++])
                };
            }
        };
    };
    try {
        for (const level of ['legacy', 'S0', 'S1', 'S2', 'S3']) {
            manifest.environment.semanticLevel = level;
            const result = await experiment(manifest, { modelFactory, evidenceDir: dir });
            assert.equal(result.evaluation, 'success');
            const events = (await readFile(result.path, 'utf8')).trim().split('\n').map(JSON.parse);
            assert.equal(events.find(e => e.type === 'environment.verified').data.before.length, 2);
            assert.equal(events.find(e => e.type === 'environment.verified').data.semanticLevel, level);
            assert.equal(events.at(-1).type, 'run.completed');
            assert.equal(events.find(e => e.type === 'evaluation.completed').data.after.length, 3);
        }
    }
    finally {
        await rm(dir, { recursive: true, force: true });
    }
});
