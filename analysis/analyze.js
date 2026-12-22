import { invalidModelUri } from './request-rejection.js';
import { version, ruleDigests, traceability } from './traceability.js';
import { aggregate } from './aggregation.js';
import { measureRepresentation, representationTotals } from './representation.js';
/**
 * EUCLID offline evidence analyzer, implementation increment 04.
 * Reads immutable JSONL traces; never calls a model or API.
 * Responsibility: integrity, address provenance and basic run accounting.
 * Interface assessment uses only advertised fields; descriptive comparisons are generated separately.
 */
import fs from 'node:fs';
import { auditPlan } from './plan.js';
import { cohortIdentity, registryIndex } from './cohort.js';
import { measureBehavior } from './behavior.js';
import { referenceState } from './state.js';
import { validateEvent, validateManifest } from './integrity.js';
import { compare, report } from './comparison.js';
import { callAccounting, cacheSummary, costSummary } from './accounting.js';
import { initialAudit, auditTarget } from './disclosure.js';
import { assessInterface, operationMatch } from './interface.js';
import path from 'node:path';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const count = n => Number.isSafeInteger(n) && n >= 0;
const sum = xs => xs.every(count) ? xs.reduce((a,b) => a+b,0) : null;

function address(value, base) {
    try { const u = new URL(value, base); return u; } catch { return null; }
}
function matches(target, href, base) {
    const u = address(href, base);
    return !!(target && u && target.origin === u.origin && target.pathname === u.pathname && (!u.search || u.search === target.search));
}
function observations(input) {
    const result = [];
    for (const line of (input || '').split('\n')) {
        try { const value = JSON.parse(line); if (value.observation) result.push(value.observation); } catch { /* prose */ }
    }
    return result;
}
function classify(request, entry, prior, input, index) {
    const target = address(request.uri, entry);
    if (!target) return {code:'I', candidates:[]};
    if (index === 0 && matches(target, entry, entry)) return {code:'E', candidates:[]};
    const seen = observations(input);
    const candidates = [];
    let uncertain = false;
    let latestAvailable;
    let firstDisclosure = null;
    let disclosed = matches(target, entry, entry);
    for (const event of prior) {
        const r = event.data;
        if (!seen.some(o => JSON.stringify(o) === JSON.stringify(r))) { uncertain = true; continue; }
        latestAvailable = event.sequence;
        const location = Object.entries(r.headers || {}).find(([k]) => k.toLowerCase() === 'location')?.[1];
        if (location && matches(target, location, r.uri)) {
            disclosed = true;
            firstDisclosure ??= {sequence:event.sequence,channel:'location'};
        }
        if (!r.body) continue;
        let body;
        try { body = JSON.parse(r.body); } catch { uncertain = true; continue; }
        if (!body || typeof body !== 'object') { uncertain = true; continue; }
        if (Object.hasOwn(body, 'affordances') && !Array.isArray(body.affordances)) { uncertain = true; continue; }
        for (const a of body.affordances || []) {
            if (!a || typeof a.href !== 'string' || !address(a.href, r.uri)) { uncertain = true; continue; }
            if (!matches(target, a.href, r.uri)) continue;
            firstDisclosure ??= {sequence:event.sequence,channel:'affordance'};
            candidates.push({sequence:event.sequence, rel:a.rel, ...assessInterface(request, target, a)});
        }
    }
    const code = candidates.some(c => c.sequence === latestAvailable) ? 'A' : candidates.length ? 'R' : disclosed ? 'D' : uncertain ? 'I' : 'M';
    return {code,candidates,firstDisclosure};
}
function analyze(events, digest, historicalU0) {
    const first = events[0];
    if (!first?.runId || events.some((e,i) => e?.runId !== first.runId || e.sequence !== i+1)) throw Error('Invalid run identity or sequence');
    for (const e of events) validateEvent(e);

    const one = type => { const a = events.filter(e => e.type === type); if (a.length !== 1) throw Error(`Expected one ${type}`); return a[0]; };
    const start = one('run.started'), end = one('run.completed'), evaluation = one('evaluation.completed').data;
    const verified = one('environment.verified'), terminated = one('run.terminated');
    if (start !== first || end !== events.at(-1) || !(start.sequence < verified.sequence && verified.sequence < terminated.sequence && terminated.sequence < one('evaluation.completed').sequence)) throw Error('Invalid lifecycle ordering');
    const mapping = verified.data.uriMapping;
    const finalMapping = events.find(e=>e.type==='environment.uriMapping')?.data;
    const m = start.data.manifest, u = m.environment.uriMode || (historicalU0 ? 'U0' : null);
    if (!u) throw Error('Missing URI mode; explicit historical U0 rule required');
    const requests = [], responses = [], calls = [], prior = [];
    let input, initialInput, pending, modelPending = false, modelCalls = 0;
    for (const e of events) {
        const d = e.data;
        if (['model.request','model.response','http.request','http.response','http.error'].includes(e.type) && !(e.sequence > verified.sequence && e.sequence < terminated.sequence)) throw Error('Execution event outside lifecycle');
        if (e.type === 'model.request') { if (modelPending || pending) throw Error('Unmatched prior request'); modelPending = true; input = d.input; if(modelCalls===0) initialInput=input; modelCalls++; }
        if (e.type === 'model.response') {
            if (!modelPending) throw Error('Unmatched model response');
            modelPending = false;
            calls.push({runId:first.runId,sequence:e.sequence,...callAccounting(d,modelCalls-1)});
        }
        if (e.type === 'http.request') {
            if (pending || modelPending) throw Error('Unmatched prior request');
            pending = {runId:first.runId, sequence:e.sequence, method:d.method, uri:d.uri, ...classify(d,m.harness.entryUri,prior,input,requests.length)};
            pending.operationMatch = operationMatch(pending.candidates, pending.code);
            pending.historicalMatch = pending.candidates.some(c => c.historicalMatch);
            if(u==='U1') pending.opaqueAudit=auditTarget(d,m.harness.entryUri,prior,observations(input),mapping,finalMapping,matches);
            requests.push(pending);
        }
        if (e.type === 'http.error') {
            if (!pending || pending.uri !== d.uri) throw Error('Unmatched HTTP error');
            pending.transportFailure = true; pending = null;
        }
        if (e.type === 'http.response') {
            if (!pending || pending.uri !== d.uri) throw Error('Unmatched HTTP response');
            pending.status = d.status; pending = null; prior.push(e);
            let b; try { b=JSON.parse(d.body); } catch { b=null; }
            responses.push({runId:first.runId,sequence:e.sequence,status:d.status,bytes:Buffer.byteLength(d.body||''),affordances:b?.affordances?.length||0,metadata:!!b?.metadata,...measureRepresentation(d.body)});
        }
    }
    if (pending) throw Error('Unmatched final HTTP request');
    if (modelPending && !events.some(e => e.type === 'run.error' && e.data.phase === 'model' && e.sequence > events.findLast(x => x.type === 'model.request').sequence && e.sequence < terminated.sequence)) throw Error('Unmatched final model request');
    if (modelCalls !== terminated.data.steps || modelCalls !== end.data.steps || requests.length !== terminated.data.requests || terminated.data.reason !== end.data.reason) throw Error('Recorded execution counters disagree');
    if (requests.length !== end.data.requests || evaluation.status !== end.data.evaluation) throw Error('Recorded counters/outcome disagree');
    const codes = Object.fromEntries([... 'EARDMI'].map(c=>[c,requests.filter(r=>r.code===c).length]));
    const paired = calls.filter(c=>c.cached!==null);
    const run = {runId:first.runId,digest,treatment:m.environment.treatment,uriMode:u,uriModeDerived:!m.environment.uriMode,goal:m.goalId,model:m.harness.model.name,configuration:m.harness.model.options,specification:start.data.specification,validity:end.data.validity,outcome:evaluation.status,stateMatches:evaluation.stateMatches,termination:end.data.reason,modelCalls,requests:requests.length,errors:requests.filter(r=>r.status>=400&&r.status<600).length,...codes,inputTokens:calls.length===modelCalls?sum(calls.map(c=>c.input)):null,outputTokens:calls.length===modelCalls?sum(calls.map(c=>c.output)):null,cachedTokens:sum(paired.map(c=>c.cached)),cacheCovered:paired.length,cachePairedInput:sum(paired.map(c=>c.input)),initialCached:calls[0]?.cached??null,invalidCache:calls.filter(c=>c.invalidCache).length,elapsedMs:Date.parse(end.timestamp)-Date.parse(start.timestamp)};
    run.classification = m.classification ?? null;
    if (run.classification === 'formal' && run.validity === 'incomplete' && invalidModelUri(events)) {
        run.recordedValidity = run.validity;
        run.validity = 'valid';
        run.validityAdjudication = 'predispatch-invalid-model-uri-v0.1';
    }
    run.promptDigest = start.data.promptDigest ?? null;
    run.apparatus = m.environment.uriMode ? 'routed' : historicalU0 ? 'historical' : 'unknown';
    run.modelProvenanceVerified = events.find(e => e.type === 'model.provenance')?.data.provenanceVerified === true;
    Object.assign(run, referenceState(start.data, verified.data, evaluation));
    run.transportFailures = requests.filter(r => r.transportFailure).length;
    run.controls = {model:m.harness.model,limits:m.harness.limits,evaluator:m.evaluator===m.goalId?'reference-goal':m.evaluator,environment:m.environment.id};
    Object.assign(run,cacheSummary(calls,modelCalls));
    if(u==='U1') Object.assign(run,initialAudit(initialInput,mapping,finalMapping),{opaqueRequests:requests.filter(r=>r.opaqueAudit).length,opaqueVerified:requests.filter(r=>r.opaqueAudit?.status==='verified').length});
    const behavior = measureBehavior(events, requests);
    Object.assign(run, behavior.metrics, representationTotals(responses));
    requests.forEach((r,i)=>Object.assign(r,behavior.rows[i]));
    return {run,requests,responses,calls};
}
function files(p) { return fs.statSync(p).isDirectory()?fs.readdirSync(p).sort().flatMap(n=>files(path.join(p,n))):p.endsWith('.jsonl')?[p]:[]; }
function csv(rows) {
    const keys=[...new Set(rows.flatMap(Object.keys))];
    const cell=v=>'"'+(v==null?'':typeof v==='object'?JSON.stringify(v):String(v)).replaceAll('"','""')+'"';
    return [keys.map(cell).join(','),...rows.map(r=>keys.map(k=>cell(r[k])).join(','))].join('\n')+'\n';
}
function main(args) {
    const outIndex=args.indexOf('--out'); if(outIndex<0||!args[outIndex+1]) throw Error('Use: node analysis/analyze.js INPUT... --out NEW_DIRECTORY [--historical-u0]');
    const out=args[outIndex+1], historical=args.includes('--historical-u0');
    const manifestIndex=args.indexOf('--manifest');
    const manifestBytes=manifestIndex<0?null:fs.readFileSync(args[manifestIndex+1]);
    const manifest=manifestBytes?JSON.parse(manifestBytes):null;
    const expected=manifest?validateManifest(manifest):null;
    const cohortIndex = args.indexOf('--cohort-registry');
    const cohortBytes = cohortIndex < 0 ? null : fs.readFileSync(args[cohortIndex+1]);
    const registry = cohortBytes ? JSON.parse(cohortBytes) : null;
    const declarations = registry ? registryIndex(registry) : new Map();
    const paths=args.filter((a,i)=>i!==outIndex&&i!==outIndex+1&&(manifestIndex<0||(i!==manifestIndex&&i!==manifestIndex+1))&&(cohortIndex<0||(i!==cohortIndex&&i!==cohortIndex+1))&&a!=='--historical-u0').flatMap(files).sort();
    const runs=[], requests=[], responses=[], calls=[], issues=[], seen=new Map(), inputs=[];
    for(const p of paths) {
        const bytes=fs.readFileSync(p), digest=hash(bytes);
        let id = null;
        try {
            try { id = JSON.parse(bytes.toString('utf8').split('\n')[0]).runId ?? null; } catch { /* unknown identity */ }
            const events=bytes.toString('utf8').trim().split('\n').map(JSON.parse);
            id = events[0].runId ?? null;
            if(seen.has(id)) { if(seen.get(id)!==digest) throw Error('Conflicting duplicate run ID'); continue; }
            seen.set(id,digest); inputs.push({runId:id,digest});
            const a=analyze(events,digest,historical); runs.push(a.run); requests.push(...a.requests); responses.push(...a.responses); calls.push(...a.calls);
        } catch(e) { issues.push({runId:id,digest,message:e.message}); }
    }
    if (expected) {
        for (const r of runs) if (expected.get(r.runId)!==r.digest) issues.push({runId:r.runId,digest:r.digest,message:'Unexpected run or digest mismatch'});
        for (const [runId,digest] of expected) if (!runs.some(r=>r.runId===runId&&r.digest===digest)) issues.push({runId,digest,message:'Manifest run missing or rejected'});
    }
    if (issues.some(i=>i.message==='Conflicting duplicate run ID') || (expected && issues.length)) {
        // Keep fatal diagnostics outside the output directory; never publish partial results.
        fs.writeFileSync(out+'.rejected.json',JSON.stringify({issues,inputs},null,2),{flag:'wx'});
        throw Error('Corpus rejected; see rejection ledger');
    }
    for (const r of runs) r.cohort = cohortIdentity(r,declarations.get(r.runId));
    const cohortAudit = {registryDigest:cohortBytes?hash(cohortBytes):null, runs:runs.map(r=>({runId:r.runId,...r.cohort})), unmatchedDeclarations:[...declarations.keys()].filter(id=>!runs.some(r=>r.runId===id)).sort()};
    const groups={};
    for(const r of runs) { const key=JSON.stringify([r.uriMode,r.treatment,r.cohort.identity,r.model,r.configuration,r.specification]); (groups[key]??=[]).push(r); }
    const summary=Object.values(groups).map(rs=>{ const complete=rs.filter(r=>r.inputTokens!==null&&r.outputTokens!==null), successes=rs.filter(r=>r.outcome==='success').length, total=complete.reduce((n,r)=>n+r.inputTokens+r.outputTokens,0); return {stateCoverage:rs.filter(r=>r.stateMeasurement==='measured').length,...Object.fromEntries(['intendedChanges','fulfilledChanges','missingChanges','unintendedChanges','actualChanges'].map(k=>[k,sum(rs.map(r=>r[k]))])),...costSummary(rs,calls.filter(c=>rs.some(r=>r.runId===c.runId))),opaqueRequests:sum(rs.map(r=>r.opaqueRequests)),opaqueVerified:sum(rs.map(r=>r.opaqueVerified)),uriMode:rs[0].uriMode,treatment:rs[0].treatment,model:rs[0].model,attempts:rs.length,successes,requests:sum(rs.map(r=>r.requests)),errors:sum(rs.map(r=>r.errors)),transportFailures:sum(rs.map(r=>r.transportFailures)),...Object.fromEntries([... 'EARDMI'].map(c=>[c,sum(rs.map(r=>r[c]))])),inputTokens:sum(rs.map(r=>r.inputTokens)),outputTokens:sum(rs.map(r=>r.outputTokens)),tokenCoverage:complete.length,tokensPerAttempt:complete.length?total/complete.length:null,tokensPerAchievement:complete.length===rs.length&&successes?total/successes:null}; });
    const plan = auditPlan(registry,declarations,runs,issues);
    const comparisons = compare(runs.filter(r=>!r.cohort.formalEligible||plan.eligibleRuns.has(r.runId)));
    fs.mkdirSync(out,{recursive:false});
    const outputs = {'plan.json':JSON.stringify(plan.report,null,2),'aggregation.json':JSON.stringify(aggregate(runs,declarations,issues),null,2),'cohorts.json':JSON.stringify(cohortAudit,null,2),'comparisons.json':JSON.stringify(comparisons,null,2),'report.md':report(comparisons),'calls.csv':csv(calls),'runs.csv':csv(runs),'requests.csv':csv(requests),'responses.csv':csv(responses),'summary.json':JSON.stringify(summary,null,2),'issues.json':JSON.stringify(issues,null,2),'provenance.json':JSON.stringify({version,ruleDigests:ruleDigests(),cohortRegistryDigest:cohortBytes?hash(cohortBytes):null,manifestDigest:manifestBytes?hash(manifestBytes):null,historicalU0:historical,inputs,inclusionCriteria:manifest?.inclusionCriteria??'All enumerated JSONL inputs; identical run IDs and digests deduplicated; invalid runs excluded and recorded in issues.json',acceptedRunIds:runs.map(r=>r.runId),rejected:issues.map(({runId,digest})=>({runId,digest}))},null,2)};
    outputs['traceability.json'] = JSON.stringify(traceability(outputs),null,2);
    for (const [name,data] of Object.entries(outputs)) fs.writeFileSync(path.join(out,name),data);
    console.log(JSON.stringify({runs:runs.length,issues:issues.length,summary},null,2));
    if(issues.length) process.exitCode=1;
}
export { classify, analyze, matches, observations };
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    main(process.argv.slice(2));
}
