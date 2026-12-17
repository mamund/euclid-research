/**
 * EUCLID Research
 * File: models/ollama.js
 *
 * Purpose: Ollama local and cloud inference adapter.
 *
 * Responsibilities: Accounts for context budgets, retrieves provenance and submits generation requests.
 *
 * Boundaries: Cloud credentials remain in the adapter; provider metadata is not independent artifact verification.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

// Byte-based estimates are not tokenizer measurements.
export function contextBudget(context, config) {
    const { num_ctx: capacity, num_predict: reservedOutputTokens = 256 } = config.options;
    if (!Number.isSafeInteger(capacity) || capacity < 1)
        throw Error('Explicit num_ctx required');
    if (!Number.isSafeInteger(reservedOutputTokens) || reservedOutputTokens < 1)
        throw Error('Positive num_predict required');
    const policy = config.contextPolicy ?? 'conservative';
    if (!['conservative', 'development-estimate'].includes(policy))
        throw Error('Invalid context policy');
    const inputBytes = Buffer.byteLength(context, 'utf8');
    const estimatedInputTokens = policy === 'conservative' ? inputBytes : Math.ceil(inputBytes / 2);
    const templateAllowance = config.raw ? 0 : 128;
    return {
        policy,
        inputBytes,
        estimatedInputTokens,
        reservedOutputTokens,
        templateAllowance,
        capacity,
        withinBudget: estimatedInputTokens + reservedOutputTokens + templateAllowance <= capacity,
        verified: false
    };
}

function contextError(budget) {
    return Object.assign(Error('Context budget exceeded'), { code: 'CONTEXT_LIMIT', budget });
}

export function createModel(config) {
    if (config.provider !== 'ollama')
        throw Error('Unsupported provider');
    const base = config.endpoint.replace(/\/$/, '');
    const raw = config.raw ?? false;
    const remote = new URL(base).origin === 'https://ollama.com';
    const apiKey = remote ? process.env.OLLAMA_API_KEY : undefined;
    if (remote && !apiKey)
        throw Error('OLLAMA_API_KEY required for Ollama Cloud');
    // Keep provider authentication and HTTP details inside the adapter.
    async function call(path, body, signal) {
        const r = await fetch(base + path, {
            ...(body === undefined ? {} : {
                method: 'POST',
                body: JSON.stringify(body)
            }),
            headers: {
                ...(body === undefined ? {} : { 'content-type': 'application/json' }),
                ...(remote ? { Authorization: `Bearer ${apiKey}` } : {})
            },
            signal,
            redirect: 'error'
        });
        if (!r.ok)
            throw Error(`Ollama ${path}: HTTP ${r.status}`);
        return r.json();
    }
    return {
        async provenance(signal) {
            if (remote) {
                // Cloud metadata is not equivalent to a verified installed artifact.
                const tags = await call('/api/tags', undefined, signal);
                const name = config.name.includes(':') ? config.name : config.name + ':latest';
                const tag = tags.models?.find(m => m.name === name || m.model === name);
                return {
                    provider: 'ollama', endpoint: base, name: config.name,
                    execution: 'cloud', provenanceVerified: false,
                    digest: tag?.digest || undefined,
                    modelDetails: tag?.details,
                    raw, options: config.options,
                    limitation: 'Cloud artifact, effective template and runtime version not independently verified'
                };
            }
            const version = await call('/api/version', undefined, signal);
            const tags = await call('/api/tags', undefined, signal);
            const name = config.name.includes(':') ? config.name : config.name + ':latest';
            const tag = tags.models.find(m => m.name === name || m.model === name);
            if (!tag?.digest)
                throw Error('Installed model digest unavailable');
            const show = await call('/api/show', { model: config.name }, signal);
            return {
                provider: 'ollama',
                endpoint: base,
                name: config.name,
                digest: tag.digest,
                version: version.version,
                quantization: show.details?.quantization_level,
                template: raw ? null : show.template,
                raw,
                system: raw ? null : show.system,
                parameters: show.parameters,
                options: config.options,
                modelDetails: show.details,
                modelInfo: show.model_info
            };
        },
        contextBudget(context) {
            return contextBudget(context, config);
        },
        // Check the local budget before sending a generation request.
        async generate(context, signal) {
            const budget = contextBudget(context, config);
            if (!budget.withinBudget)
                throw contextError(budget);
            const r = await call('/api/generate', {
                model: config.name,
                prompt: context,
                raw,
                stream: false,
                options: config.options
            }, signal);
            if (typeof r.response !== 'string' || r.done !== true)
                throw Error('Incomplete model response');
            return {
                output: r.response,
                context: {
                    ...budget,
                    reportedInputTokens: r.prompt_eval_count,
                    reportedOutputTokens: r.eval_count
                },
                metrics: {
                    inputTokens: r.prompt_eval_count,
                    outputTokens: r.eval_count,
                    durationMs: r.total_duration === undefined ? undefined : r.total_duration / 1e6
                },
                providerMetrics: Object.fromEntries(Object.entries(r).filter(([k]) => k !== 'response' && k !== 'context'))
            };
        }
    };
}
