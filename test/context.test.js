/**
 * EUCLID Research
 * File: test/context.test.js
 *
 * Purpose: Context budget regression tests.
 *
 * Responsibilities: Check byte accounting, policy estimates and context-limit handling.
 *
 * Boundaries: Use controlled model configuration and responses.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { contextBudget, createModel } from '../models/ollama.js';
import { run } from '../harness/runner.js';
const modelConfig = {
    provider: 'ollama',
    endpoint: 'http://localhost:11434',
    name: 'mock',
    options: { num_ctx: 2048, num_predict: 256 }
};

test('context accounting distinguishes bytes and estimates', () => {
    const input = 'é'.repeat(1000);
    const strict = contextBudget(input, modelConfig);
    const pilot = contextBudget(input, { ...modelConfig, contextPolicy: 'development-estimate' });
    assert.equal(strict.inputBytes, 2000);
    assert.equal(strict.withinBudget, false);
    assert.equal(pilot.estimatedInputTokens, 1000);
    assert.equal(pilot.withinBudget, true);
    assert.equal(pilot.verified, false);
});

test('context rejection is distinct and recorded before inference', async () => {
    const events = [];
    const model = createModel({ ...modelConfig, options: { num_ctx: 100, num_predict: 20 } });
    const result = await run({
        model: modelConfig,
        prompt: 'p',
        goal: 'test',
        entryUri: 'http://localhost:8080/',
        inputs: {},
        limits: { maxSteps: 1, maxRequests: 1, timeoutMs: 5000 }
    }, {
        prompt: 'p'.repeat(200),
        model,
        record: async (type, data) => events.push({ type, data })
    });
    assert.equal(result.reason, 'context-limit');
    assert.equal(result.requests, 0);
    assert.equal(events.find(e => e.type === 'model.context').data.withinBudget, false);
    assert.equal(events.some(e => e.type === 'model.response'), false);
});

test('pilot sends full input and retains reported counts', async () => {
    const original = globalThis.fetch;
    const input = 'x'.repeat(2000);
    try {
        globalThis.fetch = async (u, o) => {
            assert.equal(JSON.parse(o.body).prompt, input);
            return {
                ok: true,
                json: async () => ({
                    response: '{}',
                    done: true,
                    prompt_eval_count: 700,
                    eval_count: 2
                })
            };
        };
        const r = await createModel({ ...modelConfig, contextPolicy: 'development-estimate' }).generate(input);
        assert.equal(r.context.reportedInputTokens, 700);
        assert.equal(r.context.verified, false);
    }
    finally {
        globalThis.fetch = original;
    }
});
