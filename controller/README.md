# Experimental controller (development)

From the repository root, run `npm test`, then ensure Ollama is running and `ollama list` includes `qwen2.5:3b`. Stop any standalone Tasks Siren server on port 8080. Run:

```sh
npm run experiment -- experiments/EXP-001.json
```

Inspect the printed summary and JSON Lines path before proceeding individually through EXP-002 to EXP-005. EXP-001 and EXP-002 require human semantic review; a review-required verdict is not success. EXP-005 verifies actual state independently of the agent claim. An agent failure is still evidence; an incomplete controller run exits nonzero.

The controller accepts development manifests for the baseline Tasks Siren condition C only. It creates a fresh in-process server on the configured loopback port, verifies the fixture file against a pinned SHA-256 digest and compares SHA-256 hashes of JSON.stringify of the parsed fixture and initial snapshot. It records provenance, executes the generic runner, evaluates, and closes the server. Changing fixtures requires an explicit revision of the pinned digest. Run sequentially, with no other clients accessing the service. The model service remains external; fresh context is supplied for each invocation. No live inference was tested during delivery.

Evidence is stored in ignored `evidence/local/development/`. Preserve failed runs too. Share the JSONL file for review; do not commit raw logs by default. The model adapter retains raw prompting and the conservative context guard; these may need investigation after live runs. Formal trial eligibility, full hardware/software provenance and isolation from other local clients remain pending.

Optional progress: `npm run experiment -- experiments/EXP-001.json --progress`. Events and elapsed time go to stderr; JSON summary stays on stdout. Progress does not modify model context.
