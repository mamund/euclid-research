/** Offline FR-04c regression cases. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { analyze, matches } from '../analysis/analyze.js';
import { validateEvent, validateManifest } from '../analysis/integrity.js';
import { auditTarget } from '../analysis/disclosure.js';
const hash = b => crypto.createHash('sha256').update(b).digest('hex');
const fixture = () => {
    const uri='http://localhost/';
    const counters={steps:1,requests:1,reason:'agent-stop'};
    const map={mode:'U1',seed:'synthetic',addresses:{}};
    const rows=[
        ['run.started',{manifest:{goalId:'G01',environment:{id:'tasks',treatment:'S0A0',uriMode:'U1'},harness:{entryUri:uri,model:{name:'synthetic'},limits:{}},evaluator:'G01'},specification:{}}],
        ['environment.verified',{verified:true,treatment:'S0A0',before:{},uriMapping:map}],
        ['model.request',{input:'',inputBytes:0,configuration:{}}],
        ['model.response',{output:'{}',metrics:{inputTokens:1,outputTokens:1}}],
        ['http.request',{method:'GET',uri,headers:{},body:null}],
        ['http.response',{status:200,uri,headers:{},body:'{}'}],
        ['run.terminated',counters],
        ['evaluation.completed',{status:'failure',stateMatches:true}],
        ['environment.uriMapping',map],
        ['run.completed',{...counters,evaluation:'failure',validity:'development-only'}]
    ];
    return Buffer.from(rows.map(([type,data],i)=>JSON.stringify({runId:'synthetic',sequence:i+1,timestamp:'2026-12-18T00:00:00Z',type,data})).join('\n')+'\n');
};
const parse = b => b.toString().trim().split('\n').map(JSON.parse);
const envelope = (type,data) => ({runId:'test',sequence:1,timestamp:'2026-12-18T00:00:00Z',type,data});
test('unknown event and malformed transport event rejected',()=>{
    assert.throws(()=>validateEvent(envelope('unknown',{})),/schema/);
    assert.throws(()=>validateEvent(envelope('http.error',{uri:'bad',message:'failure'})),/schema/);
});
test('duplicate manifest identities rejected',()=>{
    const r={runId:'x',digest:'a'.repeat(64)};
    assert.throws(()=>validateManifest({version:1,inclusionCriteria:'test',runs:[r,r]}),/duplicate/);
});
test('unsupported opaque representation is indeterminate',()=>{
    const entry='http://localhost/', href='/r/'+'a'.repeat(32), map={addresses:{x:href}};
    const data={uri:entry,body:'{"affordances":{}}',headers:{}};
    assert.equal(auditTarget({uri:href},entry,[{sequence:1,data}],[data],map,map,matches).status,'indeterminate');
});
test('transport failure is counted separately from HTTP errors',()=>{
    const events=parse(fixture());
    const i=events.findIndex(e=>e.type==='http.response');
    const response=events[i];
    response.type='http.error'; response.data={uri:response.data.uri,message:'synthetic transport failure'};
    const end=events.findIndex(e=>e.type==='run.terminated');
    events.splice(i+1,end-i-1);
    for(const e of events.filter(e=>['run.terminated','run.completed'].includes(e.type))) Object.assign(e.data,{steps:1,requests:1,reason:'transport-error'});
    events.forEach((e,j)=>e.sequence=j+1);
    const result=analyze(events,'synthetic',false);
    assert.equal(result.run.transportFailures,1); assert.equal(result.run.errors,0); assert.equal(result.requests[0].status,undefined);
    response.data.uri='http://localhost/wrong';
    assert.throws(()=>analyze(events,'synthetic',false),/Unmatched HTTP error/);
});
test('manifest enforcement and fatal ledger preserve output boundary',()=>{
    const dir=fs.mkdtempSync(path.join(os.tmpdir(),'euclid-fr04c-'));
    try {
        const bytes=fixture(), runId=parse(bytes)[0].runId;
        const input=path.join(dir,'a.jsonl'), manifest=path.join(dir,'manifest.json');
        fs.writeFileSync(input,bytes);
        const write=digest=>fs.writeFileSync(manifest,JSON.stringify({version:1,inclusionCriteria:'test',runs:[{runId,digest}]}));
        const invoke=out=>spawnSync(process.execPath,['analysis/analyze.js',dir,'--manifest',manifest,'--out',out],{encoding:'utf8'});
        write(hash(bytes)); const good=path.join(dir,'good'); assert.equal(invoke(good).status,0);
        write('0'.repeat(64)); const bad=path.join(dir,'bad'); assert.equal(invoke(bad).status,1); assert.equal(fs.existsSync(bad),false); assert.ok(fs.existsSync(bad+'.rejected.json'));
        write(hash(bytes)); fs.writeFileSync(path.join(dir,'b.jsonl'),Buffer.concat([bytes,Buffer.from('\n')]));
        const conflict=path.join(dir,'conflict'); assert.equal(invoke(conflict).status,1); assert.ok(fs.existsSync(conflict+'.rejected.json'));
    } finally {fs.rmSync(dir,{recursive:true,force:true});}
});
