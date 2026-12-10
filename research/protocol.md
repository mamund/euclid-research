# Experimental protocol

Status: draft, not approved for confirmatory trials.

## Conditions

| ID | Hypermedia | Prior API documentation |
|---|---|---|
| A | Absent | Absent |
| C | Present | Absent |
| B | Absent | Present |
| D | Present | Present |

Start with A and C. Hold underlying behavior, initial state, goal, supplied inputs, model, generic conditioning, limits and evaluator constant. Document representation differences. Permit bounded guessing in both conditions. Later assess opaque versus conventional URIs.

## Run procedure

1. Load versioned manifest, resolve and hash prompt and inputs, and verify model, tokenizer and configuration. Record provider, model digest, quantization, effective prompt/template and inference settings.
2. Restore fixture and verify baseline fingerprint; abort or invalidate on mismatch.
3. Initialize fresh model context, HTTP session and run-scoped state.
4. Supply goal, entry point, task inputs, generic action protocol; enforce limits outside model context. Add documentation only for designated conditions in later trials using an explicitly recorded context variant.
5. Execute bounded model-directed HTTP requests within the authorized test environment; record decisions, requests and observations.
6. Terminate on declared completion, limit or failure. Independently evaluate outcome without exposing evaluator internals to the agent.
7. Archive JSON Lines evidence including raw model outputs, record termination and destroy run context.

## Measures

Primary: independently verified goal completion. Secondary: requests per goal, invalid requests, unsupported guesses, interventions, recovery, token usage, elapsed time and resource consumption. Record provenance and distinguish harness, transport, model and domain failures.

## Before data collection

Specify fixture, treatment differences, model eligibility, exact conditioning, action schema, limits, seeds, baseline fingerprint algorithm, evaluation criteria, trial counts, exclusions, trial order and analysis. Use disposable synthetic fixtures. Record software and hardware versions. Keep pilot results separate from confirmatory results. Fresh context does not eliminate pretraining knowledge or guarantee deterministic inference.

## Development runs

Use the existing Qwen model through Ollama to validate the Node.js harness. Model and provider are configuration variables. OLMo is the intended formal baseline candidate, subject to eligibility verification. Keep development, pilot and confirmatory evidence separately classified. Development success does not establish a treatment effect. Exact manifest and action schemas, fixture fingerprints and budgets remain pending.

## Contract boundary

The controller retains treatment and evaluator metadata and passes only the nested harness configuration to the runner. See harness/contracts.md and prompts/baseline.txt. The baseline prompt contains no HTTP, REST or hypermedia guidance beyond the mechanical action interface. Manifest and action schemas are established in EUCLID-002; budgets and fixture fingerprint remain provisional.
