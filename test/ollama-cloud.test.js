/**
 * EUCLID Research
 * File: test/ollama-cloud.test.js
 *
 * Purpose: Ollama cloud adapter regression tests.
 *
 * Responsibilities: Check authentication, provenance, generation and local credential isolation.
 *
 * Boundaries: Mock fetch and restore environment variables after testing.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createModel } from '../models/ollama.js';

test('cloud authentication, provenance, generation and local isolation', async (t) => {
    const previous = process.env.OLLAMA_API_KEY;
    t.after(() => { if (previous === undefined)
        delete process.env.OLLAMA_API_KEY;
    else
        process.env.OLLAMA_API_KEY = previous; });
    const config = { provider: 'ollama', endpoint: 'https://ollama.com', name: 'example:latest', options: { num_ctx: 4096, num_predict: 256 } };
    delete process.env.OLLAMA_API_KEY;
    assert.throws(() => createModel(config), /OLLAMA_API_KEY/);
    process.env.OLLAMA_API_KEY = 'test-secret';
    const calls = [];
    let status = 200;
    t.mock.method(globalThis, 'fetch', async (url, options) => {
        calls.push({ url, options });
        return { ok: status === 200, status, json: async () => url.endsWith('/tags') ? { models: [{ name: config.name }] } : { response: '42', done: true } };
    });
    const model = createModel(config);
    const provenance = await model.provenance();
    assert.equal(provenance.provenanceVerified, false);
    assert.equal(provenance.digest, undefined);
    assert.ok(!JSON.stringify(provenance).includes('test-secret'));
    assert.equal((await model.generate('test')).output, '42');
    for (const call of calls) {
        assert.equal(call.options.headers.Authorization, 'Bearer test-secret');
        assert.equal(call.options.redirect, 'error');
    }
    assert.equal(JSON.parse(calls[1].options.body).prompt, 'test');
    for (const code of [401, 429, 503]) {
        status = code;
        await assert.rejects(model.generate('test'), new RegExp(`HTTP ${code}`));
    }
    status = 200;
    await createModel({ ...config, endpoint: 'http://localhost:11434' }).generate('test');
    assert.equal(calls.at(-1).options.headers.Authorization, undefined);
});
