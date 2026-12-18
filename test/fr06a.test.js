import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cohortIdentity, registryIndex } from '../analysis/cohort.js';
const digest = 'a'.repeat(64);
const declaration = {runId:'r',digest,study:'study',protocol:'v1',cohort:'c',repetition:'1',order:1,condition:'S0A2/U1',goal:'G01',harnessRevision:'h',apiRevision:'a',evaluatorRevision:'e',modelIdentity:'provider-selected'};
const run = {runId:'r',digest,treatment:'S0A2',uriMode:'U1',goal:'G01',classification:'formal',validity:'valid',apparatus:'routed',promptDigest:digest,controls:{model:{name:'m'},limits:{maxSteps:30},evaluator:'reference-goal',environment:'tasks'},specification:Object.fromEntries(['fixture','goals','registry','examples'].map(k=>[k,{digest}]))};
test('formal eligibility requires explicit matching declaration',()=>{
    assert.equal(cohortIdentity(run,declaration).formalEligible,true);
    assert.equal(cohortIdentity(run).formalEligible,false);
    assert.equal(cohortIdentity(run,{...declaration,digest:'b'.repeat(64)}).formalEligible,false);
    assert.equal(cohortIdentity({...run,classification:'development'},declaration).formalEligible,false);
});
test('cohort identity excludes treatment and repetition but includes apparatus and controls',()=>{
    const a=cohortIdentity(run,declaration);
    assert.equal(a.identity,cohortIdentity({...run,treatment:'S1A2'},{...declaration,condition:'S1A2/U1',repetition:'2'}).identity);
    assert.notEqual(a.identity,cohortIdentity({...run,apparatus:'historical'},declaration).identity);
    assert.notEqual(a.identity,cohortIdentity(run,{...declaration,apiRevision:'b'}).identity);
});
test('registry rejects duplicate identities and slots',()=>{
    assert.equal(registryIndex({version:'0.1',runs:[declaration]}).size,1);
    assert.throws(()=>registryIndex({version:'0.1',runs:[declaration,{...declaration,runId:'r2'}]}));
    assert.throws(()=>registryIndex({version:'0.1',runs:[declaration,{...declaration,repetition:'2'}]}));
});
