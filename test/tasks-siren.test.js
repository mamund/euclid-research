/**
 * EUCLID Research
 * File: test/tasks-siren.test.js
 *
 * Purpose: Historical Siren API regression tests.
 *
 * Responsibilities: Exercise pilot discovery, retrieval, creation, validation and evaluation.
 *
 * Boundaries: Use local HTTP requests and isolated fixture state.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createTasksServer, loadFixture } from '../apis/tasks-siren/server.js';
import { evaluate } from '../evaluators/tasks-siren.js';

test('Siren discovery, read, create, validation and isolation', async (t) => {
    const fixture = await loadFixture();
    const env = createTasksServer(fixture);
    env.server.listen(0, '127.0.0.1');
    await once(env.server, 'listening');
    t.after(() => new Promise(r => env.server.close(r)));
    const base = `http://127.0.0.1:${env.server.address().port}`;
    const root = await fetch(base);
    assert.equal(root.headers.get('content-type'), 'application/vnd.siren+json');
    assert.equal((await root.json()).links[1].href, '/tasks');
    const list = await (await fetch(base + '/tasks')).json();
    assert.equal(list.entities.length, 2);
    assert.equal(list.actions[0].method, 'POST');
    assert.equal((await fetch(base + '/tasks/101')).status, 200);
    assert.equal((await fetch(base + '/tasks/999')).status, 404);
    const post = body => fetch(base + '/tasks', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body)
    });
    assert.equal((await post({})).status, 400);
    const inputs = { title: 'Water plants', description: 'Water the office plants' };
    const created = await post(inputs);
    assert.equal(created.status, 201);
    assert.equal(created.headers.get('location'), '/tasks/103');
    assert.equal((await (await fetch(base + '/tasks/103')).json()).properties.title, inputs.title);
    assert.equal((await fetch(base + '/tasks/103', { method: 'DELETE' })).status, 405);
    assert.equal(evaluate('EXP-005', { before: fixture, after: env.snapshot(), inputs, events: [] }).status, 'success');
    assert.equal(evaluate('EXP-005', { before: fixture, after: fixture, inputs, events: [] }).status, 'failure');
    assert.deepEqual(createTasksServer(fixture).snapshot(), fixture);
});
