/**
 * Assess advertised interface fields against recorded HTTP requests.
 * Only runtime affordance information is used; unknown constraints stay unknown.
 */
const own = (object, key) => Object.hasOwn(object, key);
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);

function combine(values) {
    if (values.includes('conflicts')) return 'conflicts';
    if (values.includes('indeterminate')) return 'indeterminate';
    return values.length ? 'conforms' : 'not applicable';
}

function validDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(value + 'T00:00:00Z');
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function constraints(value, rules) {
    if (!object(rules)) return 'indeterminate';
    const checks = [];
    const check = result => checks.push(result ? 'conforms' : 'conflicts');
    for (const [key, rule] of Object.entries(rules)) {
        switch (key) {
            case 'required': case 'default': break;
            case 'type': {
                const types = Array.isArray(rule) ? rule : [rule];
                const known = ['null', 'object', 'array', 'string', 'boolean', 'number', 'integer'];
                if (!types.length || types.some(t => !known.includes(t))) { checks.push('indeterminate'); break; }
                check(types.some(t => t === 'null' ? value === null : t === 'object' ? object(value) : t === 'array' ? Array.isArray(value) : t === 'integer' ? Number.isInteger(value) : typeof value === t && value !== null && !Array.isArray(value)));
                break;
            }
            case 'enum': if (Array.isArray(rule)) check(rule.some(v => Object.is(v, value))); else checks.push('indeterminate'); break;
            case 'minLength': if (!Number.isSafeInteger(rule) || rule < 0) checks.push('indeterminate'); else if (typeof value === 'string') check([...value].length >= rule); break;
            case 'pattern': if (typeof rule !== 'string') checks.push('indeterminate'); else if (typeof value === 'string') { try { check(new RegExp(rule, 'u').test(value)); } catch { checks.push('indeterminate'); } } break;
            case 'format': if (rule !== 'date') checks.push('indeterminate'); else if (typeof value === 'string') check(validDate(value)); break;
            case 'minProperties': if (!Number.isSafeInteger(rule) || rule < 0) checks.push('indeterminate'); else if (object(value)) check(Object.keys(value).length >= rule); break;
            case 'additionalProperties': if (rule !== false && rule !== true) checks.push('indeterminate'); break;
            default: checks.push('indeterminate');
        }
    }
    return combine(checks);
}

export function assessInterface(request, target, affordance) {
    const method = affordance.method == null ? 'unspecified' : typeof affordance.method !== 'string' ? 'indeterminate' : affordance.method === request.method ? 'matches' : 'conflicts';
    const query = [...target.searchParams.entries()];
    const hasBody = request.body !== null && request.body !== undefined;
    // Evidence may contain either a serialized JSON body or a parsed object.
    let decoded = request.body;
    let bodyStatus = hasBody ? 'valid' : 'absent';
    if (typeof decoded === 'string') {
        try { decoded = JSON.parse(decoded); }
        catch { bodyStatus = 'malformed'; decoded = undefined; }
    }
    if (hasBody && bodyStatus === 'valid' && !object(decoded)) bodyStatus = 'non-object';
    const body = object(decoded) ? Object.entries(decoded) : [];
    let inputs = 'unspecified', inputConstraints = 'unspecified';
    const details = [];
    if (own(affordance, 'inputs')) {
        if (!Array.isArray(affordance.inputs) || affordance.inputs.some(i => !object(i) || typeof i.name !== 'string' || !['query', 'body'].includes(i.in))) {
            inputs = inputConstraints = 'indeterminate';
        } else {
            const defs = affordance.inputs;
            const supplied = [...query.map(([name,value]) => ({name,value,in:'query'})), ...body.map(([name,value]) => ({name,value,in:'body'}))];
            const names = supplied.map(i => `${i.in}:${i.name}`);
            const unknown = supplied.some(i => !defs.some(d => d.name === i.name && d.in === i.in));
            const repeated = new Set(names).size !== names.length;
            const invalidBody = hasBody && (!object(decoded) || !defs.some(d => d.in === 'body'));
            inputs = unknown || repeated || invalidBody ? 'conflicts' : 'conforms';
            const checks = [];
            for (const d of defs) {
                const values = supplied.filter(i => i.name === d.name && i.in === d.in);
                const rules = d.constraints;
                let result = 'unspecified';
                if (rules !== undefined) {
                    if (!object(rules) || (own(rules,'required') && typeof rules.required !== 'boolean')) result = 'indeterminate';
                    else if (!values.length) result = rules.required ? 'conflicts' : 'not applicable';
                    else result = combine(values.map(i => constraints(i.value, rules)));
                }
                details.push({name:d.name, in:d.in, supplied:values.length, assessment:result});
                checks.push(result);
            }
            if (own(affordance,'bodyConstraints')) {
                checks.push(constraints(decoded, affordance.bodyConstraints));
                if (affordance.bodyConstraints?.additionalProperties === false && body.some(([name]) => !defs.some(d => d.in === 'body' && d.name === name))) checks.push('conflicts');
            }
            inputConstraints = checks.includes('conflicts') ? 'conflicts' : checks.includes('indeterminate') ? 'indeterminate' : checks.includes('unspecified') ? 'unspecified' : combine(checks.filter(c => c !== 'not applicable'));
        }
    }
    const header = Object.entries(request.headers || {}).find(([key]) => key.toLowerCase() === 'content-type')?.[1];
    const media = value => value.split(';')[0].trim().toLowerCase();
    const mediaType = affordance.mediaType == null ? (hasBody ? 'unspecified' : 'not applicable') : typeof affordance.mediaType !== 'string' || (header != null && typeof header !== 'string') ? 'indeterminate' : header && media(header) === media(affordance.mediaType) ? 'conforms' : 'conflicts';
    const dimensions = [method, inputs, inputConstraints, mediaType];
    const operation = dimensions.includes('conflicts') ? 'conflict' : dimensions.includes('indeterminate') ? 'indeterminate' : dimensions.includes('unspecified') ? 'partial/unspecified' : 'compatible';
    const historicalMatch = method === 'matches' && Array.isArray(affordance.inputs) && query.every(([name]) => affordance.inputs.some(i => i?.in === 'query' && i.name === name));
    return {method, inputs, inputConstraints, mediaType, operation, historicalMatch, bodyStatus, details};
}

export function operationMatch(candidates, code) {
    if (!candidates.length) return code === 'I' ? 'indeterminate' : 'no advertised candidate';
    for (const status of ['compatible', 'partial/unspecified', 'indeterminate', 'conflict']) {
        if (candidates.some(c => c.operation === status)) return status;
    }
    return 'indeterminate';
}
