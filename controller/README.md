# Experimental controller (development)

From the repository root, run `npm test`, then ensure Ollama is running and `ollama list` includes `qwen2.5:3b`. Stop any standalone Tasks Siren server on port 8080. Run:

```sh
npm run experiment -- experiments/EXP-001.json
```

Inspect the printed summary and JSON Lines path before proceeding individually through EXP-002 to EXP-005. EXP-001 and EXP-002 require human semantic review; a review-required verdict is not success. EXP-005 verifies actual state independently of the agent claim. An agent failure is still evidence; an incomplete controller run exits nonzero.

The controller accepts development manifests for the baseline Tasks Siren condition C only. It creates a fresh in-process server on the configured loopback port, verifies the fixture file against a pinned SHA-256 digest and compares SHA-256 hashes of JSON.stringify of the parsed fixture and initial snapshot. It records provenance, executes the generic runner, evaluates, and closes the server. Changing fixtures requires an explicit revision of the pinned digest. Run sequentially, with no other clients accessing the service. The model service remains external; fresh context is supplied for each invocation. No live inference was tested during delivery.

Evidence is stored in ignored `evidence/local/development/`. Preserve failed runs too. Share the JSONL file for review; do not commit raw logs by default. The model adapter retains raw prompting and the conservative context guard; these may need investigation after live runs. Formal trial eligibility, full hardware/software provenance and isolation from other local clients remain pending.

Optional progress: `npm run experiment -- experiments/EXP-001.json --progress`. Events and elapsed time go to stderr; JSON summary stays on stdout. Progress does not modify model context.

## Reference Tasks development runs (manifest v0.2)

From the repository root, with hosted inference credentials configured:

```bash
npm run experiment -- experiments/reference/G01.json --progress
```

There is one manifest for each G01–G12. The controller starts and closes a fresh
loopback service for each run; leave port 8080 free. Run sequentially. The
manifests use `glm-5.3`, requested context 65536 and output 1024, with 30 steps,
30 requests and 300000 ms timeout. These are provisional development settings.
The goal text and inputs must match the versioned goal suite exactly.

The controller checks pinned SHA-256 digests of the fixture, goal suite and
representation registry and normative examples, verifies the initial state including the allocator,
and records versions, digests, treatment, observations and final state in JSONL.
All sixteen treatments are enabled for reference manifests. Use `--treatment S0A0` (or any valid S/A identifier) to override the manifest treatment and derive the corresponding development run identifier. The effective manifest is recorded in evidence. Historical
pilot manifests retain their existing behavior. No treatment or expected
outcome is added to the model context. All runs remain development-only.

Retrieval goals require observed expected records and unchanged final state.
Completion claims are secondary evidence and never gate primary success.
For C2, an exact matching response set is recorded separately from acquisition
through a broader collection. Neither proves internal comprehension. Mutation
goals require the expected net state, including allocator and unaffected records.
See `evaluators/README.md` for the evaluation policy.

Run `npm test` for regression and scripted controller tests. Scripted models
exercise all twelve goals twice, without contacting an inference provider.
They verify integration, not autonomous discovery. The separate curl reference
consumer remains the affordance sufficiency check.

## Collect evidence for review

Add `--collect DIR` to copy finalized JSONL evidence into a working directory:

```bash
npm run experiment -- experiments/reference/G01.json --progress --collect ./review/s3a3
```

The directory is created automatically. Filenames contain goal (or pilot ID),
treatment (or pilot condition), model and full run UUID. Unsafe filename
characters are replaced with underscores. Existing files are never overwritten.
The canonical evidence remains unchanged; the CLI summary adds `collectedPath`.
Failed and incomplete runs with finalized evidence are collected too. Errors
before evidence creation cannot be collected. A copy failure reports
`collectionError` and exits nonzero without changing the evaluation or canonical
record. Collection is optional and occurs after the evidence recorder closes.
The default `review/` directory is ignored by Git; other destinations may need
local ignore rules. Review evidence for sensitive content before sharing.

Reference experiments accept `--uri-mode U0` or `--uri-mode U1`. U1 records the private mapping and seed in evidence, outside model context. See `research/uri-predictability.md`.
