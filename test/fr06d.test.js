import test from 'node:test';
import assert from 'node:assert/strict';
import { auditPlan } from '../analysis/plan.js';
const slots=Array.from({length:12},(_,i)=>({study:'s',protocol:'p',cohort:'c',repetition:'1',condition:'S0A2/U1',goal:`G${String(i+1).padStart(2,'0')}`,order:i+1}));
const ds=slots.map((p,i)=>({...p,runId:`r${i}`,digest:'a'.repeat(64)}));
const declarations=new Map(ds.map(d=>[d.runId,d]));
const runs=ds.map(d=>({...d,treatment:'S0A2',uriMode:'U1',cohort:{formalEligible:true,identity:'x'}}));
test('complete planned cell is eligible; absent plan is not',()=>{
    assert.equal(auditPlan({slots},declarations,runs,[]).eligibleRuns.size,12);
    assert.equal(auditPlan(null,declarations,runs,[]).eligibleRuns.size,0);
});
test('missing and rejected slots block formal comparison',()=>{
    const a=auditPlan({slots},declarations,runs.slice(0,10),[ds[10]]);
    assert.equal(a.eligibleRuns.size,0);
    assert.equal(a.report.slots[10].status,'rejected');
    assert.equal(a.report.slots[11].status,'evidence-missing');
    assert.equal(auditPlan({slots},new Map(),[],[]).report.slots[0].status,'unexecuted');
});
test('duplicate planned order rejected',()=>assert.throws(()=>auditPlan({slots:[slots[0],{...slots[1],order:1}]},new Map(),[],[])));
