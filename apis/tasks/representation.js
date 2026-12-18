/**
 * EUCLID Research
 * File: apis/tasks/representation.js
 *
 * Purpose: Render all sixteen cumulative S/A treatments.
 * Responsibilities: Resolve registry metadata, concrete targets and input constraints.
 * Boundaries: No HTTP routing, domain mutations, goal knowledge or model conditioning.
 * Runtime: Node.js 22+ (ES modules).
 */

import { readFileSync } from 'node:fs';

const registry = JSON.parse(readFileSync(
    new URL('../../research/representations/registry.json', import.meta.url), 'utf8'
));

function annotations(source, semanticLevel) {
    return {
        ...(semanticLevel >= 1 ? { title: source.title } : {}),
        ...(semanticLevel >= 2 ? { description: source.description } : {}),
        ...(semanticLevel >= 3 && source.constraints ? { constraints: source.constraints } : {})
    };
}

export function validTreatment(treatment) {
    return typeof treatment === 'string' && treatment.length === 4 && /^S[0-3]A[0-3]$/.test(treatment);
}

function renderInput(relation, input, semanticLevel) {
    const property = registry.properties[input.property ?? input.name];
    const override = registry.inputOverrides[relation]?.[input.name] ?? {};
    return {
        name: input.name,
        in: input.in,
        ...annotations({
            title: override.title ?? property.title,
            description: override.description ?? property.description,
            constraints: {
                ...(override.constraints ?? property.constraints),
                required: input.required
            }
        }, semanticLevel)
    };
}

function renderAffordance(relation, id, semanticLevel, affordanceLevel) {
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
        ...annotations(operation, semanticLevel),
        ...(affordanceLevel >= 2 ? { method: operation.method } : {}),
        ...(affordanceLevel >= 3 ? {
            inputs: operation.inputs.map(input => renderInput(relation, input, semanticLevel)),
            ...(operation.mediaType ? { mediaType: operation.mediaType } : {}),
            ...(semanticLevel >= 3 && operation.bodyConstraints ? { bodyConstraints: operation.bodyConstraints } : {})
        } : {})
    };
}

export function createRenderer(treatment = 'S0A0') {
    if (!validTreatment(treatment)) {
        throw new Error(`Unsupported representation treatment: ${treatment}`);
    }

    const semanticLevel = Number(treatment[1]);
    const affordanceLevel = Number(treatment[3]);

    return function render(kind, data) {
        const envelope = { type: 'application/json', data };
        if (semanticLevel > 0) {
            const resource = { root: 'root', collection: 'tasks', item: 'task' }[kind];
            envelope.metadata = annotations(registry.resources[resource], semanticLevel);
            if (kind !== 'root') {
                envelope.metadata.properties = Object.fromEntries(
                    Object.entries(registry.properties).map(([name, property]) =>
                        [name, annotations(property, semanticLevel)])
                );
            }
        }
        if (affordanceLevel > 0) {
            // Collection links correspond only to records returned by this request.
            envelope.affordances = registry.placements[kind].flatMap(relation => {
                if (relation === 'readTask (each returned record)') {
                    return data.tasks.map(task => renderAffordance('readTask', task.id, semanticLevel, affordanceLevel));
                }
                return [renderAffordance(relation, kind === 'item' ? data.id : undefined, semanticLevel, affordanceLevel)];
            });
        }
        return envelope;
    };
}
