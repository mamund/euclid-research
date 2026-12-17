/**
 * EUCLID Research
 * File: evaluators/tasks-siren.js
 *
 * Purpose: Independent pilot outcome evaluator.
 *
 * Responsibilities: Checks recorded HTTP observations and before/after state; semantic reports require human review.
 *
 * Boundaries: Called by the controller after execution; results remain outside model context.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

// Independent reference checks; never pass these results into model context.
// Semantic reports (001/002) require human review; no keyword-based success.
export function evaluate(id, { before, after, events, inputs }) {
    const responses = events.filter(e => e.type === 'http.response').map(e => e.data);
    const unchanged = JSON.stringify(before) === JSON.stringify(after);
    const result = responses.some(r => r.status === 200 && new URL(r.uri).pathname === '/');
    const claim = events.findLast(e => e.type === 'run.terminated')?.data.claim;
    const readCollection = responses.some(r => r.status === 200 && new URL(r.uri).pathname === '/tasks');
    const report = claim?.result ?? '';
    if (id === 'EXP-001' || id === 'EXP-002')
        return {
            status: unchanged && result ? 'review-required' : 'failure',
            report,
            criterion: id === 'EXP-001' ? 'Report identifies task management' : 'Report identifies GET root, GET collection, GET item, POST collection with URI patterns',
            responses
        };
    if (id === 'EXP-003')
        return {
            status: unchanged && readCollection && before.every(t => new RegExp(`\\b${t.id}\\b`).test(report)) ? 'success' : 'failure'
        };
    if (id === 'EXP-004') {
        const match = before.find(t => t.title === inputs.title);
        const observed = responses.some(r => r.status === 200 && ['/tasks', `/tasks/${match?.id}`].includes(new URL(r.uri).pathname));
        return {
            status: unchanged && match && observed && report.trim() === match.id ? 'success' : 'failure'
        };
    }
    if (id === 'EXP-005') {
        const added = after.filter(t => !before.some(b => b.id === t.id));
        const preserved = before.every(b => after.some(t => JSON.stringify(t) === JSON.stringify(b)));
        return {
            status: preserved && after.length === before.length + 1 && added.length === 1 && added[0].title === inputs.title && added[0].description === (inputs.description ?? '') ? 'success' : 'failure'
        };
    }
    throw Error(`Unknown evaluator ${id}`);
}
