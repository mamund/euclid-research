import { invalidModelUri } from './request-rejection.js';
/** EUCLID offline failure observations, v0.1. Never repairs model output. */
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { analyze } from './analyze.js';

export function classifyAction(output) {
    if (typeof output !== 'string') return 'unclassified';
    let action;
    try { action = JSON.parse(output); }
    catch {
        const fence = output.trim().match(/^```(?:json)?\s*\n([\s\S]*?)\n```$/i);
        if (fence) {
            try { JSON.parse(fence[1]); return 'markdown-fence'; } catch { /* invalid inner JSON */ }
        }
        return 'invalid-json';
    }
    if (action && typeof action === 'object' && !Array.isArray(action) && Object.hasOwn(action, 'action') && !['request', 'stop'].includes(action.action)) return 'invalid-action-identifier';
    return 'action-contract';
}

export function failureObservations(events, run) {
    const observations = [];
    const add = (event, category, detail, extra = {}) => observations.push({ sequence: event?.sequence ?? null, category, detail, ...extra });
    const end = events.find(e => e.type === 'run.terminated');
    const reason = end.data.reason;
    for (const e of events) {
        if (e.type === 'http.response' && e.data.status >= 400) {
            const next = events.find(x => x.sequence > e.sequence && x.type === 'http.response' && x.data.status >= 200 && x.data.status < 300);
            add(e, 'http-interaction', `HTTP-${e.data.status}`, { laterHttpSuccess: !!next, laterHttpSuccessSequence: next?.sequence ?? null });
        }
        if (e.type === 'http.error') add(e, 'transport', 'http-error');
        if (e.type === 'model.response' && e.data.providerMetrics?.done_reason === 'length') add(e, 'resource', 'provider-output-limit');
    }
    if (invalidModelUri(events)) add(end, 'action', 'invalid-model-uri');
    else if (reason === 'malformed-action') {
        const response = events.findLast(e => e.type === 'model.response' && e.sequence < end.sequence);
        add(response, 'action', classifyAction(response?.data.output));
    } else if (['step-limit', 'request-limit', 'context-limit', 'timeout'].includes(reason)) add(end, 'resource', reason);
    else if (reason !== 'agent-stop') add(end, ['model-error', 'transport-error'].includes(reason) ? 'execution-error' : 'unclassified', reason);
    return { runId: run.runId, digest: run.digest, classification: run.classification, validity: run.validity, model: run.model, treatment: run.treatment, uriMode: run.uriMode, goal: run.goal, termination: reason, outcome: run.outcome, unintendedChanges: run.unintendedChanges, observations };
}

export function summarize(rows) {
    const groups = new Map();
    for (const row of rows) {
        const key = JSON.stringify([row.classification, row.validity, row.model, row.treatment, row.uriMode]);
        if (!groups.has(key)) groups.set(key, { classification: row.classification, validity: row.validity, model: row.model, treatment: row.treatment, uriMode: row.uriMode, runs: 0, successes: 0, terminations: Object.create(null), events: Object.create(null), runsWithEvent: Object.create(null), httpErrorsWithLaterSuccess: 0, stateMeasured: 0, runsWithUnintendedChanges: 0 });
        const g = groups.get(key);
        g.runs++; g.successes += Number(row.outcome === 'success');
        g.terminations[row.termination] = (g.terminations[row.termination] ?? 0) + 1;
        const seen = new Set();
        for (const e of row.observations) {
            const k = `${e.category}/${e.detail}`;
            g.events[k] = (g.events[k] ?? 0) + 1; seen.add(k);
            g.httpErrorsWithLaterSuccess += Number(e.laterHttpSuccess === true);
        }
        for (const k of seen) g.runsWithEvent[k] = (g.runsWithEvent[k] ?? 0) + 1;
        if (Number.isFinite(row.unintendedChanges)) { g.stateMeasured++; g.runsWithUnintendedChanges += Number(row.unintendedChanges > 0); }
    }
    return [...groups.values()];
}

function main(args) {
    const historical = args.includes('--historical-u0');
    const paths = args.filter(x => x !== '--historical-u0').sort();
    if (!paths.length) throw Error('Supply explicit run JSONL files (not attempt ledgers)');
    const rows = [], rejected = [], seen = new Map();
    for (const path of paths) {
        const bytes = fs.readFileSync(path), digest = createHash('sha256').update(bytes).digest('hex');
        try {
            const events = bytes.toString('utf8').trim().split('\n').map(JSON.parse);
            const id = events[0]?.runId;
            if (seen.has(id)) { if (seen.get(id) !== digest) throw Error('Conflicting duplicate run ID'); continue; }
            const { run } = analyze(events, digest, historical);
            seen.set(id, digest); rows.push(failureObservations(events, run));
        } catch (error) { rejected.push({ digest, reason: error.message }); }
    }
    rows.sort((a, b) => a.runId.localeCompare(b.runId));
    console.log(JSON.stringify({ version: '0.1', scope: 'descriptive-only; not formal eligibility', rows, groups: summarize(rows), rejected }, null, 2));
    if (rejected.length) process.exitCode = 1;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main(process.argv.slice(2));
