import { test } from 'node:test';
import assert from 'node:assert/strict';
import { traceability, ruleDigests } from '../analysis/traceability.js';

test('FR07 maps all supporting investigations and fingerprints outputs', () => {
    const a = traceability({'runs.csv':'a','summary.json':'b'});
    const b = traceability({'summary.json':'b','runs.csv':'a'});
    assert.deepEqual(a,b);
    assert.equal(Object.keys(a.investigations).length,7);
    assert.notEqual(a.outputDigests['runs.csv'],traceability({'runs.csv':'c'}).outputDigests['runs.csv']);
    assert.match(ruleDigests()['analyze.js'],/^[a-f0-9]{64}$/);
});
