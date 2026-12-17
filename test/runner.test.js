/**
 * EUCLID Research
 * File: test/runner.test.js
 *
 * Purpose: Harness execution regression tests.
 *
 * Responsibilities: Exercise the model-driven loop and bounded HTTP interactions.
 *
 * Boundaries: Use controlled model responses rather than live inference.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { run } from '../harness/runner.js';
const config = {
    model: {
        provider: 'mock',
        endpoint: 'http://localhost:11434',
        name: 'mock',
        options: {}
    },
    prompt: 'prompt.txt',
    goal: 'test',
    entryUri: 'http://localhost:8080/',
    inputs: {},
    limits: { maxSteps: 3, maxRequests: 2, timeoutMs: 5000 }
};
const stop = { action: 'stop', outcome: 'success', result: 'done' };

test('HTTP interaction and context', async () => {
    const server = createServer((req, res) => {
        res.writeHead(404);
        res.end('missing');
    });
    await new Promise(r => server.listen(0, '127.0.0.1', r));
    try {
        const c = {
            ...config,
            entryUri: `http://127.0.0.1:${server.address().port}/`
        };
        const events = [];
        let i = 0;
        const result = await run(c, {
            prompt: 'p',
            record: async (type, data) => events.push({ type, data }),
            model: {
                async generate(ctx) {
                    const suffix = "\n\nReturn only your next JSON action.";
                    assert.ok(ctx.endsWith(suffix));
                    assert.equal(ctx.split(suffix).length, 2);
                    if (i++) {
                        const history = JSON.parse(ctx.slice(0, -suffix.length).split("\n").at(-1));
                        assert.deepEqual(Object.keys(history), ["previousAction", "observation"]);
                        assert.deepEqual(history.previousAction, {
                            action: "request",
                            method: "GET",
                            uri: "/",
                            headers: {},
                            body: null
                        });
                        assert.equal(history.observation.body, "missing");
                        return { output: JSON.stringify(stop) };
                    }
                    return {
                        output: JSON.stringify({
                            action: 'request',
                            method: 'GET',
                            uri: '/',
                            headers: {},
                            body: null
                        })
                    };
                }
            }
        });
        assert.equal(result.reason, 'agent-stop');
        assert.equal(result.requests, 1);
        assert.ok(events.filter(e => e.type === 'model.request').every(e => e.data.input.endsWith('Return only your next JSON action.')));
        assert.equal(events.find(e => e.type === 'http.response').data.status, 404);
    }
    finally {
        await new Promise(r => server.close(r));
    }
});

test('malformed output terminates', async () => {
    const r = await run(config, {
        prompt: 'p',
        record: async () => { },
        model: { generate: async () => ({ output: '```json' }) }
    });
    assert.equal(r.reason, 'malformed-action');
});

test('cross origin rejected', async () => {
    const r = await run(config, {
        prompt: 'p',
        record: async () => { },
        model: {
            generate: async () => ({
                output: JSON.stringify({
                    action: 'request',
                    method: 'GET',
                    uri: 'http://example.com/',
                    headers: {},
                    body: null
                })
            })
        }
    });
    assert.equal(r.reason, 'transport-error');
    assert.equal(r.requests, 0);
});
