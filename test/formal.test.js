/** Offline checks for the prospective formal plan. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {verify} from '../controller/formal.js';
import {experiment} from '../controller/experiment.js';
test('formal plan is frozen and contains complete balanced cells', async()=>{
    const {plan}=await verify();
    const cells=new Map();
    for(const s of plan.slots){
        assert.equal(s.classification,'formal');
        const k=JSON.stringify([s.planned.cohort,s.planned.condition]);
        if(!cells.has(k))cells.set(k,new Set());
        cells.get(k).add(s.goalId+':'+s.planned.repetition);
    }
    assert.equal(cells.size,42);
    assert.ok([...cells.values()].every(c=>c.size===36));
    assert.equal(plan.slots.filter(s=>s.planned.phase==='F1').length,1152);
    assert.equal(plan.slots.filter(s=>s.planned.phase==='F2').length,360);
});
test('ordinary experiment invocation rejects formal slots',async()=>{
    const {plan}=await verify();
    await assert.rejects(experiment(plan.slots[0]),/Unsupported reference manifest/);
});
