/**
 * EUCLID Research
 * File: harness/runner.js
 *
 * Purpose: Generic model-driven execution loop.
 *
 * Responsibilities: Builds initial context, submits model requests, validates actions and appends HTTP observations.
 *
 * Boundaries: Enforces run limits and records termination; domain evaluation remains external.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

import { parseAction, validateConfig } from './actions.js';
import { resolveRequest, request } from './transport.js';
// The starting context contains only the prompt and declared task inputs.
export function startingContext(config, prompt) {
    return prompt + '\n' + JSON.stringify({
        goal: config.goal,
        entryUri: config.entryUri,
        inputs: config.inputs
    });
}

export async function run(config, { prompt, model, record }) {
    validateConfig(config);
    const signal = AbortSignal.timeout(config.limits.timeoutMs);
    let context = startingContext(config, prompt), base = config.entryUri, steps = 0, requests = 0, phase = 'model', reason = 'step-limit', claim = null;
    // Each iteration requests exactly one action from the model.
    try {
        while (steps < config.limits.maxSteps) {
            signal.throwIfAborted();
            phase = 'model';
            steps++;
            const instruction = config.outputInstruction ?? 'Return only your next JSON action.';
            const modelInput = context + (instruction ? '\n\n' + instruction : '');
            await record('model.request', {
                input: modelInput,
                configuration: config.model,
                inputBytes: Buffer.byteLength(modelInput, 'utf8')
            });
            if (model.contextBudget)
                await record('model.context', model.contextBudget(modelInput));
            const result = await model.generate(modelInput, signal);
            await record('model.response', result);
            signal.throwIfAborted();
            phase = 'action';
            const action = parseAction(result.output);
            await record('action.parsed', action);
            if (action.action === 'stop') {
                claim = action;
                reason = 'agent-stop';
                break;
            }
            if (requests >= config.limits.maxRequests) {
                reason = 'request-limit';
                break;
            }
            // Resolve and execute the action within the transport boundary.
            phase = 'transport';
            const resolved = resolveRequest(action, base, config.entryUri);
            requests++;
            await record('http.request', resolved);
            let observation;
            try {
                observation = await request(resolved, signal);
            }
            catch (e) {
                await record('http.error', { type: 'http.error', uri: resolved.uri, message: e.message });
                throw e;
            }
            await record('http.response', observation);
            // Retain the observed URI for relative links and append the raw observation.
            base = observation.uri;
            context += '\n' + JSON.stringify({ previousAction: action, observation });
        }
    }
    // Classify termination by the phase in which the failure occurred.
    catch (e) {
        reason = signal.aborted ? 'timeout' : phase === 'model' && e.code === 'CONTEXT_LIMIT' ? 'context-limit' : phase === 'action' ? 'malformed-action' : `${phase}-error`;
        await record('run.error', {
            phase,
            message: e.message,
            ...(e.budget ? { context: e.budget } : {})
        });
    }
    const summary = { reason, claim, steps, requests };
    await record('run.terminated', summary);
    return summary;
}
