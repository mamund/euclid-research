/** EUCLID reference evidence structural validation and explicit corpus selection. */
const object = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const string = v => typeof v === 'string';
const count = v => Number.isSafeInteger(v) && v >= 0;
const bool = v => typeof v === 'boolean';
const uri = v => { try { return string(v) && ['http:', 'https:'].includes(new URL(v).protocol); } catch { return false; } };
const optional = (v, check) => v == null || check(v);
const headers = v => object(v) && Object.values(v).every(string);
const mapping = v => object(v) && string(v.mode) && (v.mode === 'U0' ? optional(v.seed,string) : string(v.seed)) && object(v.addresses) && Object.values(v.addresses).every(string);
const counters = d => count(d.steps) && count(d.requests) && string(d.reason);
const rules = {
    'run.started': d => object(d.manifest) && object(d.manifest.environment) && string(d.manifest.goalId) && object(d.manifest.harness) && uri(d.manifest.harness.entryUri) && object(d.manifest.harness.model) && string(d.manifest.harness.model.name) && object(d.manifest.harness.limits) && string(d.manifest.evaluator) && object(d.specification),
    'environment.verified': d => bool(d.verified) && string(d.treatment) && object(d.before) && optional(d.uriMapping, mapping),
    'model.provenance': d => string(d.provider) && string(d.name) && object(d.options) && bool(d.provenanceVerified),
    'model.request': d => string(d.input) && object(d.configuration) && count(d.inputBytes) && d.inputBytes === Buffer.byteLength(d.input),
    'model.context': d => count(d.inputBytes) && count(d.estimatedInputTokens) && optional(d.capacity,count) && count(d.reservedOutputTokens),
    'model.response': d => string(d.output) && optional(d.metrics,object) && optional(d.providerMetrics,object),
    'action.parsed': d => d.action === 'stop' ? string(d.outcome) : string(d.action) && string(d.method) && string(d.uri) && headers(d.headers) && Object.hasOwn(d,'body'),
    'http.request': d => string(d.method) && uri(d.uri) && headers(d.headers) && Object.hasOwn(d,'body'),
    'http.response': d => Number.isInteger(d.status) && d.status >= 100 && d.status <= 599 && uri(d.uri) && headers(d.headers) && string(d.body),
    'http.error': d => uri(d.uri) && string(d.message),
    'run.error': d => string(d.phase) && string(d.message),
    'run.terminated': counters,
    'evaluation.completed': d => string(d.status) && optional(d.stateMatches,bool) && optional(d.before,object) && optional(d.after,object),
    'environment.uriMapping': mapping,
    'run.completed': d => counters(d) && string(d.evaluation) && string(d.validity)
};
export function validateEvent(event) {
    if (!object(event) || !string(event.runId) || !event.runId || !count(event.sequence) || !string(event.timestamp) || !Number.isFinite(Date.parse(event.timestamp)) || !object(event.data)) throw Error('Invalid event envelope');
    if (!Object.hasOwn(rules,event.type) || !rules[event.type](event.data)) throw Error(`Invalid or unsupported event schema: ${event.type}`);
}
export function validateManifest(manifest) {
    if (!object(manifest) || manifest.version !== 1 || !string(manifest.inclusionCriteria) || !manifest.inclusionCriteria.trim() || !Array.isArray(manifest.runs) || !manifest.runs.length) throw Error('Invalid corpus manifest');
    const expected = new Map();
    for (const r of manifest.runs) {
        if (!object(r) || !string(r.runId) || !r.runId || !string(r.digest) || !/^[a-f0-9]{64}$/.test(r.digest) || expected.has(r.runId)) throw Error('Invalid or duplicate manifest entry');
        expected.set(r.runId,r.digest);
    }
    return expected;
}
