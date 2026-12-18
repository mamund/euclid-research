/** Tests for the first offline analyzer increment. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { classify, matches, analyze } from '../analysis/analyze.js';
const entry='http://localhost/';
const response=(sequence,affordances,headers={})=>({sequence,data:{uri:entry,status:200,headers,body:JSON.stringify({affordances})}});
const input=rs=>rs.map(r=>JSON.stringify({observation:r.data})).join('\n');
const req=(uri,method='GET')=>({uri,method});
test('entry and revisit',()=>{assert.equal(classify(req(entry),entry,[],'',0).code,'E');assert.equal(classify(req(entry),entry,[],'',1).code,'D');});
test('current and retained disclosure',()=>{const a=response(1,[{href:'/tasks'}]),b=response(2,[]);assert.equal(classify(req('/tasks'),entry,[a],input([a]),1).code,'A');assert.equal(classify(req('/tasks'),entry,[a,b],input([a,b]),2).code,'R');});
test('unverified exposure and manufactured',()=>{const a=response(1,[{href:'/tasks'}]);assert.equal(classify(req('/tasks'),entry,[a],'',1).code,'I');assert.equal(classify(req('/other'),entry,[a],input([a]),1).code,'M');});
test('Location disclosure',()=>{const a=response(1,[],{location:'/new'});assert.equal(classify(req('/new'),entry,[a],input([a]),1).code,'D');});
test('fixed query and path case',()=>{assert.equal(matches(new URL('/x?a=2',entry),'/x?a=1',entry),false);assert.equal(matches(new URL('/X',entry),'/x',entry),false);});
test('A1 and A3 distinction',()=>{const a=response(1,[{href:'/x'},{href:'/x',method:'POST',inputs:[]}]);const c=classify(req('/x?a=1'),entry,[a],input([a]),1).candidates;assert.equal(c[0].method,'unspecified');assert.equal(c[1].method,'conflicts');assert.equal(c[1].inputs,'conflicts');});
test('reject invalid sequence',()=>assert.throws(()=>analyze([{runId:'a',sequence:2}],'x',true),/sequence/));

// Interface checks use only the candidate's own advertised contract.
import { assessInterface, operationMatch } from '../analysis/interface.js';
const assess = (a, r = {}) => assessInterface({method:'POST',body:null,headers:{},...r}, new URL(r.uri || '/x',entry), a);
const field = (name, rules, location='body') => ({name,in:location,...(rules ? {constraints:rules} : {})});
test('A2 leaves inputs unspecified',()=>assert.equal(assess({method:'POST'}).operation,'partial/unspecified'));
test('explicit empty inputs reject even empty body',()=>assert.equal(assess({method:'POST',inputs:[]},{body:{}}).inputs,'conflicts'));
test('required field and minimum properties',()=>{
    const a={method:'POST',inputs:[field('title',{required:true,type:'string'})],bodyConstraints:{type:'object',minProperties:1,additionalProperties:false}};
    assert.equal(assess(a,{body:{}}).inputConstraints,'conflicts');
    assert.equal(assess(a,{body:{title:'milk'}}).inputConstraints,'conforms');
    assert.equal(assess(a,{body:{title:'milk',extra:1}}).inputConstraints,'conflicts');
});
test('query repetition and location',()=>{
    const a={method:'POST',inputs:[field('completed',{enum:['true','false']},'query')]};
    assert.equal(assess(a,{uri:'/x?completed=true&completed=false'}).inputs,'conflicts');
    assert.equal(assess(a,{body:{completed:true}}).inputs,'conflicts');
    assert.equal(assess(a,{uri:'/x?completed=maybe'}).inputConstraints,'conflicts');
});
test('nullable dates and calendar validity',()=>{
    const a={method:'POST',inputs:[field('dateDue',{type:['string','null'],format:'date',required:true})]};
    for(const [v,status] of [[null,'conforms'],['2028-02-29','conforms'],['2027-02-29','conflicts'],[42,'conflicts']]) assert.equal(assess(a,{body:{dateDue:v}}).inputConstraints,status);
});
test('pattern, length, and unknown constraint',()=>{
    const a={method:'POST',inputs:[field('title',{type:'string',minLength:1,pattern:'\\S'})]};
    assert.equal(assess(a,{body:{title:' '}}).inputConstraints,'conflicts');
    a.inputs[0].constraints.futureRule=true;
    assert.equal(assess(a,{body:{title:'milk'}}).inputConstraints,'indeterminate');
});
test('media type is case insensitive and ignores parameters',()=>{
    const a={method:'POST',inputs:[field('title')],mediaType:'application/json'};
    assert.equal(assess(a,{body:{title:'milk'},headers:{'Content-Type':'Application/JSON; charset=utf-8'}}).mediaType,'conforms');
    assert.equal(assess(a,{body:{title:'milk'},headers:{'Content-Type':'text/plain'}}).mediaType,'conflicts');
});
test('candidate fields cannot be combined',()=>{
    const candidates=[assess({method:'POST',inputs:[]},{body:{title:'milk'}}),assess({method:'PATCH',inputs:[field('title')]},{body:{title:'milk'}})];
    assert.equal(operationMatch(candidates,'A'),'conflict');
});

test('serialized JSON body matches parsed object', () => {
    const a = {method:'POST', inputs:[field('description',{required:true,type:'string'})], bodyConstraints:{type:'object',minProperties:1,additionalProperties:false}, mediaType:'application/json'};
    const headers = {'Content-Type':'application/json'};
    const parsed = assess(a,{body:{description:'Pay supplier invoice'},headers});
    const serialized = assess(a,{body:'{"description":"Pay supplier invoice"}',headers});
    assert.deepEqual(serialized, parsed);
    assert.equal(serialized.operation,'compatible');
});
test('absent, malformed and non-object bodies remain distinct', () => {
    const a = {method:'POST',inputs:[field('title',{required:true,type:'string'})]};
    for (const [body,status] of [[null,'absent'],['{','malformed'],['null','non-object'],['[]','non-object'],['"text"','non-object']]) {
        const result = assess(a,{body});
        assert.equal(result.bodyStatus,status);
        assert.equal(result.operation,'conflict');
    }
});
test('serialized bodies retain field and constraint checks', () => {
    const a = {method:'POST',inputs:[field('title',{required:true,type:'string'})],bodyConstraints:{type:'object',minProperties:1,additionalProperties:false}};
    for (const body of ['{}','{"title":7}','{"title":"milk","extra":1}']) assert.equal(assess(a,{body}).operation,'conflict');
    assert.equal(assess({method:'POST',inputs:[]},{body:'{}'}).operation,'conflict');
});

import { callAccounting, cacheSummary, costSummary } from '../analysis/accounting.js';
import { initialAudit, auditTarget } from '../analysis/disclosure.js';
test('cache missing, zero and invalid remain distinct',()=>{
    const c=(v,i)=>callAccounting({metrics:{inputTokens:10,outputTokens:2},providerMetrics:{prompt_eval_cached_count:v}},i);
    const calls=[c(0,0),c(undefined,1),c(11,2),c(5,3)];
    assert.deepEqual(calls.map(x=>x.cacheStatus),['valid','missing','invalid','valid']);
    const s=cacheSummary(calls); assert.equal(s.cacheFraction,.25); assert.equal(s.initialCache.cached,0); assert.equal(s.subsequentCache.cached,5); assert.equal(s.uncachedTokens,null);
    assert.equal(cacheSummary([calls[1]]).cachedTokens,null);
});
test('successful run cost excludes failed runs',()=>{
    assert.equal(costSummary([{inputTokens:10,outputTokens:2,outcome:'success',modelCalls:1},{inputTokens:100,outputTokens:20,outcome:'failure',modelCalls:1}],[]).tokensPerSuccessfulRun,12);
});
test('opaque map is not disclosure evidence',()=>{
    const href='/r/'+'a'.repeat(32), map={mode:'U1',seed:'secret',addresses:{'/tasks':href}};
    const a=response(1,[{href}]);
    assert.equal(auditTarget(req(href),entry,[],[],map,map,matches).status,'undisclosed');
    assert.equal(auditTarget(req(href),entry,[a],[],map,map,matches).status,'exposure-unverified');
    assert.equal(auditTarget(req(href),entry,[a],[a.data],map,map,matches).firstDisclosureSequence,1);
    assert.equal(initialAudit('secret '+href,map,map).initialSeedDisclosure,true);
    assert.equal(initialAudit('',map,{...map,seed:'different'}).mappingConsistent,false);
});

// Matched contrasts and nondominance are descriptive, with no missing-value imputation.
import { compare, dominates } from '../analysis/comparison.js';
const sampleRun = (treatment, goal, tokens, extra={}) => ({runId:treatment+goal,treatment,goal,uriMode:'U1',model:'test',specification:{goals:{version:'0.4'}},outcome:'success',stateMatches:true,unintendedChanges:0,inputTokens:tokens,outputTokens:0,requests:2,errors:0,...extra});
test('matched differences and nonadjacent levels',()=>{
    const c=compare([sampleRun('S0A0','G01',10),sampleRun('S0A3','G01',20)]).cohorts[0];
    assert.equal(c.contrasts[0].adjacent,false); assert.equal(c.contrasts[0].delta.tokens.mean,10);
    assert.equal(c.contrasts[0].pairs[0].complexity,'C1');
    assert.deepEqual(c.frontier[0].conditions[1].dominatedBy,['S0A0/U1']);
});
test('missing and repeated goals excluded',()=>{
    const c=compare([sampleRun('S0A0','G01',10),sampleRun('S0A0','G01',11),sampleRun('S0A3','G01',20),sampleRun('S0A3','G02',20)]).cohorts[0];
    assert.equal(c.contrasts[0].pairs.length,0); assert.equal(c.frontier[0].excluded.length,1);
});
test('unknown costs cannot dominate',()=>{
    const a={success:1,unintendedChanges:0,tokens:null,requests:1,errors:0};
    assert.equal(dominates(a,{...a,tokens:10}),false);
});
test('different controls are not pooled',()=>{
    assert.equal(compare([sampleRun('S0A0','G01',10,{controls:{limit:1}}),sampleRun('S0A3','G01',20,{controls:{limit:2}})]).cohorts.length,2);
});

// FR-04: Regression checks for exposure recency and unsupported structures.
test('latest exposed response determines recency', () => {
    const a = response(1, [{href:'/tasks'}]);
    const b = response(2, []);
    assert.equal(classify(req('/tasks'), entry, [a,b], input([a]), 2).code, 'A');
});
test('unsupported affordance containers and entries are indeterminate', () => {
    for (const shape of [{href:'/tasks'}, null, [null], [{}]]) {
        const a = response(1, shape);
        assert.equal(classify(req('/tasks'), entry, [a], input([a]), 1).code, 'I');
    }
});

test('first verified disclosure survives later advertisements', () => {
    const a = response(1, [], {location:'/tasks'});
    const b = response(2, [{href:'/tasks'}]);
    const result = classify(req('/tasks'), entry, [a,b], input([a,b]), 2);
    assert.equal(result.code, 'A');
    assert.deepEqual(result.firstDisclosure, {sequence:1,channel:'location'});
});
test('invalid event envelope is rejected', () => {
    assert.throws(() => analyze([{runId:'a',sequence:1,type:'run.started',data:{}}], 'x', true), /envelope/);
});
