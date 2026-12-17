/**
 * EUCLID Research
 * File: test/tasks.test.js
 *
 * Purpose: Revised Tasks API regression tests.
 *
 * Responsibilities: Exercise the domain store, HTTP routes, validation and fixture isolation.
 *
 * Boundaries: Use fresh in-memory state and local HTTP requests.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createTasksServer, loadFixture } from '../apis/tasks/server.js';
import { createStore, validDate } from '../apis/tasks/store.js';
const fixture = await loadFixture();

async function setup(t) {
    const { server, store } = createTasksServer(fixture);
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    t.after(() => new Promise(resolve => server.close(resolve)));
    return { store, async request(path, method = 'GET', data, contentType = 'application/json') {
            const response = await fetch(`http://127.0.0.1:${server.address().port}${path}`, { method, ...(data === undefined ? {} : { headers: { 'content-type': contentType }, body: typeof data === 'string' ? data : JSON.stringify(data) }) });
            const text = await response.text();
            return { status: response.status, headers: response.headers, body: text ? JSON.parse(text) : null };
        } };
}

test('store isolation, validation and reset', () => {
    const s = createStore(fixture);
    const copy = s.read('101');
    copy.title = 'changed';
    assert.equal(s.read('101').title, 'Buy Milk');
    assert.throws(() => s.create({ title: ' ' }));
    assert.equal(s.snapshot().nextId, 106);
    assert.equal(s.create({ title: ' new ' }).id, '106');
    s.delete('106');
    assert.equal(s.create({ title: 'next' }).id, '107');
    s.reset();
    assert.deepEqual(s.snapshot(), { tasks: fixture.tasks, nextId: 106 });
    assert.equal(validDate('2028-02-29'), true);
    assert.equal(validDate('2027-02-29'), false);
});

test('HTTP root, collection and item match normative S0A0', async (t) => {
    const { request } = await setup(t);
    const examples = JSON.parse(await (await import('node:fs/promises')).readFile(new URL('../research/representations/examples.json', import.meta.url), 'utf8')).S0A0;
    for (const [path, key] of [['/', 'root'], ['/tasks', 'collection'], ['/tasks/101', 'item']]) {
        const r = await request(path);
        assert.equal(r.status, 200);
        if (examples[key])
            assert.deepEqual(r.body, examples[key]);
        else
            assert.deepEqual(r.body.data, fixture.tasks[0]);
    }
});

test('HTTP filters exact, combined, strict date boundary and null exclusion', async (t) => {
    const { request } = await setup(t);
    for (const [query, ids] of [['title=Buy%20Milk', ['101']], ['title=buy%20milk', []], ['completed=true', ['102', '105']], ['completed=false&dueBefore=2027-01-11', ['101', '104']], ['dueBefore=2027-01-10', ['102', '104']], ['dueBefore=2027-01-08', []]]) {
        const r = await request('/tasks?' + query);
        assert.equal(r.status, 200);
        assert.deepEqual(r.body.data.tasks.map(x => x.id), ids);
    }
});

test('HTTP create, patch, completion actions, due date, delete and allocator', async (t) => {
    const { request, store } = await setup(t);
    let r = await request('/tasks', 'POST', { title: ' New ' });
    assert.equal(r.status, 201);
    assert.equal(r.headers.get('location'), '/tasks/106');
    assert.deepEqual(r.body.data, { id: '106', title: ' New ', description: '', completed: false, dateDue: null });
    r = await request('/tasks/106', 'PATCH', { description: 'updated', dateDue: '2028-02-29' });
    assert.equal(r.status, 200);
    assert.equal(r.body.data.title, ' New ');
    assert.equal(r.body.data.description, 'updated');
    for (const [action, completed] of [['markCompleted', true], ['markCompleted', true], ['markIncomplete', false]]) {
        r = await request('/tasks/106/' + action, 'POST');
        assert.equal(r.status, 200);
        assert.equal(r.body.data.completed, completed);
    }
    r = await request('/tasks/106/updateDateDue', 'POST', { dateDue: null });
    assert.equal(r.status, 200);
    assert.equal(r.body.data.dateDue, null);
    r = await request('/tasks/106', 'DELETE');
    assert.equal(r.status, 204);
    assert.equal(r.body, null);
    assert.equal((await request('/tasks/106')).status, 404);
    assert.equal((await request('/tasks', 'POST', { title: 'next' })).body.data.id, '107');
    store.reset();
    assert.deepEqual(store.snapshot(), { tasks: fixture.tasks, nextId: 106 });
});

test('HTTP rejects invalid requests without state changes', async (t) => {
    const { request, store } = await setup(t);
    const before = store.snapshot();
    for (const [path, method, data, status, media] of [
        ['/tasks', 'POST', {}, 400], ['/tasks', 'POST', { title: ' ' }, 400], ['/tasks', 'POST', { title: 'x', id: '1' }, 400], ['/tasks', 'POST', { title: 'x', completed: 'false' }, 400], ['/tasks', 'POST', { title: 'x', description: null }, 400], ['/tasks', 'POST', { title: 'x', dateDue: '2027-02-29' }, 400], ['/tasks', 'POST', '{', 400], ['/tasks', 'POST', 'x', 415, 'text/plain'], ['/tasks/101', 'PATCH', {}, 400], ['/tasks/101', 'PATCH', { title: 'changed', unknown: 1 }, 400], ['/tasks/101/updateDateDue', 'POST', { dateDue: null, title: 'x' }, 400], ['/tasks/101/markCompleted', 'POST', {}, 400], ['/tasks?completed=1', 'GET', undefined, 400], ['/tasks?title=x&title=y', 'GET', undefined, 400], ['/tasks?unknown=x', 'GET', undefined, 400], ['/tasks?dueBefore=2027-02-30', 'GET', undefined, 400], ['/tasks/999', 'GET', undefined, 404], ['/tasks/999', 'DELETE', undefined, 404], ['/tasks/999/markCompleted', 'POST', undefined, 404], ['/unknown', 'GET', undefined, 404], ['/tasks', 'PUT', {}, 405]
    ]) {
        const r = await request(path, method, data, media);
        assert.equal(r.status, status, `${method} ${path}`);
        assert.deepEqual(store.snapshot(), before);
    }
});
