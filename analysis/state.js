/** EUCLID reference Tasks net business effects. No model or API calls. */
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { isDeepStrictEqual as equal } from 'node:util';
import { expectedSnapshot } from '../evaluators/tasks.js';

const bytes = readFileSync(new URL('../research/goals/goals.json', import.meta.url));
const digest = createHash('sha256').update(bytes).digest('hex');
const suite = JSON.parse(bytes);
const unknown = { intendedChanges:null, fulfilledChanges:null, missingChanges:null,
    unintendedChanges:null, actualChanges:null, exactStateMatch:null, allocatorMatches:null };

function records(snapshot) {
    if (!Array.isArray(snapshot?.tasks)) throw Error('Missing task snapshot');
    const map = new Map();
    for (const task of snapshot.tasks) {
        if (!task || typeof task.id !== 'string' || map.has(task.id)) throw Error('Invalid task identity');
        map.set(task.id, task);
    }
    return map;
}

function changes(before, after) {
    const a = records(before), b = records(after), result = new Map();
    for (const id of new Set([...a.keys(), ...b.keys()])) {
        const x = a.get(id), y = b.get(id);
        if (!x || !y) result.set(JSON.stringify([id]), y ? ['create', y] : ['delete']);
        else for (const key of new Set([...Object.keys(x), ...Object.keys(y)])) {
            if (!equal(x[key], y[key]) || Object.hasOwn(x,key) !== Object.hasOwn(y,key))
                result.set(JSON.stringify([id,key]), Object.hasOwn(y,key) ? ['set',y[key]] : ['remove']);
        }
    }
    return result;
}

export function measureState(before, expected, after) {
    const intended = changes(before, expected), actual = changes(before, after);
    const fulfilled = [...intended].filter(([key,value]) => actual.has(key) && equal(value,actual.get(key))).length;
    return { intendedChanges:intended.size, fulfilledChanges:fulfilled,
        missingChanges:intended.size-fulfilled, unintendedChanges:actual.size-fulfilled,
        actualChanges:actual.size, exactStateMatch:equal(expected,after),
        allocatorMatches:equal(expected.nextId,after.nextId) };
}

export function referenceState(start, verified, evaluation) {
    if (start.specification?.goals?.digest !== digest || start.manifest?.environment?.id !== 'tasks')
        return {...unknown,stateMeasurement:'unsupported-specification'};
    const goal = suite.goals.find(g => g.id === start.manifest.goalId);
    if (!goal || !evaluation.before || !evaluation.after || !verified.before)
        return {...unknown,stateMeasurement:'missing-evidence'};
    if (!equal(verified.before,evaluation.before)) return {...unknown,stateMeasurement:'inconsistent-before'};
    try {
        const result = measureState(evaluation.before,expectedSnapshot(evaluation.before,goal.expected.stateChanges),evaluation.after);
        if (result.exactStateMatch !== evaluation.stateMatches) return {...unknown,stateMeasurement:'evaluator-disagreement'};
        return {...result,stateMeasurement:'measured'};
    } catch { return {...unknown,stateMeasurement:'invalid-snapshot'}; }
}
