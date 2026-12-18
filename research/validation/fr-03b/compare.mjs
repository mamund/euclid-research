/** Compare frozen FR-03b expectations without network access. */
import fs from 'node:fs';
import crypto from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import { analyze, matches } from '../../../analysis/analyze.js';
import { callAccounting, cacheSummary } from '../../../analysis/accounting.js';
import { initialAudit, auditTarget } from '../../../analysis/disclosure.js';
import { assessInterface } from '../../../analysis/interface.js';
const load = name => JSON.parse(fs.readFileSync(new URL(name, import.meta.url)));
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const read = path => fs.readFileSync(path);
const parse = bytes => bytes.toString().trim().split('\n').map(JSON.parse);
const results = [];
function record(id, expected, actual) {
    results.push({id, expected, actual, pass:Object.keys(expected).every(k=>isDeepStrictEqual(expected[k],actual[k]))});
}
for (const c of load('cases.json')) {
    const a = c.args;
    let actual;
    try {
        switch(c.kind) {
            case 'call': actual=callAccounting(...a); break;
            case 'cache': actual=cacheSummary(...a); break;
            case 'initial': actual=initialAudit(...a); break;
            case 'target': actual=auditTarget(...a,matches); break;
            case 'interface': actual=assessInterface(a[0],new URL(a[1]),a[2]); break;
            case 'lifecycle': {
                const bytes=read(a[0]);
                const source=load('historical.json').find(h=>h.path===a[0]);
                if(hash(bytes)!==source.sha256) throw Error('Template digest mismatch');
                let events=parse(bytes);
                const remove=type=>events.splice(events.findIndex(e=>e.type===type),1);
                switch(a[1]) {
                    case 'missing-completion': remove('run.completed'); break;
                    case 'sequence-gap': events[1].sequence+=100; break;
                    case 'mixed-id': events[1].runId='synthetic-other'; break;
                    case 'missing-evaluation': remove('evaluation.completed'); break;
                    case 'missing-http-response': remove('http.response'); break;
                    case 'duplicate-model-response': {const i=events.findIndex(e=>e.type==='model.response'); events.splice(i,0,structuredClone(events[i])); break;}
                    case 'reordered-lifecycle': {const i=events.findIndex(e=>e.type==='run.completed'); events.unshift(...events.splice(i,1)); break;}
                }
                if(a[1]!=='sequence-gap') events.forEach((e,i)=>e.sequence=i+1);
                try {analyze(events,'synthetic',false); actual={rejected:false};} catch {actual={rejected:true};}
                break;
            }
        }
        record(c.id,c.expected,Object.fromEntries(Object.keys(c.expected).map(k=>[k,actual[k]])));
    } catch(e) {results.push({id:c.id,expected:c.expected,error:e.message,pass:false});}
}
for(const h of load('historical.json')) {
    const bytes=read(h.path); if(hash(bytes)!==h.sha256) throw Error('Digest mismatch: '+h.path);
    const r=analyze(parse(bytes),h.sha256,!h.path.includes('-U1-'));
    for(const e of h.requests) {
        const a=r.requests.find(x=>x.sequence===e.sequence);
        record(h.path+':'+e.sequence,e,{sequence:a?.sequence,code:a?.code,firstDisclosureSequence:a?.opaqueAudit?.firstDisclosureSequence??null});
    }
}
console.log(JSON.stringify({total:results.length,passed:results.filter(r=>r.pass).length,results},null,2));
if(results.some(r=>!r.pass)) process.exitCode=1;
