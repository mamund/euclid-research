export const MAX_RESPONSE_BYTES = 1024 * 1024;
export function resolveRequest(action, base, entryUri) {
    const uri = new URL(action.uri, base);
    if (uri.origin !== new URL(entryUri).origin || !['http:', 'https:'].includes(uri.protocol) || uri.username || uri.password)
        throw Error('Unauthorized origin');
    uri.hash = '';
    if (['GET', 'HEAD'].includes(action.method) && action.body !== null)
        throw Error('GET/HEAD body forbidden');
    const headers = new Headers(action.headers);
    for (const k of [
        'host',
        'content-length',
        'transfer-encoding',
        'connection',
        'upgrade'
    ])
        if (headers.has(k))
            throw Error(`Forbidden header: ${k}`);
    return { ...action, uri: uri.href };
}
export async function request(a, signal) {
    const response = await fetch(a.uri, {
        method: a.method,
        headers: a.headers,
        body: a.body === null ? undefined : Buffer.from(typeof a.body === 'string' ? a.body : JSON.stringify(a.body)),
        redirect: 'manual',
        signal
    });
    const chunks = [];
    let size = 0;
    if (response.body)
        for await (const chunk of response.body) {
            size += chunk.length;
            if (size > MAX_RESPONSE_BYTES)
                throw Error('Response size limit exceeded');
            chunks.push(chunk);
        }
    return {
        type: 'http.response',
        status: response.status,
        uri: a.uri,
        headers: Object.fromEntries(response.headers),
        body: Buffer.concat(chunks).toString('utf8')
    };
}
