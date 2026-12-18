/**
 * EUCLID Research
 * File: apis/tasks/server.js
 *
 * Purpose: Revised Tasks API HTTP boundary for the revised Tasks API.
 *
 * Responsibilities: Routes requests, validates query and body syntax, and serializes domain results.
 *
 * Boundaries: Uses the revised fixture and store; no experimental controller integration here.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { createStore, InputError, validDate } from './store.js';
import { createUriMap } from './uri-map.js';
import { createRenderer } from './representation.js';

export const loadFixture = async () => JSON.parse(await readFile(new URL('../../research/goals/fixture.json', import.meta.url), 'utf8'));

class HttpError extends Error {
    constructor(status) {
        super();
        this.status = status;
    }
}
// Read bounded request bodies and enforce the JSON media type when required.
async function body(req, required = true) {
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
        size += chunk.length;
        if (size > 65536)
            throw new HttpError(413);
        chunks.push(chunk);
    }
    if (!required) {
        if (size)
            throw new InputError();
        return;
    }
    if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json')
        throw new HttpError(415);
    try {
        return JSON.parse(Buffer.concat(chunks).toString('utf8'));
    }
    catch {
        throw new InputError();
    }
}
// Translate supported query parameters into domain filters.
function filters(params) {
    const result = {};
    for (const [key, value] of params) {
        if (Object.hasOwn(result, key))
            throw new InputError();
        switch (key) {
            case 'title':
                result.title = value;
                break;
            case 'completed':
                if (!['true', 'false'].includes(value))
                    throw new InputError();
                result.completed = value === 'true';
                break;
            case 'dueBefore':
                if (!validDate(value))
                    throw new InputError();
                result.dueBefore = value;
                break;
            default: throw new InputError();
        }
    }
    return result;
}

export function createTasksServer(fixture, { treatment = 'S0A0', uriMode = 'U0', uriSeed }  = {}) {
    const uriMap = createUriMap(uriMode, uriSeed);
    const render = createRenderer(treatment, uriMap);
    const store = createStore(fixture);
    for (const task of fixture.tasks) uriMap.register(task.id);
    const server = createServer(async (req, res) => {
        const send = (status, data, headers = {}) => {
            res.writeHead(status, { ...(status === 204 ? {} : { 'content-type': 'application/json' }), ...headers });
            res.end(status === 204 ? undefined : JSON.stringify(data));
        };
        const ok = (status, kind, data, headers) => send(status, render(kind, data), headers);
        const fail = (status, headers) => send(status, { error: ({ 400: 'Invalid input', 404: 'Not found', 405: 'Method not allowed', 413: 'Body too large', 415: 'Unsupported media type', 500: 'Internal error' })[status] }, headers);
        try {
            // Resolve the route and allowed methods before dispatching to the store.
            const url = new URL(req.url, 'http://localhost');
            const routes = uriMap.resolve(url.pathname);
            if (!routes) return fail(404);
            const allowed = [...new Set(routes.map(route => route.method))];
            const route = routes.find(route => route.method === req.method);
            if (!route) return fail(405, { allow: allowed.join(', ') });
            const { operation, id } = route;
            if (!['listTasks', 'filterTasks'].includes(operation) && url.search)
                throw new InputError();
            if (operation === 'discover') return ok(200, 'root', {});
            if (['listTasks', 'filterTasks'].includes(operation))
                return ok(200, 'collection', { tasks: store.list(filters(url.searchParams)) });
            if (operation === 'createTask') {
                const task = store.create(await body(req));
                uriMap.register(task.id);
                return ok(201, 'item', task, { location: uriMap.binding('readTask', task.id).href });
            }
            if (!store.read(id))
                return fail(404);
            if (req.method === 'GET')
                return ok(200, 'item', store.read(id));
            if (req.method === 'DELETE') {
                await body(req, false);
                store.delete(id);
                return send(204);
            }
            let task;
            if (req.method === 'PATCH')
                task = store.update(id, await body(req));
            else if (operation === 'updateDateDue')
                task = store.updateDateDue(id, await body(req));
            else {
                await body(req, false);
                task = store[operation](id);
            }
            return task ? ok(200, 'item', task) : fail(404);
        }
        catch (error) {
            return fail(error instanceof InputError ? 400 : error instanceof HttpError ? error.status : 500);
        }
    });
    return { server, store, uriMap };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const { server } = createTasksServer(await loadFixture(), { treatment: process.env.EUCLID_TREATMENT ?? 'S0A0', uriMode: process.env.EUCLID_URI_MODE ?? 'U0', uriSeed: process.env.EUCLID_URI_SEED });
    server.listen(Number(process.env.PORT ?? 8080), '127.0.0.1', () => console.log(`Tasks API listening on http://127.0.0.1:${server.address().port}`));
}
