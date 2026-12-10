# Initial development closeout — 2026-12-10

Status: development baseline, not formal experimental qualification.

The harness, local Tasks Siren API, fixture verification, independent evaluator and JSONL evidence pipeline have been exercised. Development exposed malformed actions, ungrounded URIs, entry-point violations, context limits and missing termination. See development-runs.md for the provisional run register.

## Preserve the baseline

- Retain original JSONL evidence and back it up outside the repository if ignored by Git. Verify all twelve run IDs against local files.
- Review `git status`, run `npm test`, commit reviewed source, manifests and documentation, and push. Record the resulting commit hash alongside the evidence inventory.
- Check the actual manifest and recorded provider metadata rather than trusting filenames. Preserve historical manifests where available; do not overwrite original evidence.

## Next phase: GPU qualification

Keep the local controller, API and evidence store. Pilot a rented GPU with approximately 24 GB VRAM as a starting point, subject to actual memory requirements. Run Ollama remotely and access it through an authenticated SSH tunnel, keeping its HTTP port private. Example tunnel (replace host and account):

```sh
ssh -N -L 11435:127.0.0.1:11434 user@gpu-host
```

Use `http://127.0.0.1:11435` as the model endpoint in a separate development manifest. Verify remote Ollama version, model digest, quantization, template, options and GPU offload. Record GPU type, driver/runtime, context settings, prompt and generation throughput, elapsed time and rental cost. Use the same checkpoint and conditioning for CPU/GPU comparisons where possible; document any unavoidable differences. Run a smoke test and then EXP-001 and EXP-005. Repeat under fixed settings before estimating throughput or comparing behavior. No provider has been selected and no GPU run has been performed.

## Formal study gates

Verify open-source checkpoint and training-artifact provenance, exact effective conditioning, tokenizer-aware context accounting and absence of silent truncation. Freeze experiment manifests, fixture and evaluator versions, model digests and run isolation policy. Establish independent review criteria for informational goals and explicit success criteria for operational goals. Predefine repetitions, failure categories and URI-grounding measures. Keep development runs separate from formal evidence. No prompt or runtime changes are proposed in this closeout.
