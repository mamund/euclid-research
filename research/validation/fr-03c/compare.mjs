/** FR-03c frozen labels; offline CLI integrity and historical compatibility checks. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { isDeepStrictEqual } from 'node:util';
import { analyze } from '../../../analysis/analyze.js';
const load = name => JSON.parse(fs.readFileSync(new URL(name, import.meta.url)));
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const parse = bytes => bytes.toString().trim().split('\n').map(JSON.parse);
const historical = load('historical.json');
const read = h => {
    const bytes = fs.readFileSync(h.path);
    if (hash(bytes) !== h.sha256) throw Error('Digest mismatch: ' + h.path);
    return bytes;
};
const results = [];
function record(id, expected, actual) {
    results.push({id, expected, actual, pass: Object.keys(expected).every(k => isDeepStrictEqual(expected[k], actual[k]))});
}
for (const c of load('cases.json')) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'euclid-fr03c-'));
    try {
        const original = read(historical[0]);
        const events = parse(original);
        const incomplete = Buffer.from(events.slice(0,-1).map(e => JSON.stringify(e)).join('\n')+'\n');
        let first = original, second = original;
        if (c.mode === 'conflicting') second = Buffer.concat([original, Buffer.from('\n')]);
        if (c.mode === 'incomplete') {
            const other = parse(read(historical[1]));
            second = Buffer.from(other.slice(0,-1).map(e => JSON.stringify(e)).join('\n')+'\n');
        }
        if (c.mode === 'malformed') second = Buffer.from('{invalid\n');
        if (c.mode === 'incomplete-first') first = incomplete;
        fs.writeFileSync(path.join(dir,'a.jsonl'),first);
        fs.writeFileSync(path.join(dir,'b.jsonl'),second);
        const out = path.join(dir,'out');
        const child = spawnSync(process.execPath,['analysis/analyze.js',dir,'--out',out],{encoding:'utf8'});
        if (child.error) throw child.error;
        const actual = {exit:child.status,output:fs.existsSync(out)};
        if (actual.output) {
            const issues = JSON.parse(fs.readFileSync(path.join(out,'issues.json')));
            const provenance = JSON.parse(fs.readFileSync(path.join(out,'provenance.json')));
            actual.runs = JSON.parse(child.stdout).runs;
            actual.issues = issues.length;
            actual.inputs = provenance.inputs.length;
            actual.issueDigest = issues.some(i => i.digest === hash(second));
        }
        record(c.id,c.expected,actual);
    } finally { fs.rmSync(dir,{recursive:true,force:true}); }
}
for (const h of historical) {
    const r = analyze(parse(read(h)),h.sha256,false);
    for (const e of h.requests) {
        const a = r.requests.find(x => x.sequence === e.sequence);
        record(h.path+':'+e.sequence,e,{sequence:a?.sequence,code:a?.code,historicalMatch:a?.historicalMatch});
    }
}
console.log(JSON.stringify({total:results.length,passed:results.filter(r=>r.pass).length,results},null,2));
if (results.some(r=>!r.pass)) process.exitCode=1;
