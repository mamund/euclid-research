/** EUCLID call accounting and cohort cost measurements. No billing estimates. */
const valid = n => Number.isSafeInteger(n) && n >= 0;
const sum = xs => xs.reduce((a,b) => a+b,0);
export function callAccounting(data, index) {
    const p = data.providerMetrics || {}, m = data.metrics || {};
    const input = valid(m.inputTokens) ? m.inputTokens : null;
    const output = valid(m.outputTokens) ? m.outputTokens : null;
    const raw = p.prompt_eval_cached_count;
    const cached = valid(raw) && input !== null && raw <= input ? raw : null;
    return {index,input,output,cached,cacheStatus:raw == null ? 'missing' : cached === null ? 'invalid' : 'valid',
        invalidCache:raw != null && cached === null, uncached:null, finish:p.done_reason ?? null,
        durationMs:m.durationMs ?? null,promptEvalDuration:p.prompt_eval_duration ?? null,evalDuration:p.eval_duration ?? null};
}
export function cacheSummary(calls, expected = calls.length) {
    const paired = calls.filter(c=>c.cached !== null);
    const initial = paired.filter(c=>c.index===0), subsequent = paired.filter(c=>c.index>0);
    const part = cs => ({covered:cs.length,cached:cs.length?sum(cs.map(c=>c.cached)):null,input:cs.length?sum(cs.map(c=>c.input)):null});
    const all = part(paired);
    return {cacheCovered:all.covered,cacheExpected:expected,cachedTokens:all.cached,cachePairedInput:all.input,
        cacheFraction:all.input>0?all.cached/all.input:null,initialCache:part(initial),subsequentCache:part(subsequent),
        invalidCache:calls.filter(c=>c.invalidCache).length,uncachedTokens:null};
}
export function costSummary(runs, calls) {
    const complete = runs.filter(r=>r.inputTokens!==null&&r.outputTokens!==null);
    const successful = complete.filter(r=>r.outcome==='success');
    const total = rs=>sum(rs.map(r=>r.inputTokens+r.outputTokens));
    return {...cacheSummary(calls,sum(runs.map(r=>r.modelCalls))),successfulTokenCoverage:successful.length,
        tokensPerSuccessfulRun:successful.length?total(successful)/successful.length:null};
}
