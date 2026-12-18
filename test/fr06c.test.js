import test from 'node:test';
import assert from 'node:assert/strict';
import { compare } from '../analysis/comparison.js';
import { aggregate } from '../analysis/aggregation.js';
const rows = (treatment, cost) => Array.from({length:12},(_,i)=>({runId:treatment+i,goal:`G${String(i+1).padStart(2,'0')}`,treatment,uriMode:'U1',validity:'valid',outcome:'success',inputTokens:cost,outputTokens:0,requests:1,errors:0,unintendedChanges:0,cohort:{identity:'x',formalEligible:true}}));
test('formal repeated observations use equal goal means',()=>{
    const a=rows('S0A1',10), b=rows('S0A2',20);
    a.push({...a[0],runId:'extra',inputTokens:34});
    const c=compare([...a,...b]).cohorts[0];
    assert.equal(c.frontier[0].conditions[0].tokens,11);
    assert.equal(c.contrasts[0].delta.tokens.mean,9);
    assert.equal(c.contrasts[0].pairs[0].leftRun,null);
});
test('formal missing goal or cost excludes frontier condition',()=>{
    const a=rows('S0A1',10), b=rows('S0A2',20); a.pop(); b[0].inputTokens=null;
    assert.equal(compare([...a,...b]).cohorts[0].frontier[0].conditions.length,0);
});
test('cost per achievement includes failed attempts and suppresses incomplete costs',()=>{
    const a=rows('S0A1',10); a[0].outcome='failure';
    assert.equal(aggregate(a).cells[0].costPerAchievement.logicalTokens,120/11);
    a[0].inputTokens=null;
    assert.equal(aggregate(a).cells[0].costPerAchievement.logicalTokens,null);
});
