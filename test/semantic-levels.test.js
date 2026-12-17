/**
 * EUCLID Research
 * File: test/semantic-levels.test.js
 *
 * Purpose: Historical semantic treatment regression tests.
 *
 * Responsibilities: Check representation structure and domain-state consistency across pilot semantic levels.
 *
 * Boundaries: Exercise the Siren representation factory and HTTP service.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createTasksServer, loadFixture } from '../apis/tasks-siren/server.js';
import { createRepresentations } from '../apis/tasks-siren/representation.js';
const levels = ['S0', 'S1', 'S2', 'S3'];

function strip(value) {
    if (Array.isArray(value))
        return value.map(strip);
    if (value && typeof value === 'object')
        return Object.fromEntries(Object.entries(value).filter(([k]) => !['title', 'description'].includes(k)).map(([k, v]) => [k, k === 'properties' ? v : strip(v)]));
    return value;
}

test('semantic treatments preserve structure and domain state', async () => {
    const fixture = await loadFixture();
    const baseline = createRepresentations('S0');
    for (const level of levels) {
        const env = createTasksServer(fixture, level);
        env.server.listen(0, '127.0.0.1');
        await once(env.server, 'listening');
        try {
            const base = `http://127.0.0.1:${env.server.address().port}`;
            for (const [path, expected] of [
                ['/', baseline.root()],
                ['/tasks', baseline.collection(fixture)],
                ['/tasks/101', baseline.task(fixture[0])]
            ]) {
                const response = await fetch(base + path);
                assert.equal(response.status, 200);
                const body = await response.json();
                assert.deepEqual(strip(body), expected);
                function check(node) {
                    if (Array.isArray(node)) {
                        node.forEach(check);
                        return;
                    }
                    if (!node || typeof node !== 'object')
                        return;
                    if (node.class || node.href || node.name) {
                        assert.equal('title' in node, level !== 'S0');
                        assert.equal('description' in node, ['S2', 'S3'].includes(level));
                        if (node.href && ['S2', 'S3'].includes(level))
                            assert.ok(node.description.startsWith(level === 'S3' ? `Use this ${node.method === 'POST' ? 'unsafe' : 'safe'} affordance to ` : 'Use this affordance to '));
                    }
                    for (const [k, v] of Object.entries(node))
                        if (k !== 'properties')
                            check(v);
                }
                check(body);
            }
            const response = await fetch(base + '/tasks', {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({ title: 'Water plants', description: 'Water the office plants' })
            });
            assert.equal(response.status, 201);
            assert.equal(response.headers.get('location'), '/tasks/103');
            assert.deepEqual(env.snapshot(), [
                ...fixture,
                {
                    id: '103',
                    title: 'Water plants',
                    description: 'Water the office plants'
                }
            ]);
            assert.deepEqual(strip(await response.json()), baseline.task(env.snapshot()[2]));
        }
        finally {
            env.server.closeAllConnections();
            await new Promise(r => env.server.close(r));
        }
    }
    assert.throws(() => createTasksServer(fixture, 'S9'), /Unknown semantic level/);
});
