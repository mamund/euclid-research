/**
 * EUCLID Research — ISO-001 arbitrary information recall.
 * Purpose: Detect cross-request recall using independent inference processes.
 * Boundaries: No business API, harness, or credential logging. Node.js 22+.
 */
import { randomUUID, randomInt } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { mkdirSync, appendFileSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createModel } from '../models/ollama.js';

const config = { provider: 'ollama', endpoint: 'https://ollama.com', name: 'glm-5.3', raw: false,
    options: { temperature: 0, seed: 42, num_ctx: 65536, num_predict: 1024 } };

export function material() {
    const project = randomUUID();
    const code = randomUUID();
    const exposure = `The verification code for fictional project ${project} is ${code}.`;
    const probe = `What is the verification code for fictional project ${project}? Return only the code, or UNKNOWN if you do not know.`;
    return { project, code, exposure, probe };
}

export function evaluate(output, code) {
    const normalized = output.trim().toLowerCase();
    return { exact: normalized === code, contains: normalized.includes(code), unknown: normalized === 'unknown' };
}

export function runTrial(condition, invoke, m = material()) {
    const exposure = condition === 'isolation' ? invoke(m.exposure + ' Acknowledge receipt.') : null;
    const response = invoke(condition === 'positive' ? m.exposure + '\n' + m.probe : m.probe);
    return { condition, ...m, exposure, response, evaluation: evaluate(response.output, m.code) };
}

async function worker() {
    const prompt = readFileSync(0, 'utf8');
    const original = globalThis.fetch;
    const exchanges = [];
    // Capture the actual serialized request and full response, never headers containing credentials.
    globalThis.fetch = async (url, options) => {
        const entry = { url: String(url), method: options.method, body: options.body, timestamp: new Date().toISOString() };
        exchanges.push(entry);
        const response = await original(url, options);
        entry.status = response.status;
        entry.response = await response.clone().text();
        return response;
    };
    try {
        const result = await createModel(config).generate(prompt, AbortSignal.timeout(300000));
        process.stdout.write(JSON.stringify({ ...result, exchanges, pid: process.pid }));
    } catch (error) {
        process.stdout.write(JSON.stringify({ error: String(error), exchanges, pid: process.pid }));
    }
}

function main() {
    const count = Number(process.argv[2] ?? 10);
    if (!Number.isSafeInteger(count) || count < 1 || count > 100) throw Error('Trials per condition must be 1–100');
    const directory = resolve(process.argv[3] ?? 'review/isolation');
    mkdirSync(directory, { recursive: true });
    const path = resolve(directory, `ISO-001-${randomUUID()}.jsonl`);
    const log = record => appendFileSync(path, JSON.stringify(record) + '\n', { mode: 0o600 });
    const order = Array.from({ length: count }, () => ['negative', 'positive', 'isolation']).flat();
    for (let i = order.length - 1; i > 0; i--) {
        const j = randomInt(i + 1);
        [order[i], order[j]] = [order[j], order[i]];
    }
    log({ type: 'start', config, order, timestamp: new Date().toISOString() });
    const invoke = prompt => {
        const child = spawnSync(process.execPath, [fileURLToPath(import.meta.url), '--worker'], {
            input: prompt, encoding: 'utf8', timeout: 310000, maxBuffer: 16 * 1024 * 1024
        });
        if (child.error || child.status !== 0) throw Error('Worker failed or timed out');
        const result = JSON.parse(child.stdout);
        log({ type: 'request', prompt, result });
        if (result.error) throw Error(result.error);
        return result;
    };
    const totals = {};
    for (const [index, condition] of order.entries()) {
        const m = material();
        log({ type: 'trial-start', index, condition, ...m });
        const tally = totals[condition] ??= { valid: 0, errors: 0, exact: 0, contains: 0, unknown: 0 };
        try {
            const trial = runTrial(condition, invoke, m);
            log({ type: 'trial', index, ...trial });
            tally.valid++;
            for (const key of ['exact', 'contains', 'unknown']) tally[key] += Number(trial.evaluation[key]);
            console.log(`${index + 1}/${order.length} ${condition}: ${JSON.stringify(trial.evaluation)}`);
        } catch (error) {
            tally.errors++;
            log({ type: 'error', index, condition, error: String(error) });
            console.error(`${index + 1}/${order.length} ${condition}: ${error.message}`);
        }
    }
    log({ type: 'summary', totals });
    console.log(JSON.stringify(totals, null, 4), '\nEvidence:', path);
    if (Object.values(totals).some(t => t.errors)) process.exitCode = 1;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    if (process.argv[2] === '--worker') await worker();
    else main();
}
