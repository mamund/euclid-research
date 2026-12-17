/**
 * EUCLID Research
 * File: test/conditioning.test.js
 *
 * Purpose: Model conditioning regression tests.
 *
 * Responsibilities: Check the harness input and Ollama request construction.
 *
 * Boundaries: Use controlled responses to inspect conditioning without live inference.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../harness/runner.js';
import { createModel } from '../models/ollama.js';
const config = {
    model: {
        provider: 'mock',
        endpoint: 'http://localhost:11434',
        name: 'mock',
        options: {}
    },
    prompt: 'p',
    goal: 'test',
    entryUri: 'http://localhost:8080/',
    inputs: {},
    limits: { maxSteps: 1, maxRequests: 1, timeoutMs: 5000 }
};

test('configurable output boundary is recorded and transmitted', async () => {
    for (const instruction of ['', 'Next action only.']) {
        let input;
        const r = await run({ ...config, outputInstruction: instruction }, {
            prompt: 'p',
            record: async (t, d) => {
                if (t === 'model.request')
                    input = d.input;
            },
            model: {
                generate: async (ctx) => {
                    assert.equal(ctx, input);
                    assert.equal(ctx, 'p\n' + JSON.stringify({ goal: config.goal, entryUri: config.entryUri, inputs: {} }) + (instruction ? '\n\n' + instruction : ''));
                    return {
                        output: '{"action":"stop","outcome":"success","result":"done"}'
                    };
                }
            }
        });
        assert.equal(r.reason, 'agent-stop');
    }
});

test('Ollama raw flag is transmitted', async () => {
    const original = globalThis.fetch;
    try {
        for (const raw of [true, false]) {
            globalThis.fetch = async (u, o) => {
                assert.equal(JSON.parse(o.body).raw, raw);
                return { ok: true, json: async () => ({ response: '{}', done: true }) };
            };
            await createModel({
                provider: 'ollama',
                endpoint: 'http://localhost:11434',
                name: 'mock',
                raw,
                options: { num_ctx: 8192 }
            }).generate('p');
        }
    }
    finally {
        globalThis.fetch = original;
    }
});
