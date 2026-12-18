/** EUCLID cohort eligibility. External declarations are digest-bound, not inferred. */
import { createHash } from 'node:crypto';
const nonempty = v => typeof v === 'string' && v.trim().length > 0;
const digest = v => typeof v === 'string' && /^[a-f0-9]{64}$/.test(v);
const canonical = v => Array.isArray(v) ? v.map(canonical) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, canonical(v[k])])) : v;
const key = v => createHash('sha256').update(JSON.stringify(canonical(v))).digest('hex');
export function registryIndex(registry) {
    if (registry.version !== '0.1' || !Array.isArray(registry.runs)) throw Error('Invalid cohort registry');
    const index = new Map(), slots = new Set();
    for (const row of registry.runs) {
        if (!['runId','study','protocol','cohort','repetition','harnessRevision','apiRevision','evaluatorRevision','modelIdentity'].every(k => nonempty(row[k])) || !digest(row.digest) || !Number.isSafeInteger(row.order) || row.order < 1 || !/^S[0-3]A[0-3]\/U[01]$/.test(row.condition) || !/^G\d{2}$/.test(row.goal)) throw Error('Invalid cohort declaration');
        const slot = JSON.stringify([row.study,row.protocol,row.cohort,row.repetition,row.condition,row.goal]);
        if (index.has(row.runId) || slots.has(slot)) throw Error('Duplicate cohort declaration or planned slot');
        index.set(row.runId,row); slots.add(slot);
    }
    return index;
}
export function cohortIdentity(run, declaration) {
    const recorded = {model:run.controls?.model, limits:run.controls?.limits, evaluator:run.controls?.evaluator, environment:run.controls?.environment, specification:run.specification, promptDigest:run.promptDigest, apparatus:run.apparatus};
    const reasons = [];
    if (!declaration) reasons.push('missing-experimental-declaration');
    else if (declaration.digest !== run.digest || declaration.condition !== `${run.treatment}/${run.uriMode}` || declaration.goal !== run.goal) reasons.push('declaration-mismatch');
    if (run.classification !== 'formal') reasons.push('development-or-unknown-classification');
    if (run.validity !== 'valid') reasons.push('run-validity-not-valid');
    if (!digest(run.promptDigest) || !['fixture','goals','registry','examples'].every(k => digest(run.specification?.[k]?.digest)) || !recorded.model || !recorded.limits || !recorded.evaluator || !recorded.environment) reasons.push('incomplete-recorded-controls');
    if (run.apparatus !== 'routed') reasons.push('historical-or-unknown-apparatus');
    const declared = declaration && !reasons.includes('declaration-mismatch') ? Object.fromEntries(['study','protocol','cohort','harnessRevision','apiRevision','evaluatorRevision','modelIdentity'].map(k => [k,declaration[k]])) : null;
    return {identity:key({recorded,declared}),formalEligible:reasons.length===0,reasons,declared,repetition:declared?declaration.repetition:null,order:declared?declaration.order:null,modelProvenanceVerified:run.modelProvenanceVerified===true};
}
