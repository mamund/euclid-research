import test from 'node:test';
import assert from 'node:assert/strict';
import { measureBehavior } from '../analysis/behavior.js';
function measure(items) {
    const events=items.flatMap(([method,uri,status,body],i)=>[{type:'http.request',sequence:2*i+1,timestamp:new Date(i*100).toISOString(),data:{method,uri,body}},{type:status===null?'http.error':'http.response',sequence:2*i+2,timestamp:new Date(i*100+10).toISOString(),data:{}}]);
    return measureBehavior(events,items.map(([method,uri,status])=>({method,uri,status,transportFailure:status===null})));
}
test('corrective retry and recovery distance',()=>{const x=measure([['PUT','/a',405],['PATCH','/a',200]]);assert.equal(x.metrics.recoveredEpisodes,1);assert.deepEqual(x.metrics.recoveryDistances,[1]);assert.equal(x.rows[1].correctiveRetry,true);});
test('repeated error and unresolved transport episode',()=>{const x=measure([['GET','/a',404],['GET','/a',404],['GET','/b',null]]);assert.equal(x.metrics.repeatedErrorCount,1);assert.equal(x.metrics.unresolvedEpisodes,1);});
test('canonical body and post mutation retrieval',()=>{const x=measure([['PATCH','/a',200,{a:1,b:2}],['PATCH','/a',200,{b:2,a:1}],['GET','/a',200]]);assert.equal(x.metrics.exactRepeatCount,1);assert.equal(x.metrics.postMutationRetrievalCount,1);assert.equal(x.metrics.httpDurationMs,30);});
test('empty execution has no first request or success',()=>{const x=measure([]);assert.equal(x.metrics.callsBeforeFirstRequest,null);assert.equal(x.metrics.requestsBeforeFirstSuccess,null);});
