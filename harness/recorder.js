/**
 * EUCLID Research
 * File: harness/recorder.js
 *
 * Purpose: Append-only JSONL evidence recorder.
 *
 * Responsibilities: Creates a new evidence file and writes ordered, timestamped events for a run.
 *
 * Boundaries: The caller owns event selection and recorder lifecycle.
 *
 * Runtime: Node.js 22+ (ES modules).
 */

import { open } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';

export async function createRecorder(path, runId = randomUUID()) {
    const file = await open(path, 'wx');
    let sequence = 0;
    return {
        runId,
        async record(type, data) {
            await file.writeFile(JSON.stringify({
                runId,
                sequence: ++sequence,
                timestamp: new Date().toISOString(),
                type,
                data
            }) + '\n');
        },
        async close() {
            await file.close();
        }
    };
}
