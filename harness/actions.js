/**
 * EUCLID Research
 * File: harness/actions.js
 *
 * Purpose: Harness action and configuration validation.
 *
 * Responsibilities: Checks exact JSON action shapes and required configuration fields.
 *
 * Boundaries: Rejects malformed input without repairing model output or interpreting domain semantics.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

const object = x => x !== null && typeof x === 'object' && !Array.isArray(x);

export function exact(x, keys) {
    if (!object(x) || Object.keys(x).length !== keys.length || !keys.every(k => Object.hasOwn(x, k)))
        throw Error('Unexpected or missing fields');
}

export function parseAction(text) {
    const a = JSON.parse(text);
    if (a?.action === 'stop') {
        exact(a, ['action', 'outcome', 'result']);
        if (!['success', 'failure', 'uncertain'].includes(a.outcome) || typeof a.result !== 'string')
            throw Error('Invalid stop');
    }
    else {
        exact(a, ['action', 'method', 'uri', 'headers', 'body']);
        if (a.action !== 'request' || typeof a.method !== 'string' || !/^[A-Z]+$/.test(a.method) || typeof a.uri !== 'string' || !a.uri || !object(a.headers) || !Object.values(a.headers).every(v => typeof v === 'string'))
            throw Error('Invalid request');
    }
    return a;
}

export function validateConfig(c) {
    exact(c, [
        'model',
        'prompt',
        'goal',
        'entryUri',
        'inputs',
        'limits',
        ...(Object.hasOwn(c, 'outputInstruction') ? ['outputInstruction'] : [])
    ]);
    exact(c.model, [
        'provider',
        'endpoint',
        'name',
        'options',
        ...(Object.hasOwn(c.model, 'raw') ? ['raw'] : []),
        ...(Object.hasOwn(c.model, 'contextPolicy') ? ['contextPolicy'] : [])
    ]);
    if (Object.hasOwn(c, 'outputInstruction') && typeof c.outputInstruction !== 'string')
        throw Error('Invalid outputInstruction');
    if (Object.hasOwn(c.model, 'raw') && typeof c.model.raw !== 'boolean')
        throw Error('Invalid raw setting');
    if (Object.hasOwn(c.model, 'contextPolicy') && !['conservative', 'development-estimate'].includes(c.model.contextPolicy))
        throw Error('Invalid context policy');
    exact(c.limits, ['maxSteps', 'maxRequests', 'timeoutMs']);
    for (const v of [
        c.prompt,
        c.goal,
        c.entryUri,
        c.model.provider,
        c.model.endpoint,
        c.model.name
    ])
        if (typeof v !== 'string' || !v)
            throw Error('Invalid configuration string');
    for (const v of Object.values(c.limits))
        if (!Number.isSafeInteger(v) || v < 1 || v > 2147483647)
            throw Error('Invalid limit');
    if (!object(c.inputs) || !object(c.model.options))
        throw Error('Invalid inputs/options');
    for (const v of [c.entryUri, c.model.endpoint]) {
        const u = new URL(v);
        if (!['http:', 'https:'].includes(u.protocol) || u.username || u.password)
            throw Error('Invalid HTTP URL');
    }
}
