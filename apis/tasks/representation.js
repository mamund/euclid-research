/**
 * EUCLID Research
 * File: apis/tasks/representation.js
 *
 * Purpose: Render the S0A0 baseline and complete S3A3 reference representation.
 * Responsibilities: Resolve registry metadata, concrete targets and input constraints.
 * Boundaries: No HTTP routing, domain mutations, goal knowledge or model conditioning.
 * Runtime: Node.js 22+ (ES modules).
 */

import { readFileSync } from 'node:fs';

const registry = JSON.parse(readFileSync(
    new URL('../../research/representations/registry.json', import.meta.url), 'utf8'
));

function renderInput(relation, input) {
    const property = registry.properties[input.property ?? input.name];
    const override = registry.inputOverrides[relation]?.[input.name] ?? {};
    return {
        name: input.name,
        in: input.in,
        title: override.title ?? property.title,
        description: override.description ?? property.description,
        constraints: {
            ...(override.constraints ?? property.constraints),
            required: input.required
        }
    };
}

function renderAffordance(relation, id) {
    const operation = registry.operations[relation];
    const href = operation.href.replace('{id}', () => {
        if (id === undefined) {
            throw new Error(`Missing identifier for ${relation}`);
        }
        return encodeURIComponent(id);
    });
    return {
        rel: relation,
        href,
        title: operation.title,
        description: operation.description,
        method: operation.method,
        inputs: operation.inputs.map(input => renderInput(relation, input)),
        ...(operation.mediaType ? { mediaType: operation.mediaType } : {}),
        ...(operation.bodyConstraints ? { bodyConstraints: operation.bodyConstraints } : {})
    };
}

export function createRenderer(treatment = 'S0A0') {
    if (!['S0A0', 'S3A3'].includes(treatment)) {
        throw new Error(`Unsupported representation treatment: ${treatment}`);
    }

    return function render(kind, data) {
        const envelope = { type: 'application/json', data };
        if (treatment === 'S0A0') {
            return envelope;
        }

        const resource = { root: 'root', collection: 'tasks', item: 'task' }[kind];
        const metadata = { ...registry.resources[resource] };
        if (kind !== 'root') {
            metadata.properties = registry.properties;
        }

        // Collection links correspond only to records returned by this request.
        const affordances = registry.placements[kind].flatMap(relation => {
            if (relation === 'readTask (each returned record)') {
                return data.tasks.map(task => renderAffordance('readTask', task.id));
            }
            return [renderAffordance(relation, kind === 'item' ? data.id : undefined)];
        });

        return { ...envelope, metadata, affordances };
    };
}
