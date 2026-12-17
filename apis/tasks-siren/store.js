/**
 * EUCLID Research
 * File: apis/tasks-siren/store.js
 *
 * Purpose: Historical pilot task store.
 *
 * Responsibilities: Maintains an isolated in-memory copy of the supplied fixture and supports retrieval and creation.
 *
 * Boundaries: Used by the Siren pilot server; no model or transport dependencies.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

export function createStore(fixture) {
    const tasks = structuredClone(fixture);
    let next = Math.max(100, ...tasks.map(t => Number(t.id))) + 1;
    return {
        list: () => structuredClone(tasks),
        read: id => structuredClone(tasks.find(t => t.id === id)),
        create(data) {
            if (!data || typeof data.title !== 'string' || !data.title.trim() ||
                (data.description !== undefined && typeof data.description !== 'string'))
                throw new Error('A nonempty title and optional text description are required');
            const task = {
                id: String(next++),
                title: data.title,
                description: data.description ?? ''
            };
            tasks.push(task);
            return structuredClone(task);
        }
    };
}
