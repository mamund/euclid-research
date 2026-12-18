/**
 * EUCLID Research
 * File: test/tasks-matrix.test.js
 * Purpose: Verify all representation treatments against normative examples.
 * Responsibilities: Compare HTTP representations and business outcomes.
 * Boundaries: Deterministic consumer; no model or production renderer oracle.
 * Runtime: Node.js 22+ (ES modules).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createTasksServer, loadFixture } from '../apis/tasks/server.js';

const examples = JSON.parse(await readFile(new URL('../research/representations/examples.json', import.meta.url)));
const fixture = await loadFixture();
for (const [treatment, expected] of Object.entries(examples)) {
    test(`U1 HTTP contract ${treatment}`, async t => {
        const { server, store, uriMap } = createTasksServer(fixture, { treatment, uriMode: 'U1' });
        const addresses = uriMap.evidence().addresses;
        const translate = path => addresses[path] ?? uriMap.evidence().addresses[path];
        const opaque = rep => {
            const copy = structuredClone(rep);
            for (const a of copy.affordances ?? []) a.href = translate(a.href);
            return copy;
        };
        await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
        t.after(() => new Promise(resolve => server.close(resolve)));
        const origin = `http://127.0.0.1:${server.address().port}`;
        async function call(path, status, method = 'GET', body) {
            const response = await fetch(origin + (translate(path.split('?')[0]) ?? path.split('?')[0]) + (path.includes('?') ? '?' + path.split('?')[1] : ''), { method, ...(body === undefined ? {} : {
                headers: { 'content-type': 'application/json' }, body: JSON.stringify(body)
            }) });
            assert.equal(response.status, status, `${method} ${path}`);
            if (status === 204) return null;
            assert.match(response.headers.get('content-type'), /^application\/json/);
            return response.json();
        }
        assert.equal((await fetch(origin + '/tasks')).status, 404);
        assert.equal((await fetch(origin + '/tasks/101')).status, 404);
        assert.deepEqual(await call('/', 200), opaque(expected.root));
        assert.deepEqual(await call('/tasks', 200), opaque(expected.collection));
        assert.deepEqual(await call('/tasks/101', 200), opaque(expected.item));
        const filtered = structuredClone(expected.collection);
        filtered.data.tasks = fixture.tasks.filter(task => task.completed);
        if (filtered.affordances) filtered.affordances = filtered.affordances.filter(a =>
            a.rel !== 'readTask' || ['/tasks/102', '/tasks/105'].includes(a.href));
        assert.deepEqual(await call('/tasks?completed=true', 200), opaque(filtered));
        const created = { id: '106', title: 'Matrix test', description: '', completed: false, dateDue: null };
        function item(data) {
            const rep = structuredClone(expected.item);
            rep.data = data;
            for (const a of rep.affordances ?? []) a.href = a.href.replace('/tasks/101', `/tasks/${data.id}`);
            return opaque(rep);
        }
        assert.deepEqual(await call('/tasks', 201, 'POST', { title: created.title }), item(created));
        created.description = 'Updated';
        assert.deepEqual(await call('/tasks/106', 200, 'PATCH', { description: created.description }), item(created));
        created.completed = true;
        assert.deepEqual(await call('/tasks/106/markCompleted', 200, 'POST'), item(created));
        created.completed = false;
        assert.deepEqual(await call('/tasks/106/markIncomplete', 200, 'POST'), item(created));
        created.dateDue = '2027-01-20';
        assert.deepEqual(await call('/tasks/106/updateDateDue', 200, 'POST', { dateDue: created.dateDue }), item(created));
        await call('/tasks/106', 400, 'PATCH', { unknown: true });
        await call('/tasks/106', 204, 'DELETE');
        assert.deepEqual(store.snapshot(), { tasks: fixture.tasks, nextId: 107 });
    });
}

test('U1 mapping is reproducible and preserves shared routes', async () => {
    const { createUriMap } = await import('../apis/tasks/uri-map.js');
    const a = createUriMap('U1'), b = createUriMap('U1', a.evidence().seed), c = createUriMap('U1');
    for (const map of [a, b, c]) map.register('101');
    assert.deepEqual(a.evidence(), b.evidence());
    assert.notEqual(a.binding('readTask', '101').href, c.binding('readTask', '101').href);
    assert.equal(a.binding('readTask', '101').href, a.binding('updateTask', '101').href);
    assert.equal(a.binding('listTasks').href, a.binding('createTask').href);
    assert.equal(a.resolve('/tasks'), null);
    assert.equal(a.resolve('/r/' + '0'.repeat(32)), null);
});
