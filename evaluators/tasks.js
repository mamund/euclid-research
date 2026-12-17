/**
 * EUCLID Research
 * File: evaluators/tasks.js
 * Purpose: Independently evaluate reference Tasks goals.
 * Responsibilities: Compare observed records, reported results and complete state.
 * Boundaries: No API calls, renderer dependencies or model conditioning.
 * Runtime: Node.js 22+ (ES modules).
 */
import { isDeepStrictEqual as equal } from 'node:util';

// Apply the specification's net changes to a copy of the initial state.
export function expectedSnapshot(before, changes) {
    const expected = structuredClone(before);
    for (const change of changes) {
        const index = expected.tasks.findIndex(task => task.id === change.id);
        switch (change.op) {
            case 'update':
                if (index < 0) throw Error('Unknown expected update target');
                Object.assign(expected.tasks[index], change.set);
                break;
            case 'delete':
                if (index < 0) throw Error('Unknown expected delete target');
                expected.tasks.splice(index, 1);
                break;
            case 'create':
                expected.tasks.push(structuredClone(change.task));
                expected.nextId++;
                break;
            default: throw Error(`Unknown expected change: ${change.op}`);
        }
    }
    return expected;
}

function sameRecords(actual, expected) {
    return Array.isArray(actual) && actual.length === expected.length &&
        expected.every(task => actual.some(record => equal(record, task)));
}

export function evaluateGoal(goal, { before, after, events }) {
    const expected = goal.expected;
    const stateMatches = equal(after, expectedSnapshot(before, expected.stateChanges));
    const claim = events.findLast(event => event.type === 'run.terminated')?.data.claim ?? null;
    const retrieval = Object.hasOwn(expected, 'task') || Object.hasOwn(expected, 'tasks');
    if (!retrieval) {
        return { status: stateMatches ? 'success' : 'failure', stateMatches,
            claim, claimAssessment: claim ? 'not-verified' : 'absent' };
    }

    // Accept records gathered across multiple successful observations.
    const records = [];
    const responseGroups = [];
    for (const event of events) {
        if (event.type !== 'http.response' || event.data.status !== 200) continue;
        try {
            const { data } = JSON.parse(event.data.body);
            const group = Array.isArray(data?.tasks) ? data.tasks
                : data?.id ? [data] : [];
            records.push(...group);
            responseGroups.push(group);
        } catch { /* Non-JSON observations provide no record evidence. */ }
    }
    const wanted = expected.tasks ?? [expected.task];
    const observed = wanted.every(task => records.some(record => equal(record, task)));
    let claimAssessment = 'absent';
    if (claim) {
        if (claim.outcome !== 'success') claimAssessment = 'non-success';
        else {
            try {
                const value = typeof claim.result === 'string'
                    ? JSON.parse(claim.result) : claim.result;
                const matches = expected.tasks
                    ? sameRecords(value?.tasks ?? value, wanted)
                    : equal(value?.task ?? value, expected.task);
                claimAssessment = matches ? 'matches' : 'mismatch';
            } catch { claimAssessment = 'review-required'; }
        }
    }
    // Exact response sets provide selection evidence, independently of claims.
    // A superset still establishes acquisition, but not selection.
    const selectionEvidence = goal.complexity !== 'C2' ? 'not-applicable'
        : !observed ? 'not-acquired'
        : responseGroups.some(group => sameRecords(group, wanted))
            ? 'exact-response-set' : 'acquisition-only';
    const status = stateMatches && observed ? 'success' : 'failure';
    return { status, stateMatches, observed, selectionEvidence, claim, claimAssessment };
}
