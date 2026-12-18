/** EUCLID observable execution behavior; no inference of agent intent. */
import { callAccounting } from './accounting.js';
const canonical = value => Array.isArray(value) ? value.map(canonical) : value && typeof value === 'object' ? Object.fromEntries(Object.keys(value).sort().map(k => [k, canonical(value[k])])) : value;
const signature = d => JSON.stringify([d.method,d.uri,canonical(d.body ?? null)]);
const sum = xs => xs.every(x => Number.isFinite(x) && x >= 0) ? xs.reduce((a,b)=>a+b,0) : null;
export function measureBehavior(events, requests) {
    const seen = new Set(), targets = new Set(), failed = new Set();
    const raw = events.filter(e=>e.type==='http.request');
    const endings = events.filter(e=>['http.response','http.error'].includes(e.type));
    let episode = null, mutation = false;
    const episodes = [];
    const rows = requests.map((r,i)=> {
        const d = raw[i].data, sig = signature(d), success = r.status>=200 && r.status<300;
        const error = !!r.transportFailure || (r.status>=400 && r.status<600);
        const previous = endings[i-1];
        const allow = Object.entries(previous?.data?.headers ?? {}).find(([k])=>k.toLowerCase()==='allow')?.[1];
        const allowOpportunity = previous?.data?.status===405 && raw[i-1]?.data.uri===d.uri && typeof allow==='string';
        const modelRequest = events.findLast(e=>e.type==='model.request'&&e.sequence<raw[i].sequence);
        const modelResponse = events.findLast(e=>e.type==='model.response'&&e.sequence<raw[i].sequence);
        const row = {modelRequestSequence:modelRequest?.sequence??null,modelResponseSequence:modelResponse?.sequence??null,allowOpportunity,allowConsistentRetry:allowOpportunity&&allow.split(',').map(x=>x.trim()).includes(d.method),exactRepeat:seen.has(sig),targetRevisit:targets.has(d.uri),operationVariation:targets.has(d.uri)&&!seen.has(sig),repeatedError:error&&failed.has(sig),postMutationRetrieval:mutation&&['GET','HEAD'].includes(d.method),correctiveRetry:!!episode&&episode.lastUri===d.uri&&episode.lastSignature!==sig,requestDurationMs:Date.parse(endings[i]?.timestamp)-Date.parse(raw[i].timestamp)};
        if (!Number.isFinite(row.requestDurationMs)||row.requestDurationMs<0) row.requestDurationMs=null;
        if(error) { if(!episode) episode={start:i}; episode.lastUri=d.uri; episode.lastSignature=sig; failed.add(sig); }
        else if(success&&episode) { episodes.push({distance:i-episode.start}); episode=null; }
        if(success&&['POST','PUT','PATCH','DELETE'].includes(d.method)) mutation=true;
        seen.add(sig); targets.add(d.uri); return row;
    });
    const first = raw[0]?.sequence;
    const before = events.filter(e=>e.type==='model.response'&&e.sequence<first).map((e,i)=>callAccounting(e.data,i));
    const firstSuccess = requests.findIndex(r=>r.status>=200&&r.status<300);
    const calls = events.filter(e=>e.type==='model.response').map((e,i)=>callAccounting(e.data,i));
    const modelRequests = events.filter(e=>e.type==='model.request');
    return {rows,metrics:{...Object.fromEntries(['exactRepeat','targetRevisit','operationVariation','repeatedError','postMutationRetrieval','correctiveRetry','allowOpportunity','allowConsistentRetry'].map(k=>[k+'Count',rows.filter(r=>r[k]).length])),errorEpisodes:episodes.length+Number(!!episode),recoveredEpisodes:episodes.length,unresolvedEpisodes:Number(!!episode),recoveryDistances:episodes.map(e=>e.distance),callsBeforeFirstRequest:first===undefined?null:modelRequests.filter(e=>e.sequence<first).length,tokensBeforeFirstRequest:first===undefined?null:sum(before.flatMap(c=>[c.input,c.output])),requestsBeforeFirstSuccess:firstSuccess<0?null:firstSuccess,modelDurationMs:calls.length===modelRequests.length?sum(calls.map(c=>c.durationMs)):null,httpDurationMs:sum(rows.map(r=>r.requestDurationMs))}};
}
