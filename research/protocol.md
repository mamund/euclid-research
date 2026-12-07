# Experimental protocol

Status: draft, not approved for confirmatory trials.

## Conditions

| ID | Hypermedia | Prior API documentation |
|---|---|---|
| A | Absent | Absent |
| C | Present | Absent |
| B | Absent | Present |
| D | Present | Present |

Start with A and C. Hold underlying behavior, initial state, goal, model, generic conditioning, limits and evaluator constant. Document representation differences. Permit bounded guessing in both conditions. Later assess opaque versus conventional URIs.

## Run procedure

1. Load versioned manifest and verify model, tokenizer and configuration.
2. Restore fixture and verify baseline fingerprint; abort or invalidate on mismatch.
3. Initialize fresh model context, HTTP session and run-scoped state.
4. Supply goal, entry point, generic action protocol and limits; add documentation only for designated conditions.
5. Execute bounded model-directed HTTP requests within the authorized test environment; record decisions, requests and observations.
6. Terminate on declared completion, limit or failure. Independently evaluate outcome without exposing evaluator internals to the agent.
7. Archive evidence, record termination and destroy run context.

## Measures

Primary: independently verified goal completion. Secondary: requests per goal, invalid requests, unsupported guesses, interventions, recovery, token usage, elapsed time and resource consumption. Record provenance and distinguish harness, transport, model and domain failures.

## Before data collection

Specify fixture, treatment differences, model eligibility, exact conditioning, action schema, limits, seeds, baseline fingerprint algorithm, evaluation criteria, trial counts, exclusions, trial order and analysis. Use disposable synthetic fixtures. Record software and hardware versions. Keep pilot results separate from confirmatory results. Fresh context does not eliminate pretraining knowledge or guarantee deterministic inference.
