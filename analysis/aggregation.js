/** EUCLID descriptive aggregation. Unknown measurements are never imputed. */
const known = x => Number.isFinite(x) && x >= 0;
export function distribution(values) {
    const a = values.filter(known).sort((x,y)=>x-y), n = a.length;
    const sum = n ? a.reduce((x,y)=>x+y,0) : null;
    const mean = n ? sum/n : null;
    return {expected:values.length,covered:n,missing:values.length-n,observedSum:sum,
        total:n===values.length&&n?sum:null,mean,median:n?(a[Math.floor((n-1)/2)]+a[Math.floor(n/2)])/2:null,
        sampleSD:n>1?Math.sqrt(a.reduce((s,x)=>s+(x-mean)**2,0)/(n-1)):null,min:a[0]??null,max:a.at(-1)??null};
}
const fields = 'requests errors transportFailures modelCalls intendedChanges fulfilledChanges missingChanges unintendedChanges actualChanges errorEpisodes recoveredEpisodes unresolvedEpisodes exactRepeatCount targetRevisitCount operationVariationCount repeatedErrorCount correctiveRetryCount postMutationRetrievalCount allowOpportunityCount allowConsistentRetryCount callsBeforeFirstRequest tokensBeforeFirstRequest requestsBeforeFirstSuccess modelDurationMs httpDurationMs elapsedMs responseBodyBytes representationResponses representationCovered domainBytes semanticBytes affordanceBytes titles descriptions constraints methods inputDefinitions'.split(' ');
const metrics = {success:r=>r.outcome==='success'?1:r.outcome==='failure'?0:null,logicalTokens:r=>known(r.inputTokens)&&known(r.outputTokens)?r.inputTokens+r.outputTokens:null,...Object.fromEntries(fields.map(k=>[k,r=>r[k]]))};
export function aggregate(runs, declarations = new Map(), issues = []) {
    const groups = new Map();
    for (const r of runs) {
        const key = JSON.stringify([r.cohort.identity,r.treatment,r.uriMode,r.cohort.formalEligible?'formal':'development-or-ineligible']);
        if (!groups.has(key)) groups.set(key,[]);
        groups.get(key).push(r);
    }
    const cells = [...groups.entries()].sort(([a],[b])=>a.localeCompare(b)).map(([key,rs])=>{
        const eligible = rs.filter(r=>r.validity==='valid'||r.validity==='development-only');
        const goals = [...new Set(rs.map(r=>r.goal))].sort();
        const byGoal = goals.map(goal=>({goal,attempts:rs.filter(r=>r.goal===goal).length,metrics:Object.fromEntries(Object.entries(metrics).map(([k,f])=>[k,distribution(eligible.filter(r=>r.goal===goal).map(f))]))}));
        const equalGoalMean = Object.fromEntries(Object.keys(metrics).map(k=>[k,goals.length===12&&Array.from({length:12},(_,i)=>`G${String(i+1).padStart(2,'0')}`).every(g=>goals.includes(g))&&byGoal.every(g=>g.metrics[k].covered>0&&g.metrics[k].missing===0)?byGoal.reduce((s,g)=>s+g.metrics[k].mean,0)/12:null]));
        const distributions=Object.fromEntries(Object.entries(metrics).map(([k,f])=>[k,distribution(eligible.map(f))]));
        const successes=eligible.filter(r=>r.outcome==='success').length;
        const ratio=(a,b)=>a!==null&&b!==null&&b>0?a/b:null;
        const costPerAchievement=Object.fromEntries(['logicalTokens','requests','errors'].map(k=>[k,eligible.length===rs.length&&distributions.success.missing===0?ratio(distributions[k].total,successes):null]));
        return {key:JSON.parse(key),costPerAchievement,recoveryRate:ratio(distributions.recoveredEpisodes.total,distributions.errorEpisodes.total),attempts:rs.length,evaluable:eligible.length,valid:rs.filter(r=>r.validity==='valid').length,successes:eligible.filter(r=>r.outcome==='success').length,metrics:Object.fromEntries(Object.entries(metrics).map(([k,f])=>[k,distribution(eligible.map(f))])),byGoal,equalGoalMean,recoveryDistances:distribution(eligible.flatMap(r=>r.recoveryDistances??[]))};
    });
    const slots = [...declarations.values()].map(d=>{const r=runs.find(r=>r.runId===d.runId&&r.digest===d.digest); return {runId:d.runId,condition:d.condition,goal:d.goal,repetition:d.repetition,status:r?(r.cohort.formalEligible?'valid-formal':'recorded-ineligible'):issues.some(i=>i.runId===d.runId&&i.digest===d.digest)?'rejected':'missing'};});
    return {cells,planned:declarations.size||null,slots,unassociatedIssues:issues.filter(i=>!slots.some(s=>s.runId===i.runId)).length};
}
