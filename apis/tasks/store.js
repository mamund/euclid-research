/**
 * EUCLID Research
 * File: apis/tasks/store.js
 *
 * Purpose: Revised Tasks API domain store.
 *
 * Responsibilities: Validates task fields, applies filters and mutations, and exposes reset and snapshot operations.
 *
 * Boundaries: Keeps business state independent of HTTP and representation treatments.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

export class InputError extends Error {
}
const invalid = () => {
    throw new InputError('Invalid input');
};

export function validDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000'))
        return false;
    const date = new Date(value + 'T00:00:00Z');
    return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function validate(input, create = false) {
    if (!input || typeof input !== 'object' || Array.isArray(input))
        invalid();
    const keys = Object.keys(input);
    if (!keys.length || (create && !Object.hasOwn(input, 'title')))
        invalid();
    for (const key of keys) {
        const value = input[key];
        switch (key) {
            case 'title':
                if (typeof value !== 'string' || !value.trim())
                    invalid();
                break;
            case 'description':
                if (typeof value !== 'string')
                    invalid();
                break;
            case 'completed':
                if (typeof value !== 'boolean')
                    invalid();
                break;
            case 'dateDue':
                if (value !== null && !validDate(value))
                    invalid();
                break;
            default: invalid();
        }
    }
}

export function createStore(fixture) {
    const initial = structuredClone(fixture);
    let records, nextId;
    // Rebuild state from the private fixture copy, including the ID counter.
    function reset() {
        records = new Map(initial.tasks.map(task => [task.id, structuredClone(task)]));
        nextId = initial.nextId;
    }
    reset();
    // Combine supplied filters with AND; undated tasks do not match dueBefore.
    function list(filters = {}) {
        return structuredClone([...records.values()].filter(task => (!Object.hasOwn(filters, 'title') || task.title === filters.title) &&
            (!Object.hasOwn(filters, 'completed') || task.completed === filters.completed) &&
            (!Object.hasOwn(filters, 'dueBefore') || (task.dateDue !== null && task.dateDue < filters.dueBefore))).sort((a, b) => Number(a.id) - Number(b.id)));
    }
    // Validate partial updates before changing stored state.
    function update(id, input) {
        validate(input);
        if (!records.has(id))
            return null;
        const task = { ...records.get(id), ...input };
        records.set(id, task);
        return structuredClone(task);
    }
    return {
        reset, list, update,
        read: id => structuredClone(records.get(id) ?? null),
        create(input) {
            validate(input, true);
            const task = { id: String(nextId++), title: input.title, description: '', completed: false, dateDue: null, ...input };
            records.set(task.id, task);
            return structuredClone(task);
        },
        delete: id => records.delete(id),
        markCompleted: id => update(id, { completed: true }),
        markIncomplete: id => update(id, { completed: false }),
        updateDateDue(id, input) {
            if (!input || typeof input !== 'object' || Array.isArray(input) || Object.keys(input).length !== 1 || !Object.hasOwn(input, 'dateDue'))
                invalid();
            return update(id, input);
        },
        snapshot: () => ({ tasks: list(), nextId })
    };
}
