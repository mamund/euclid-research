/** Offline comparison against frozen, manually specified expectations. */
import fs from 'node:fs';
import crypto from 'node:crypto';
import { classify, analyze } from '../../../analysis/analyze.js';
import { operationMatch } from '../../../analysis/interface.js';
const load = name => JSON.parse(fs.readFileSync(new URL(name, import.meta.url)));
const results = [];
for (const c of load('synthetic.json')) {
    try {
        const input = c.prior.filter(r => c.exposed.includes(r.sequence)).map(r => JSON.stringify({observation:r.data})).join('\n');
        const r = classify(c.request,c.entry,c.prior,input,c.index);
        const actual = {code:r.code};
        if ('operation' in c.expected) actual.operation = operationMatch(r.candidates,r.code);
        results.push({id:c.id,expected:c.expected,actual,pass:Object.keys(c.expected).every(k=>c.expected[k]===actual[k])});
    } catch (e) { results.push({id:c.id,pass:false,error:e.message}); }
}
for (const c of load('historical.json')) {
    const bytes = fs.readFileSync(c.path);
    const digest = crypto.createHash('sha256').update(bytes).digest('hex');
    if (digest !== c.sha256) throw Error('Evidence digest mismatch: '+c.path);
    const r = analyze(bytes.toString().trim().split('\n').map(JSON.parse),digest,false);
    for (const e of c.requests) {
        const a = r.requests.find(x=>x.sequence===e.sequence);
        const pass = a?.code===e.code && (e.firstDisclosureSequence===null || a?.opaqueAudit?.firstDisclosureSequence===e.firstDisclosureSequence);
        results.push({id:c.path+':'+e.sequence,expected:e,actual:{code:a?.code,firstDisclosureSequence:a?.opaqueAudit?.firstDisclosureSequence??null},pass});
    }
}
console.log(JSON.stringify({total:results.length,passed:results.filter(r=>r.pass).length,results},null,2));
if(results.some(r=>!r.pass)) process.exitCode=1;
