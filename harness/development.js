/**
 * EUCLID Research
 * File: harness/development.js
 *
 * Purpose: Standalone development harness CLI.
 *
 * Responsibilities: Loads a development manifest and runs the selected model with evidence recording.
 *
 * Boundaries: Does not verify the experimental environment or independently evaluate outcomes.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

// Development-only entry point; no environment verification or evaluation.
import { readFile, mkdir } from 'node:fs/promises';
import { createHash, randomUUID } from 'node:crypto';
import { run, startingContext } from './runner.js';
import { validateConfig } from './actions.js';
import { createModel } from '../models/ollama.js';
import { createRecorder } from './recorder.js';
const [manifestPath, modelName] = process.argv.slice(2);
if (!manifestPath)
    throw Error('Usage: node harness/development.js manifest.json [model-tag]');
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
if (manifest.classification !== 'development')
    throw Error('Development manifests only');
const config = manifest.harness;
if (modelName)
    config.model.name = modelName;
validateConfig(config);
const prompt = await readFile(config.prompt, 'utf8');
const model = createModel(config.model);
const hash = s => createHash('sha256').update(s).digest('hex');
await mkdir('evidence/development', { recursive: true });
const id = randomUUID(), path = `evidence/development/${id}.jsonl`;
const recorder = await createRecorder(path, id);
const record = recorder.record;
try {
    await record('run.started', {
        manifest,
        prompt,
        promptDigest: hash(prompt),
        startingContext: startingContext(config, prompt),
        startingContextDigest: hash(startingContext(config, prompt)),
        inputDigest: hash(JSON.stringify(config.inputs)),
        provenance: await model.provenance(AbortSignal.timeout(config.limits.timeoutMs))
    });
    const result = await run(config, { prompt, model, record });
    await record('run.completed', { ...result, validity: 'development-only', evaluated: false });
    console.log(JSON.stringify(result, null, 2));
    console.log(path);
}
catch (e) {
    await record('run.error', { phase: 'development', message: e.message });
    await record('run.completed', { validity: 'incomplete' });
    throw e;
}
finally {
    await recorder.close();
}
