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
