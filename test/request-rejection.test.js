/** Regression coverage for pre-dispatch invalid URI adjudication. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { invalidModelUri } from '../analysis/request-rejection.js';
const events = [
    {type:'run.started',data:{manifest:{harness:{entryUri:'http://127.0.0.1:8080/'}}}},
    {type:'action.parsed',sequence:2,data:{action:'request',uri:'http://127..0.1:8080/'}},
    {type:'run.error',sequence:3,data:{phase:'transport',message:'Invalid URL'}},
    {type:'run.terminated',sequence:4,data:{reason:'transport-error'}},
    {type:'evaluation.completed',data:{status:'failure'}},
    {type:'run.completed',data:{validity:'incomplete'}}
];
test('only reproducible pre-dispatch invalid URLs qualify',()=>{
    assert.equal(invalidModelUri(events),true);
    for (const change of [e=>e[1].data.uri='/tasks',e=>e[2].data.message='fetch failed',e=>e[2].sequence++,e=>e[3].data.reason='timeout',e=>e.pop()]) {
        const copy=structuredClone(events);change(copy);assert.equal(invalidModelUri(copy),false);
    }
});
