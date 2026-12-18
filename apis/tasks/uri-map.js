/**
 * EUCLID Research
 * File: apis/tasks/uri-map.js
 * Purpose: Bind stable operation identities to experimental HTTP addresses.
 * Boundaries: No domain logic or model context. Methods and inputs remain fixed.
 * Runtime: Node.js 22+ (ES modules).
 */
import { randomBytes, createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
const { operations } = JSON.parse(readFileSync(new URL('../../research/representations/registry.json', import.meta.url)));
export function validUriMode(mode) { return ['U0', 'U1'].includes(mode); }

export function createUriMap(mode = 'U0', seed = randomBytes(32).toString('hex')) {
    if (!validUriMode(mode) || !/^[a-f0-9]{64}$/.test(seed)) throw Error('Invalid URI mapping configuration');
    const reverse = new Map();
    const bindings = new Map();
    function binding(operation, id) {
        const spec = operations[operation];
        if (!spec) throw Error('Unknown operation');
        if (spec.href.includes('{id}') && !/^\d+$/.test(id)) throw Error('Invalid resource identifier');
        const canonical = spec.href.replace('{id}', () => String(id));
        let href = canonical;
        if (mode === 'U1' && canonical !== '/') {
            // Keyed derivation supports reproducible allocation for future resource IDs.
            href = '/r/' + createHmac('sha256', Buffer.from(seed, 'hex')).update(canonical).digest('hex').slice(0, 32);
        }
        const previous = reverse.get(href);
        if (previous && previous !== canonical) throw Error('URI collision');
        reverse.set(href, canonical);
        bindings.set(canonical, href);
        return { href, method: spec.method };
    }
    function register(id) {
        for (const [operation, spec] of Object.entries(operations)) {
            if (spec.href.includes('{id}')) binding(operation, id);
        }
    }
    for (const [operation, spec] of Object.entries(operations)) {
        if (!spec.href.includes('{id}')) binding(operation);
    }
    function resolve(path) {
        const canonical = mode === 'U0' ? path : reverse.get(path);
        if (!canonical) return null;
        const matches = [];
        for (const [operation, spec] of Object.entries(operations)) {
            const pattern = new RegExp('^' + spec.href.replace('{id}', '(\\d+)') + '$');
            const match = pattern.exec(canonical);
            if (match) matches.push({ operation, id: match[1], method: spec.method });
        }
        return matches.length ? matches : null;
    }
    return { mode, binding, register, resolve, evidence: () => ({ version: '0.1', mode,
        ...(mode === 'U1' ? { seed } : {}), addresses: Object.fromEntries(bindings) }) };
}
