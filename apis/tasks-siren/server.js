/**
 * EUCLID Research
 * File: apis/tasks-siren/server.js
 *
 * Purpose: Historical Siren pilot HTTP service.
 *
 * Responsibilities: Loads the pilot fixture and exposes task discovery, retrieval and creation.
 *
 * Boundaries: Uses the pilot store and representation factory; retained for EXP-001–005.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { createStore } from './store.js';
import { createRepresentations } from './representation.js';

export const loadFixture = async () => JSON.parse(await readFile(new URL('./fixtures/baseline.json', import.meta.url), 'utf8'));

export function createTasksServer(fixture, semanticLevel = 'legacy') {
    const { root, task, collection } = createRepresentations(semanticLevel);
    const store = createStore(fixture);
    const server = createServer(async (req, res) => {
        const send = (status, body, headers = {}) => {
            res.writeHead(status, { 'content-type': 'application/vnd.siren+json', ...headers });
            res.end(JSON.stringify(body));
        };
        const error = (status, message, headers) => send(status, { class: ['error'], properties: { message } }, headers);
        try {
            const path = new URL(req.url, 'http://localhost').pathname;
            const item = /^\/tasks\/(\d+)$/.exec(path);
            if (path !== '/' && path !== '/tasks' && !item)
                return error(404, 'Unknown resource');
            if (req.method === 'GET') {
                if (path === '/')
                    return send(200, root());
                if (path === '/tasks')
                    return send(200, collection(store.list()));
                const found = store.read(item[1]);
                return found ? send(200, task(found)) : error(404, 'Task not found');
            }
            if (req.method !== 'POST' || path !== '/tasks')
                return error(405, 'Method not allowed', { allow: path === '/tasks' ? 'GET, POST' : 'GET' });
            if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json')
                return error(415, 'Expected application/json');
            let size = 0;
            const chunks = [];
            for await (const chunk of req) {
                size += chunk.length;
                if (size > 65536)
                    return error(413, 'Body too large');
                chunks.push(chunk);
            }
            let created;
            try {
                created = store.create(JSON.parse(Buffer.concat(chunks).toString('utf8')));
            }
            catch (e) {
                return error(400, e.message);
            }
            return send(201, task(created), { location: `/tasks/${created.id}` });
        }
        catch {
            if (!res.headersSent)
                error(500, 'Internal error');
            else
                res.end();
        }
    });
    return { server, snapshot: store.list, semanticLevel };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const { server } = createTasksServer(await loadFixture(), process.env.SEMANTIC_LEVEL ?? 'legacy');
    server.listen(Number(process.env.PORT ?? 8080), '127.0.0.1', () => console.log(`Tasks Siren listening on http://127.0.0.1:${server.address().port}/`));
}
