/** Versioned research-output index and reproducibility fingerprints. */
import crypto from 'node:crypto';
import fs from 'node:fs';

export const version = '0.15-fr07';
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
export function ruleDigests() {
    return Object.fromEntries(fs.readdirSync(new URL('.', import.meta.url)).filter(n => n.endsWith('.js')).sort().map(n => [n, hash(fs.readFileSync(new URL(n, import.meta.url)))]));
}
export function traceability(outputs) {
    return {
        version, questionRegistry: '0.2', measurementSpecification: '0.4',
        primary: {RQ1:['SI02','SI07'], RQ2:['SI03','SI05','SI07'], RQ3:['SI04','SI06']},
        investigations: {
            SI01: {outputs:['requests.csv','runs.csv'], validation:'research/validation/fr-03, fr-03b, fr-03c', limitation:'Matching is not proof of cognitive reliance.'},
            SI02: {outputs:['requests.csv','summary.json','comparisons.json'], limitation:'Address counts and interface evidence; manufactured rates require explicit denominator.'},
            SI03: {outputs:['calls.csv','summary.json','aggregation.json','responses.csv','comparisons.json'], limitation:'Logical tokens are not billing; failed discovery cost attribution is deferred.'},
            SI04: {outputs:['comparisons.json','aggregation.json'], limitation:'Adjacent A contrasts; practical payoff thresholds not established.'},
            SI05: {outputs:['comparisons.json','requests.csv','aggregation.json'], limitation:'Adjacent S contrasts; input conformance only where observable.'},
            SI06: {outputs:['comparisons.json','plan.json','cohorts.json'], limitation:'Descriptive Pareto sets; formal uncertainty deferred.'},
            SI07: {outputs:['comparisons.json','summary.json','requests.csv','cohorts.json'], limitation:'Historical U0 cannot establish a controlled U0/U1 effect.'}
        },
        outputDigests: Object.fromEntries(Object.entries(outputs).sort(([a],[b])=>a.localeCompare(b)).map(([name,data])=>[name,hash(data)]))
    };
}
