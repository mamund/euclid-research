import { invalidModelUri } from '../analysis/request-rejection.js';
/** EUCLID prospective formal execution. Sequential, explicit authorization, no automatic replacement. */
import { readFile, writeFile, mkdir, appendFile } from 'node:fs/promises';
import { createHash, randomUUID } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { experiment } from './experiment.js';
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const base = 'research/formal/plans/';
export async function verify() {
    const bytes = await readFile(base + 'plan-v0.1.json');
    const plan = JSON.parse(bytes);
    const manifest = JSON.parse(await readFile(base + 'apparatus-v0.1.json'));
    if (digest(bytes) !== manifest.planDigest || plan.slots.length !== 1512 || new Set(plan.slots.map(s => s.id)).size !== 1512) throw Error('Plan mismatch');
    for (const [path, hash] of Object.entries(manifest.files)) {
        if (digest(await readFile(path)) !== hash) throw Error(`Apparatus mismatch: ${path}`);
    }
    return {plan, manifest, bytes};
}
export async function formal({phase, batch, execute = experiment, root = 'evidence/local/formal', commit} = {}) {
    const {plan, manifest, bytes} = await verify();
    if (!['F1','F2'].includes(phase) || !commit) throw Error('Phase and commit required');
    const dir = join(root, batch ?? randomUUID());
    await mkdir(dir, {recursive:true});
    const ledger = join(dir,'attempts.jsonl');
    let rows = [];
    try { rows = (await readFile(ledger,'utf8')).trim().split('\n').filter(Boolean).map(JSON.parse); } catch(e) { if(e.code !== 'ENOENT') throw e; }
    if (!rows.length) {
        if (phase !== 'F1') throw Error('F1 must precede F2 in same batch');
        await writeFile(join(dir,'plan.json'),bytes,{flag:'wx'});
        await writeFile(join(dir,'authorization.json'),JSON.stringify({commit,manifest},null,4),{flag:'wx'});
    } else {
        const auth = JSON.parse(await readFile(join(dir,'authorization.json')));
        const old = JSON.parse(await readFile(base + 'apparatus-original-v0.1.json'));
        if (digest(await readFile(join(dir,'plan.json'))) !== manifest.planDigest || (JSON.stringify(auth.manifest) !== JSON.stringify(manifest) && JSON.stringify(auth.manifest) !== JSON.stringify(old))) throw Error('Batch authorization mismatch');
        if (auth.commit !== commit) await appendFile(join(dir,'continuations.jsonl'), JSON.stringify({originalCommit:auth.commit,commit,manifest,time:new Date().toISOString()})+'\n');
    }
    const done = rows.filter(r=>r.event==='completed');
    for (const [i,r] of done.entries()) {
        if (rows[2*i]?.event !== 'started' || rows[2*i]?.slot !== r.slot || r.slot !== plan.slots[i]?.id) throw Error('Ledger order mismatch');
        if (!r.declaration || !r.result.path) throw Error('Batch requires manual review; no automatic replacement');
        const raw = await readFile(join(dir, r.declaration.runId+'.jsonl'));
        if (digest(raw) !== r.declaration.digest) throw Error('Trace digest mismatch');
        if (r.result.validity === 'incomplete' && invalidModelUri(raw.toString().trim().split('\n').map(JSON.parse))) {
            r.result = {...r.result, validity:'valid'};
        }
    }
    if (rows.length !== done.length*2 || done.some(r=>r.result.validity!=='valid'||r.tokens===null||r.review)) throw Error('Batch requires manual review; no automatic replacement');
    const ids = new Set(done.map(r=>r.slot));
    if (phase==='F2' && plan.slots.some(s=>s.planned.phase==='F1'&&!ids.has(s.id))) throw Error('F1 incomplete');
    let tokens=done.reduce((n,r)=>n+r.tokens,0), elapsedMs=done.reduce((n,r)=>n+r.elapsedMs,0);
    const registry={version:'0.1',slots:plan.slots.map(s=>s.planned),runs:done.map(r=>r.declaration)};
    if (done.length) await writeFile(join(dir,'cohort-registry.json'),JSON.stringify(registry,null,4));
    for (const slot of plan.slots.filter(s=>s.planned.phase===phase&&!ids.has(s.id))) {
        if(tokens>=plan.ceilings.tokens||elapsedMs>=plan.ceilings.elapsedMs) throw Error('Administrative ceiling reached');
        await verify();
        await appendFile(ledger,JSON.stringify({event:'started',slot:slot.id,time:new Date().toISOString()})+'\n');
        const start=performance.now();
        let result, count=null, declaration=null, review=null;
        try {
            result=await execute(slot,{formalAuthorized:true,evidenceDir:dir,progress:true});
            const raw=await readFile(result.path), events=raw.toString().trim().split('\n').map(JSON.parse);
            const calls=events.filter(e=>e.type==='model.response');
            const requests=events.filter(e=>e.type==='model.request');
            if(calls.length===requests.length&&calls.every(e=>['inputTokens','outputTokens'].every(k=>Number.isSafeInteger(e.data.metrics?.[k])&&e.data.metrics[k]>=0))) count=calls.reduce((n,e)=>n+e.data.metrics.inputTokens+e.data.metrics.outputTokens,0);
            const provenance=events.find(e=>e.type==='model.provenance')?.data;
            const identity=JSON.stringify([provenance?.name,provenance?.digest??null,provenance?.modelDetails??null]);
            if(provenance?.name!==slot.harness.model.name||done.some(r=>r.declaration?.cohort===slot.planned.cohort&&r.declaration.modelIdentity!==identity)) review='Model identity changed or missing';
            declaration={...slot.planned,runId:events[0].runId,digest:digest(raw),harnessRevision:manifest.planDigest,apiRevision:manifest.planDigest,evaluatorRevision:manifest.files['evaluators/tasks.js'],modelIdentity:identity};
        } catch(e) { result={validity:'incomplete',error:e.message}; }
        const row={event:'completed',slot:slot.id,result,tokens:count,elapsedMs:Math.ceil(performance.now()-start),declaration,review};
        await appendFile(ledger,JSON.stringify(row)+'\n');
        if (result.validity === 'incomplete' && declaration && invalidModelUri((await readFile(result.path,'utf8')).trim().split('\n').map(JSON.parse))) result = {...result,validity:'valid'};
        if(result.validity!=='valid'||count===null||review) throw Error(`Paused at ${slot.id}; review ${ledger}`);
        done.push(row); registry.runs.push(declaration);
        await writeFile(join(dir,'cohort-registry.json'),JSON.stringify(registry,null,4));
        tokens+=count; elapsedMs+=row.elapsedMs;
    }
    return dir;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href) {
    try {
        const [phase,flag,batch]=process.argv.slice(2);
        if(phase==='--verify') { await verify(); console.log('Plan and apparatus verified'); }
        else {
            if(flag!=='--authorize'||!process.env.OLLAMA_API_KEY) throw Error('Explicit --authorize and OLLAMA_API_KEY required');
            const commit=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
            if(execFileSync('git',['status','--porcelain'],{encoding:'utf8'}).trim()) throw Error('Commit all changes before execution');
            console.log(await formal({phase,batch,commit}));
        }
    } catch(e) { console.error(e.message); process.exitCode=1; }
}
