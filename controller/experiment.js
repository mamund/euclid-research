/**
 * EUCLID Research
 * File: controller/experiment.js
 *
 * Purpose: Development experiment controller and CLI.
 *
 * Responsibilities: Verifies the pilot fixture, records provenance, runs the harness and independently evaluates the outcome.
 *
 * Boundaries: Owns treatment selection, server lifecycle and evidence; supports pilot and reference manifests.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

import { readFile, mkdir, copyFile } from 'node:fs/promises';
import { constants } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { createHash, randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { pathToFileURL } from 'node:url';
import { run, startingContext } from '../harness/runner.js';
import { validateConfig } from '../harness/actions.js';
import { createRecorder } from '../harness/recorder.js';
import { createModel } from '../models/ollama.js';
import { createTasksServer } from '../apis/tasks-siren/server.js';
import { validateSemanticLevel } from '../apis/tasks-siren/representation.js';
import { evaluate } from '../evaluators/tasks-siren.js';
import { createTasksServer as createReferenceServer } from '../apis/tasks/server.js';
import { validUriMode } from '../apis/tasks/uri-map.js';
import { validTreatment } from '../apis/tasks/representation.js';
import { evaluateGoal } from '../evaluators/tasks.js';
import { isDeepStrictEqual as equal } from 'node:util';
const hash = value => createHash('sha256').update(value).digest('hex');
const fixtureUrl = new URL('../apis/tasks-siren/fixtures/baseline.json', import.meta.url);
const expectedFixture = '7501adce3505d0f4e90fc8b93b7a66027f1852c0dedc208f9ee50b3a43bbe7dd';

export async function experiment(manifest, { modelFactory = createModel, evidenceDir, progress = false, collectDir, formalAuthorized = false } = {}) {
    // Keep preflight evidence separate from historical development evidence.
    evidenceDir ??= `evidence/local/${manifest.classification === 'formal' ? 'formal' : manifest.classification === 'preflight' ? 'preflight' : 'development'}`;
    // Validate the manifest before creating the run evidence.
    const config = manifest.harness;
    validateConfig(config);
    const reference = manifest.environment?.id === 'tasks';
    let goal, fixture, specification, semanticLevel;
    const uriMode = manifest.environment?.uriMode ?? 'U0';
    if (!validUriMode(uriMode) || (!reference && uriMode !== 'U0')) throw Error('Unsupported URI mode');
    if (reference) {
        const env = manifest.environment;
        if (!['development', 'preflight', ...(formalAuthorized ? ['formal'] : [])].includes(manifest.classification) || manifest.version !== '0.2' ||
            env.fixture !== 'reference' || !validTreatment(env.treatment) ||
            env.goalVersion !== '0.4' || env.representationVersion !== '0.3' ||
            manifest.evaluator !== manifest.goalId) throw Error('Unsupported reference manifest');
        const pinned = {
            fixture: ['../research/goals/fixture.json', '6e58b389d25cc89123d1262c9bede04e68cc0cea7caea586ae7e73429ffe9e24'],
            goals: ['../research/goals/goals.json', '6fbe1f2fabb211a65ac69a2380b65983638359897f726141efe17cb63c819661'],
            registry: ['../research/representations/registry.json', 'bb49550df479d09bda2ec5d09073f76c74ce4679fe5eb44aac6abdb67d484b92'],
            examples: ['../research/representations/examples.json', '1fc46ced42da3f79a935ce87bfc7de7f4aa63363c974af3e5ccf979d471a5816']
        };
        const documents = {};
        specification = {};
        for (const [name, [file, digest]] of Object.entries(pinned)) {
            const bytes = await readFile(new URL(file, import.meta.url));
            if (hash(bytes) !== digest) throw Error(`Reference ${name} digest mismatch`);
            documents[name] = JSON.parse(bytes);
            specification[name] = { digest, version: documents[name].version };
        }
        fixture = documents.fixture;
        goal = documents.goals.goals.find(item => item.id === manifest.goalId);
        if (!goal || config.goal !== goal.goal || !equal(config.inputs, goal.inputs))
            throw Error('Reference goal or inputs mismatch');
    } else {
        if (manifest.classification !== 'development' || manifest.environment?.id !== 'tasks-siren' || manifest.environment.fixture !== 'baseline' || manifest.environment.condition !== 'C' || !/^EXP-00[1-5]$/.test(manifest.id) || manifest.evaluator !== manifest.id)
            throw Error('Unsupported development manifest');
        semanticLevel = validateSemanticLevel(manifest.environment.semanticLevel ?? 'legacy');
    }
    const uri = new URL(config.entryUri);
    if (uri.protocol !== 'http:' || uri.hostname !== '127.0.0.1' || !uri.port || uri.pathname !== '/' || uri.search || uri.hash)
        throw Error('Expected explicit IPv4 loopback entry URI');
    await mkdir(evidenceDir, { recursive: true });
    const id = randomUUID(), path = `${evidenceDir}/${id}.jsonl`, recorder = await createRecorder(path, id), events = [];
    const started = performance.now();
    const record = async (type, data) => {
        await recorder.record(type, data);
        events.push({ type, data });
        if (progress) {
            const detail = type === 'http.request' ? ` ${data.method} ${data.uri}` : type === 'http.response' ? ` ${data.status}` : type === 'model.response' ? ` ${data.metrics?.durationMs ?? '?'} ms` : type === 'run.terminated' ? ` ${data.reason}` : '';
            console.error(`[${((performance.now() - started) / 1000).toFixed(1)}s] ${type}${detail}`);
        }
    };
    let server, summary, uriMap, phase = 'initialization';
    try {
        const prompt = await readFile(config.prompt, 'utf8');
        const model = modelFactory(config.model);
        await record('run.started', {
            manifest: {
                ...manifest,
                environment: reference ? manifest.environment : { ...manifest.environment, semanticLevel }
            },
            ...(reference ? { specification } : {}),
            prompt,
            promptDigest: hash(prompt),
            startingContext: startingContext(config, prompt),
            startingContextDigest: hash(startingContext(config, prompt)),
            inputDigest: hash(JSON.stringify(config.inputs)),
            nodeVersion: process.version,
            platform: process.platform,
            arch: process.arch
        });
        // Verify both fixture bytes and the instantiated state before execution.
        let env, before, verified, snapshot;
        if (reference) {
            env = createReferenceServer(fixture, { treatment: manifest.environment.treatment, uriMode });
            uriMap = env.uriMap;
            server = env.server;
            snapshot = env.store.snapshot;
            before = snapshot();
            verified = equal(before, { tasks: fixture.tasks, nextId: fixture.nextId });
            await record('environment.verified', { verified, specification,
                treatment: manifest.environment.treatment, uriMode, uriMapping: uriMap.evidence(), before });
        } else {
            const bytes = await readFile(fixtureUrl), pilotFixture = JSON.parse(bytes);
            env = createTasksServer(pilotFixture, semanticLevel);
            server = env.server;
            snapshot = env.snapshot;
            before = snapshot();
            const expected = hash(JSON.stringify(pilotFixture)), actual = hash(JSON.stringify(before));
            verified = hash(bytes) === expectedFixture && expected === actual && env.semanticLevel === semanticLevel;
            await record('environment.verified', { verified, semanticLevel: env.semanticLevel,
                expectedFixtureDigest: expectedFixture, fixtureDigest: hash(bytes), expected, actual, before });
        }
        if (!verified)
            throw Error('Baseline verification failed');
        phase = 'model-provenance';
        const provenance = await model.provenance(AbortSignal.timeout(config.limits.timeoutMs));
        await record('model.provenance', provenance);
        phase = 'environment-start';
        server.listen(Number(uri.port), uri.hostname);
        await once(server, 'listening');
        phase = 'execution';
        const result = await run(config, { prompt, model, record });
        // Evaluate independently after the harness has terminated.
        phase = 'evaluation';
        const after = snapshot();
        const evaluation = reference ? evaluateGoal(goal, { before, after, events })
            : evaluate(manifest.evaluator, { before, after, events, inputs: config.inputs });
        await record('evaluation.completed', { ...evaluation, before, after });
        summary = {
            ...result,
            evaluation: evaluation.status,
            validity: manifest.classification === 'formal' ? (['model-error', 'transport-error', 'timeout'].includes(result.reason) ? 'incomplete' : 'valid') : manifest.classification === 'preflight' ? 'preflight-only' : 'development-only',
            path
        };
    }
    catch (e) {
        await record('run.error', { phase, message: e.message });
        summary = { validity: 'incomplete', error: e.message, path };
    }
    // Close the isolated server and finalize the evidence file.
    finally {
        if (server?.listening) {
            server.closeAllConnections();
            await new Promise((resolve, reject) => server.close(e => e ? reject(e) : resolve()));
        }
        try {
            if (uriMap) await record('environment.uriMapping', uriMap.evidence());
            await record('run.completed', summary);
        }
        finally {
            await recorder.close();
        }
    }
    // Collection is a post-run export; canonical evidence is already closed.
    if (collectDir !== undefined) {
        try {
            const safe = value => String(value).replace(/[^a-zA-Z0-9._-]/g, '_');
            const name = [manifest.goalId ?? manifest.id,
                manifest.environment.treatment ?? manifest.environment.condition,
                ...(uriMode === 'U1' ? [uriMode] : []), config.model.name, id].map(safe).join('-') + '.jsonl';
            await mkdir(collectDir, { recursive: true });
            const collectedPath = join(collectDir, name);
            await copyFile(path, collectedPath, constants.COPYFILE_EXCL);
            summary = { ...summary, collectedPath };
        } catch (error) {
            summary = { ...summary, collectionError: error.message };
        }
    }
    return summary;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    try {
        const { values, positionals } = parseArgs({
            options: { progress: { type: 'boolean' }, collect: { type: 'string' }, treatment: { type: 'string' }, 'uri-mode': { type: 'string' } },
            allowPositionals: true
        });
        if (positionals.length !== 1 || values.collect === '')
            throw Error('Usage: npm run experiment -- experiments/EXP-001.json [--progress] [--collect DIR] [--treatment S0A0] [--uri-mode U1]');
        const manifest = JSON.parse(await readFile(positionals[0], 'utf8'));
        if (values.treatment !== undefined) {
            if (manifest.environment?.id !== 'tasks' || !validTreatment(values.treatment))
                throw Error('Treatment override requires a reference manifest and valid S/A treatment');
            manifest.environment.treatment = values.treatment;
            manifest.id = `DEV-${values.treatment}-${manifest.goalId}`;
        }
        if (values['uri-mode'] !== undefined) {
            if (manifest.environment?.id !== 'tasks' || !validUriMode(values['uri-mode']))
                throw Error('URI mode requires a reference manifest and U0 or U1');
            manifest.environment.uriMode = values['uri-mode'];
        }
        const result = await experiment(manifest, {
            progress: values.progress, collectDir: values.collect
        });
        console.log(JSON.stringify(result, null, 2));
        if (result.validity === 'incomplete' || result.collectionError)
            process.exitCode = 1;
    }
    catch (e) {
        console.error(e.message);
        process.exitCode = 1;
    }
}
