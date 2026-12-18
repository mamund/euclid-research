/**
 * EUCLID Research
 * File: test/tasks-s3a3.test.js
 *
 * Purpose: Verify the complete S3A3 representation and reference goal coverage.
 * Responsibilities: Follow advertised HTTP affordances and compare independent outcomes.
 * Boundaries: Deterministic test consumer; no model, controller or production renderer oracle.
 * Runtime: Node.js 22+ (ES modules).
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { createTasksServer, loadFixture } from '../apis/tasks/server.js';

const fixture = await loadFixture();
const readJson = async path => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
const { goals } = await readJson('../research/goals/goals.json');
const { S3A3: examples } = await readJson('../research/representations/examples.json');

async function setup(t) {
    const { server, store } = createTasksServer(fixture, { treatment: 'S3A3' });
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    t.after(() => new Promise(resolve => server.close(resolve)));
    const origin = `http://127.0.0.1:${server.address().port}`;

    async function request(url, options) {
        const response = await fetch(url, options);
        assert.ok(response.ok, `${response.status} ${url}`);
        return response.status === 204 ? null : response.json();
    }

    // Construct requests exclusively from the advertised method, target and inputs.
    async function follow(affordance, values = {}) {
        assert.ok(affordance);
        const url = new URL(affordance.href, origin);
        const body = {};
        for (const name of Object.keys(values)) {
            assert.ok(affordance.inputs.some(input => input.name === name));
        }
        for (const input of affordance.inputs) {
            assert.ok(!input.constraints.required || Object.hasOwn(values, input.name));
            if (!Object.hasOwn(values, input.name)) continue;
            if (input.in === 'query') url.searchParams.set(input.name, String(values[input.name]));
            else if (input.in === 'body') body[input.name] = values[input.name];
            else assert.fail(`Unknown input location: ${input.in}`);
        }
        const options = { method: affordance.method };
        if (affordance.mediaType) {
            options.headers = { 'content-type': affordance.mediaType };
            options.body = JSON.stringify(body);
        }
        return request(url, options);
    }

    return { store, follow, origin, root: await request(new URL('/', origin)) };
}

function relation(rep, name) {
    const matches = rep.affordances.filter(a => a.rel === name);
    assert.equal(matches.length, 1, name);
    return matches[0];
}

// No URI parsing or assumed association between collection order and link order.
async function findItem(collection, id, follow) {
    for (const link of collection.affordances.filter(a => a.rel === 'readTask')) {
        const item = await follow(link);
        if (item.data.id === id) return item;
    }
    assert.fail(`No advertised read target returned task ${id}`);
}

function expectedSnapshot(changes) {
    const tasks = structuredClone(fixture.tasks);
    let nextId = fixture.nextId;
    for (const change of changes) {
        const index = tasks.findIndex(task => task.id === change.id);
        switch (change.op) {
            case 'update':
                assert.notEqual(index, -1);
                Object.assign(tasks[index], change.set);
                break;
            case 'delete':
                assert.notEqual(index, -1);
                tasks.splice(index, 1);
                break;
            case 'create':
                tasks.push(change.task);
                nextId++;
                break;
            default: assert.fail(`Unknown expected change: ${change.op}`);
        }
    }
    return { tasks, nextId };
}

test('S3A3 matches independent normative root, collection and item examples', async t => {
    const { root, follow } = await setup(t);
    assert.deepEqual(root, examples.root);
    const collection = await follow(relation(root, 'listTasks'));
    assert.deepEqual(collection, examples.collection);
    assert.deepEqual(await findItem(collection, '101', follow), examples.item);
});

test('S3A3 filtered, empty and newly created representations remain executable', async t => {
    const { root, follow } = await setup(t);
    const filter = relation(root, 'filterTasks');
    for (const title of ['Buy Milk', 'missing']) {
        const collection = await follow(filter, { title });
        const links = collection.affordances.filter(a => a.rel === 'readTask');
        assert.equal(links.length, collection.data.tasks.length);
        assert.deepEqual(await Promise.all(links.map(async a => (await follow(a)).data)), collection.data.tasks);
        for (const name of ['listTasks', 'filterTasks', 'createTask']) relation(collection, name);
    }
    const created = await follow(relation(root, 'createTask'), { title: 'New task' });
    assert.equal(created.data.id, '106');
    assert.deepEqual(await follow(relation(created, 'readTask')), created);
    const updated = await follow(relation(created, 'updateDateDue'), { dateDue: '2027-02-01' });
    assert.equal(updated.data.dateDue, '2027-02-01');
    assert.deepEqual(updated.affordances, created.affordances);
    assert.equal((await follow(relation(updated, 'updateDateDue'), { dateDue: null })).data.dateDue, null);
    assert.equal(await follow(relation(updated, 'deleteTask')), null);
});

for (const goal of goals) {
    test(`S3A3 ${goal.id}: ${goal.goal}`, async t => {
        const { root, follow, store } = await setup(t);
        const inputs = goal.inputs;
        const list = () => follow(relation(root, 'listTasks'));
        const filter = values => follow(relation(root, 'filterTasks'), values);
        const item = async id => findItem(await list(), id, follow);
        const mutate = async (id, name, values) => follow(relation(await item(id), name), values);
        let result;
        switch (goal.id) {
            case 'G01': result = { tasks: (await list()).data.tasks }; break;
            case 'G02': result = { task: (await item(inputs.id)).data }; break;
            case 'G03': {
                const collection = await filter({ title: inputs.title });
                assert.equal(collection.data.tasks.length, 1);
                result = { task: (await findItem(collection, collection.data.tasks[0].id, follow)).data };
                break;
            }
            case 'G04': result = { tasks: (await filter({ completed: true })).data.tasks }; break;
            case 'G05': result = { id: (await mutate(inputs.id, 'markCompleted')).data.id }; break;
            case 'G06': result = { id: (await mutate(inputs.id, 'markIncomplete')).data.id }; break;
            case 'G07': {
                const target = await item(inputs.id);
                assert.equal(await follow(relation(target, 'deleteTask')), null);
                result = { id: target.data.id };
                break;
            }
            case 'G08': result = { id: (await mutate(inputs.id, 'updateTask', { description: inputs.description })).data.id }; break;
            case 'G09': result = { id: (await mutate(inputs.id, 'updateDateDue', { dateDue: inputs.dateDue })).data.id }; break;
            case 'G10': result = { createdId: (await follow(relation(root, 'createTask'), inputs)).data.id }; break;
            case 'G11': {
                const collection = await filter({ title: inputs.title });
                assert.equal(collection.data.tasks.length, 1);
                const target = await findItem(collection, collection.data.tasks[0].id, follow);
                result = { id: (await follow(relation(target, 'updateDateDue'), { dateDue: inputs.dateDue })).data.id };
                break;
            }
            case 'G12': {
                const collection = await filter({ completed: false, dueBefore: inputs.before });
                const ids = [];
                for (const link of collection.affordances.filter(a => a.rel === 'readTask')) {
                    const target = await follow(link);
                    ids.push((await follow(relation(target, 'markCompleted'))).data.id);
                }
                result = { ids };
                break;
            }
            default: assert.fail(`Unhandled goal ${goal.id}`);
        }
        const { stateChanges, ...expected } = goal.expected;
        assert.deepEqual(result, expected);
        assert.deepEqual(store.snapshot(), expectedSnapshot(stateChanges));
    });
}

test('Unsupported treatment selection fails before server startup', () => {
    assert.throws(() => createTasksServer(fixture, { treatment: 'S4A2' }), /Unsupported representation/);
});


test('S3A3 invalid requests preserve state and deletion removes the target', async t => {
    const { root, follow, store, origin } = await setup(t);
    const collection = await follow(relation(root, 'listTasks'));
    const target = await findItem(collection, '101', follow);
    const create = relation(root, 'createTask');
    const update = relation(target, 'updateTask');
    const filter = relation(root, 'filterTasks');
    const complete = relation(target, 'markCompleted');
    const before = store.snapshot();
    const cases = [
        [create, '', { title: ' ' }, 400],
        [create, '', { title: 'x', dateDue: '2027-02-29' }, 400],
        [create, '', { title: 'x', unknown: 1 }, 400],
        [create, '', { title: 'x'.repeat(65537) }, 413],
        [create, '', { title: 'x' }, 415, 'text/plain'],
        [update, '', {}, 400],
        [filter, '?title=x&title=y', undefined, 400],
        [filter, '?unknown=x', undefined, 400],
        [filter, '?completed=1', undefined, 400],
        [filter, '?dueBefore=2027-02-30', undefined, 400],
        [complete, '', {}, 400],
        [create, '', undefined, 405, undefined, 'PUT']
    ];
    for (const [action, query, body, status, media, method] of cases) {
        const response = await fetch(new URL(action.href + query, origin), {
            method: method ?? action.method,
            ...(body === undefined ? {} : {
                headers: { 'content-type': media ?? 'application/json' },
                body: JSON.stringify(body)
            })
        });
        assert.equal(response.status, status);
        await response.text();
        assert.deepEqual(store.snapshot(), before);
    }
    await follow(complete);
    const onceCompleted = store.snapshot();
    await follow(complete);
    assert.deepEqual(store.snapshot(), onceCompleted);
    await follow(relation(target, 'deleteTask'));
    const response = await fetch(new URL(relation(target, 'readTask').href, origin));
    assert.equal(response.status, 404);
    await response.text();
});
