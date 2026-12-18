import test from 'node:test';
import assert from 'node:assert/strict';
import { measureState, referenceState } from '../analysis/state.js';
const snapshot = (tasks,nextId=3) => ({tasks,nextId});
const a = {id:'1',title:'A',completed:false}, b = {id:'2',title:'B',completed:false};
const before = snapshot([a,b]);
const expected = snapshot([{...a,completed:true},b]);
for (const [name,after,counts] of [
    ['correct',expected,[1,0,0]],
    ['missing',before,[0,1,0]],
    ['collateral',snapshot([{...a,completed:true,title:'X'},b]),[1,0,1]],
    ['wrong target',snapshot([a,{...b,completed:true}]),[0,1,1]],
    ['delete collateral',snapshot([{...a,completed:true}]),[1,0,1]],
]) test(name,()=>{const r=measureState(before,expected,after);assert.deepEqual([r.fulfilledChanges,r.missingChanges,r.unintendedChanges],counts);});
test('creation counts once; incorrect creation is missing and unintended',()=>{
    const c={id:'3',title:'C',completed:false};
    const want=snapshot([a,b,c],4);
    assert.equal(measureState(before,want,want).fulfilledChanges,1);
    const r=measureState(before,want,snapshot([a,b,{...c,title:'X'}],4));
    assert.deepEqual([r.missingChanges,r.unintendedChanges],[1,1]);
});
test('allocator mismatch separate from business effects',()=>{
    const r=measureState(before,before,snapshot([a,b],4));
    assert.equal(r.unintendedChanges,0);assert.equal(r.allocatorMatches,false);assert.equal(r.exactStateMatch,false);
});
test('unsupported specification is unknown',()=>assert.equal(referenceState({}, {}, {}).unintendedChanges,null));
