/**
 * EUCLID Research
 * File: apis/tasks-siren/representation.js
 *
 * Purpose: Historical Siren representation factory.
 *
 * Responsibilities: Builds root, collection and item representations for the legacy semantic treatments.
 *
 * Boundaries: Preserves the pilot vocabulary and affordance structure; separate from the revised S/A matrix.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

export const semanticLevels = Object.freeze(['legacy', 'S0', 'S1', 'S2', 'S3']);

export function validateSemanticLevel(level) {
    if (!semanticLevels.includes(level))
        throw Error(`Unknown semantic level: ${level}`);
    return level;
}

function metadata(level, title, description, safety) {
    if (level === 'S0')
        return {};
    if (level === 'S1')
        return { title };
    return {
        title,
        description: safety ? `Use this ${level === 'S3' ? safety + ' ' : ''}affordance to ${description}.` : description
    };
}

export function createRepresentations(level = 'legacy') {
    validateSemanticLevel(level);
    const legacy = level === 'legacy';
    const meta = (...args) => legacy ? {} : metadata(level, ...args);
    const link = (rel, href, title, purpose) => ({ rel: [rel], href, ...meta(title, purpose, 'safe') });
    const root = () => ({
        class: ['task-management'],
        ...(legacy ? {
            title: 'Task management API',
            properties: { description: 'List, read and create tasks' }
        } : meta('Task management API', 'This resource provides access to listing, reading and creating tasks.')),
        links: [
            link('self', '/', 'Task management API', 'retrieve the API entry point'),
            link('collection', '/tasks', 'List tasks', 'retrieve the collection of currently registered tasks')
        ]
    });
    const task = t => ({
        class: ['task'],
        ...meta('Task', 'This resource represents a unit of work.'),
        properties: t,
        links: [
            link('self', `/tasks/${t.id}`, 'Read task', 'retrieve the details of this task'),
            link('collection', '/tasks', 'List tasks', 'retrieve the collection of currently registered tasks')
        ]
    });
    const collection = tasks => ({
        class: ['task-collection'],
        ...(legacy ? { title: 'Tasks' } : meta('Tasks', 'This collection contains the currently registered tasks.')),
        entities: tasks.map(t => ({ ...task(t), rel: ['item'] })),
        links: [
            link('self', '/tasks', 'List tasks', 'retrieve the collection of currently registered tasks'),
            link('up', '/', 'Task management API', 'retrieve the API entry point')
        ],
        actions: [
            {
                name: 'create-task',
                ...(legacy ? { title: 'Create a task' } : meta('Create a task', 'register a new task in the system', 'unsafe')),
                method: 'POST',
                href: '/tasks',
                type: 'application/json',
                fields: [
                    {
                        name: 'title',
                        type: 'text',
                        ...(legacy ? { title: 'Task title (required)' } : meta('Task title (required)', 'Use this field to specify a nonempty name for the task.'))
                    },
                    {
                        name: 'description',
                        type: 'text',
                        ...(legacy ? { title: 'Description (optional)' } : meta('Description (optional)', 'Use this field to specify optional details about the task.'))
                    }
                ]
            }
        ]
    });
    return { root, task, collection };
}

export const { root, task, collection } = createRepresentations();
