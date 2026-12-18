import test from 'node:test';
import assert from 'node:assert/strict';
import { distribution, aggregate } from '../analysis/aggregation.js';
test('missing values retain coverage and suppress complete totals',()=>{
    const d=distribution([0,2,null]); assert.equal(d.covered,2); assert.equal(d.total,null); assert.equal(d.mean,1); assert.equal(d.sampleSD,Math.sqrt(2));
});
const row=(goal,requests)=>({goal,requests,validity:'valid',outcome:'success',treatment:'S0A2',uriMode:'U1',cohort:{identity:'x',formalEligible:true}});
test('unequal repetitions do not change goal weights',()=>{
    const rs=Array.from({length:12},(_,i)=>row(`G${String(i+1).padStart(2,'0')}`,i===0?12:0)); rs.push(row('G01',12));
    const c=aggregate(rs).cells[0]; assert.equal(c.equalGoalMean.requests,1); assert.equal(c.metrics.requests.mean,24/13);
});
test('incomplete goal coverage suppresses suite estimate',()=>assert.equal(aggregate([row('G01',1)]).cells[0].equalGoalMean.requests,null));
