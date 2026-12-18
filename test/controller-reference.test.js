/**
 * EUCLID Research
 * File: test/controller-reference.test.js
 * Purpose: Verify controller lifecycle and reference evaluation without inference.
 * Responsibilities: Execute all goals with scripted actions and check evidence.
 * Boundaries: Test-only model; no hosted requests or changes to production harness.
 * Runtime: Node.js 22+ (ES modules).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'node:net';
import { experiment } from '../controller/experiment.js';
import { evaluateGoal } from '../evaluators/tasks.js';

const json = async path => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
const { goals } = await json('../research/goals/goals.json');
const fixture = await json('../research/goals/fixture.json');
const before = { tasks: fixture.tasks, nextId: fixture.nextId };
const request = (method, uri, body = null) => ({ action: 'request', method, uri,
    headers: body === null ? {} : { 'content-type': 'application/json' }, body });

function actions(goal) {
    const result = [request('GET', '/'), request('GET', '/tasks')];
    for (const change of goal.expected.stateChanges) {
        if (change.op === 'create') result.push(request('POST', '/tasks', goal.inputs));
        else if (change.op === 'delete') result.push(request('DELETE', `/tasks/${change.id}`));
        else result.push(request('PATCH', `/tasks/${change.id}`, change.set));
    }
    result.push({ action: 'stop', outcome: 'success',
        result: JSON.stringify(goal.expected.tasks ?? goal.expected.task ?? 'Done') });
    return result;
}

for (const goal of goals) {
    test(`Reference controller ${goal.id}`, async () => {
        const dir = await mkdtemp(join(tmpdir(), 'euclid-reference-'));
        const probe = createServer();
        await new Promise(resolve => probe.listen(0, '127.0.0.1', resolve));
        const port = probe.address().port;
        await new Promise(resolve => probe.close(resolve));
        const manifest = await json(`../experiments/reference/${goal.id}.json`);
        manifest.harness.entryUri = `http://127.0.0.1:${port}/`;
        const modelFactory = () => {
            const queue = actions(goal);
            return { provenance: async () => ({ digest: 'scripted-test' }),
                generate: async context => {
                    assert.ok(!context.includes('S3A3'));
                    assert.ok(!context.includes('stateChanges'));
                    return { output: JSON.stringify(queue.shift()) };
                } };
        };
        try {
            for (let repetition = 0; repetition < 2; repetition++) {
                const collectDir = join(dir, 'review');
                const result = await experiment(manifest, { modelFactory, evidenceDir: dir, collectDir });
                assert.ok(result.collectedPath.startsWith(join(collectDir, `${goal.id}-S3A3-glm-5.3-`)));
                assert.deepEqual(await readFile(result.collectedPath), await readFile(result.path));
                assert.equal(result.evaluation, 'success');
                assert.equal(result.reason, 'agent-stop');
                assert.equal(result.validity, 'development-only');
                const events = (await readFile(result.path, 'utf8')).trim().split('\n').map(JSON.parse);
                assert.deepEqual(events.find(e => e.type === 'environment.verified').data.before, before);
                assert.equal(events.find(e => e.type === 'evaluation.completed').data.stateMatches, true);
                assert.equal(events.at(-1).type, 'run.completed');
            }
            if (goal.id === 'G01') {
                const incomplete = await experiment(manifest, { evidenceDir: dir,
                    collectDir: join(dir, 'review'), modelFactory: () => { throw Error('test failure'); } });
                assert.equal(incomplete.validity, 'incomplete');
                assert.deepEqual(await readFile(incomplete.collectedPath), await readFile(incomplete.path));
                const blocked = join(dir, 'blocked');
                await writeFile(blocked, 'not a directory');
                const result = await experiment(manifest, { modelFactory, evidenceDir: dir, collectDir: blocked });
                assert.equal(result.evaluation, 'success');
                assert.ok(result.collectionError);
                assert.ok((await readFile(result.path)).length);
                const ordinary = await experiment(manifest, { modelFactory, evidenceDir: dir });
                assert.equal(ordinary.collectedPath, undefined);
            }
            await assert.rejects(experiment({ ...manifest, harness: { ...manifest.harness, goal: 'Wrong' } }), /mismatch/);
        } finally { await rm(dir, { recursive: true, force: true }); }
    });
}

test('Retrieval evaluation separates observations from claims and state', () => {
    const goal = goals[0];
    const observation = { type: 'http.response', data: { status: 200, body: JSON.stringify({ data: { tasks: before.tasks } }) } };
    const stop = result => ({ type: 'run.terminated', data: { claim: { outcome: 'success', result } } });
    const check = (events, after = before) => evaluateGoal(goal, { before, after, events });
    assert.equal(check([observation]).status, 'success');
    assert.equal(check([observation]).claimAssessment, 'absent');
    assert.equal(check([observation]).observed, true);
    assert.equal(check([observation, stop('All tasks returned')]).status, 'success');
    assert.equal(check([observation, stop('All tasks returned')]).claimAssessment, 'review-required');
    assert.equal(check([observation, stop('[]')]).status, 'success');
    assert.equal(check([observation, stop('[]')]).claimAssessment, 'mismatch');
    assert.equal(check([observation, stop(before.tasks)]).claimAssessment, 'matches');
    assert.equal(check([observation, { type: 'run.terminated', data: { claim: { outcome: 'failure' } } }]).status, 'success');
    assert.equal(check([stop(JSON.stringify(before.tasks))]).status, 'failure');
    assert.equal(check([observation, stop(JSON.stringify(before.tasks))], { ...before, nextId: 999 }).status, 'failure');
});

test('Mutation evaluation accepts achieved state without a claim and rejects collateral changes', () => {
    const goal = goals[4];
    const after = structuredClone(before);
    after.tasks[0].completed = true;
    assert.equal(evaluateGoal(goal, { before, after, events: [] }).status, 'success');
    after.tasks[1].title = 'Changed';
    assert.equal(evaluateGoal(goal, { before, after, events: [] }).status, 'failure');
});


test('Selective retrieval distinguishes exact response sets from incidental acquisition', () => {
    for (const goal of [goals[2], goals[3]]) {
        const wanted = goal.expected.tasks ?? [goal.expected.task];
        const observation = tasks => ({ type: 'http.response', data: {
            status: 200, body: JSON.stringify({ data: { tasks } })
        } });
        const check = tasks => evaluateGoal(goal, { before, after: before,
            events: [observation(tasks)] });
        assert.equal(check(before.tasks).status, 'success');
        assert.equal(check(before.tasks).selectionEvidence, 'acquisition-only');
        assert.equal(check(wanted).selectionEvidence, 'exact-response-set');
        assert.equal(check([]).status, 'failure');
        assert.equal(check([]).selectionEvidence, 'not-acquired');
    }
});

for (let s = 0; s <= 3; s++) {
    for (let a = 0; a <= 3; a++) {
        const treatment = `S${s}A${a}`;
        test(`Controller selects ${treatment}`, async () => {
            const dir = await mkdtemp(join(tmpdir(), 'euclid-matrix-'));
            const probe = createServer();
            await new Promise(resolve => probe.listen(0, '127.0.0.1', resolve));
            const port = probe.address().port;
            await new Promise(resolve => probe.close(resolve));
            const manifest = await json('../experiments/reference/G01.json');
            manifest.environment.treatment = treatment;
            manifest.id = `DEV-${treatment}-G01`;
            manifest.harness.entryUri = `http://127.0.0.1:${port}/`;
            const queue = actions(goals[0]);
            try {
                const result = await experiment(manifest, { evidenceDir: dir, modelFactory: () => ({
                    provenance: async () => ({ digest: 'scripted-test' }),
                    generate: async context => {
                        assert.ok(!context.includes(treatment));
                        return { output: JSON.stringify(queue.shift()) };
                    }
                }) });
                assert.equal(result.evaluation, 'success');
                const events = (await readFile(result.path, 'utf8')).trim().split('\n').map(JSON.parse);
                assert.equal(events.find(e => e.type === 'environment.verified').data.treatment, treatment);
                const expected = (await json('../research/representations/examples.json'))[treatment];
                const responses = events.filter(e => e.type === 'http.response');
                assert.deepEqual(JSON.parse(responses[0].data.body), expected.root);
                assert.deepEqual(JSON.parse(responses[1].data.body), expected.collection);
            } finally { await rm(dir, { recursive: true, force: true }); }
        });
    }
}

test('U1 controller exposes addresses through observations only', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'euclid-uri-'));
    const probe = createServer();
    await new Promise(resolve => probe.listen(0, '127.0.0.1', resolve));
    const port = probe.address().port;
    await new Promise(resolve => probe.close(resolve));
    const manifest = await json('../experiments/reference/G01.json');
    manifest.environment.uriMode = 'U1';
    manifest.harness.entryUri = `http://127.0.0.1:${port}/`;
    let step = 0;
    try {
        const result = await experiment(manifest, { evidenceDir: dir, modelFactory: () => ({
            provenance: async () => ({}), generate: async context => {
                if (step++ === 0) {
                    assert.ok(!context.includes('/r/'));
                    return { output: JSON.stringify(request('GET', '/')) };
                }
                if (step === 2) {
                    const href = context.match(/\/r\/[a-f0-9]{32}/)?.[0];
                    assert.ok(href);
                    return { output: JSON.stringify(request('GET', href)) };
                }
                return { output: JSON.stringify({ action: 'stop', outcome: 'success', result: 'Done' }) };
            }
        }) });
        assert.equal(result.evaluation, 'success');
        const events = (await readFile(result.path, 'utf8')).trim().split('\n').map(JSON.parse);
        const mapping = events.find(e => e.type === 'environment.uriMapping').data;
        assert.equal(mapping.mode, 'U1');
        assert.ok(mapping.seed);
        assert.ok(!events.find(e => e.type === 'run.started').data.startingContext.includes(mapping.seed));
    } finally { await rm(dir, { recursive: true, force: true }); }
});
