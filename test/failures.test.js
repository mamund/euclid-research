/** EUCLID failure classification regression checks. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyAction, failureObservations, summarize } from '../analysis/failures.js';
import { validateEvent } from '../analysis/integrity.js';

test('distinguishes action syntax and contract without repair', () => {
    assert.equal(classifyAction('{'), 'invalid-json');
    assert.equal(classifyAction('```json\n{}\n```'), 'markdown-fence');
    assert.equal(classifyAction('```json\n{\n```'), 'invalid-json');
    assert.equal(classifyAction('{"action":"GET"}'), 'invalid-action-identifier');
    assert.equal(classifyAction('{}'), 'action-contract');
    assert.equal(classifyAction(undefined), 'unclassified');
});
test('separates HTTP events, later success, termination and business outcome', () => {
    const events = [
        { sequence: 1, type: 'http.response', data: { status: 405 } },
        { sequence: 2, type: 'http.response', data: { status: 200 } },
        { sequence: 3, type: 'model.response', data: { output: '{' } },
        { sequence: 4, type: 'run.terminated', data: { reason: 'malformed-action' } }
    ];
    const row = failureObservations(events, { outcome: 'success', classification: 'preflight', unintendedChanges: 0 });
    assert.equal(row.outcome, 'success');
    assert.equal(row.observations[0].laterHttpSuccessSequence, 2);
    assert.equal(row.observations[1].detail, 'invalid-json');
    assert.equal(summarize([row])[0].successes, 1);
    assert.equal(summarize([row, {...row, classification: 'formal'}]).length, 2);
});
test('records provider length and configured exhaustion independently', () => {
    const row = failureObservations([
        { sequence: 1, type: 'model.response', data: { providerMetrics: { done_reason: 'length' } } },
        { sequence: 2, type: 'run.terminated', data: { reason: 'step-limit' } }
    ], {});
    assert.deepEqual(row.observations.map(e => e.detail), ['provider-output-limit', 'step-limit']);
});
test('U0 mapping needs no seed; U1 still requires one', () => {
    const e = {runId:'r', sequence:1, timestamp:'2026-12-22T00:00:00Z', type:'environment.uriMapping', data:{mode:'U0', addresses:{'/':'/'}}};
    assert.doesNotThrow(() => validateEvent(e));
    assert.throws(() => validateEvent({...e, data:{...e.data, mode:'U1'}}));
});
