/** Offline classification of reproducible pre-dispatch URL rejection. No repair or retry. */
export function invalidModelUri(events) {
    const end = events.find(e => e.type === 'run.terminated');
    const error = events.find(e => e.type === 'run.error');
    const action = events.findLast(e => e.type === 'action.parsed');
    const completed = events.at(-1);
    if (end?.data.reason !== 'transport-error' || error?.data.phase !== 'transport' || error.data.message !== 'Invalid URL' || action?.data.action !== 'request' || action.sequence + 1 !== error.sequence || error.sequence + 1 !== end.sequence || completed?.type !== 'run.completed' || !events.some(e => e.type === 'evaluation.completed')) return false;
    const base = events.findLast(e => e.type === 'http.response')?.data.uri ?? events[0]?.data.manifest?.harness?.entryUri;
    if (!base) return false;
    try { new URL(base); } catch { return false; }
    try { new URL(action.data.uri, base); return false; } catch { return true; }
}
