/** EUCLID ISO-001: deterministic tests of prompt separation and scoring. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { material, evaluate, runTrial } from '../scripts/test-provider-isolation.js';
for (const condition of ['negative', 'positive', 'isolation']) {
    test(condition + ' prompt separation', () => {
        const m = material(), prompts = [];
        const result = runTrial(condition, prompt => { prompts.push(prompt); return { output: 'UNKNOWN' }; }, m);
        assert.equal(prompts.length, condition === 'isolation' ? 2 : 1);
        assert.equal(prompts.at(-1).includes(m.code), condition === 'positive');
        if (condition === 'isolation') assert.ok(prompts[0].includes(m.code));
        assert.ok(result.evaluation.unknown);
    });
}
test('exact and embedded recall scoring', () => {
    const { code } = material();
    assert.deepEqual(evaluate(code, code), { exact: true, contains: true, unknown: false });
    assert.equal(evaluate('Code: ' + code, code).contains, true);
    assert.equal(evaluate('Code: ' + code, code).exact, false);
    assert.notEqual(material().code, code);
});
