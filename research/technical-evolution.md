# Technical evolution through EUCLID-012

2026-12-11 | Reconstructed from incremental release archives 001–012, overlaid in order. This describes the delivered files, not an independently verified checkout of the user's repository.

| Release | Change and rationale |
|---|---|
| 001 | Charter, plan and protocol: independent research, controlled conditions, reproducibility and teachability. |
| 002 | Manifest/action/config schemas, baseline prompt, adapter and evidence contracts: separate conditioning, orchestration and evaluation. |
| 003 | Node runner, action validation, HTTP transport, recorder and Ollama adapter: minimal executable vertical slice. |
| 004 | Tasks Siren API, fixture, independent evaluators and EXP-001–005: disposable read/create environment. |
| 005 | Controller: fixture fingerprint, fresh server, provenance, independent evaluation and JSONL evidence. |
| 006 | History key previousAction replaces action to reduce ambiguity between history and next action. |
| 007 | Explicit final output instruction appended to each invocation to reinforce JSON output boundary. |
| 008 | Configurable raw/native templating and output instruction; progress reporting; development run notes and OLMo pilot preparation. |
| 009 | Context budget accounting, conservative and development-estimate policies, separate context-limit termination and provider counts. |
| 010 | Development closeout and run documentation; no runtime changes. |
| 011 | S0–S3 representation factory, controller treatment selection, schema and tests; no harness changes. |
| 012 | Source formatting across JavaScript files for readability; no intended behavioral changes. |

## Current boundaries

Controller loads the manifest, hashes prompt and starting context, verifies fixture bytes and state, creates a fresh in-process Tasks server, records model provenance, runs the harness, evaluates and closes the server. The nested harness configuration is passed to the runner. Treatment level remains outside model conditioning. The controller supports development condition C only at this checkpoint.

The runner constructs exact baseline prompt plus compact JSON goal/entryUri/inputs; appends chronological previousAction/observation records and one configurable final output instruction. It sends full history each invocation, validates one JSON action, resolves relative URIs, restricts requests to authorized origin, preserves response body text and stops on limits/errors/agent stop. No automatic repair, retry or semantic interpretation. See harness/contracts.md.

Ollama adapter uses nonstreaming /api/generate; raw false uses native template. Provenance records installed digest, version, template/system, options and quantization. Context policy defaults to one estimated token per UTF-8 byte; development-estimate uses ceil(bytes/2). Output reservation defaults to 256 and native template allowance is 128. Neither verifies actual tokenization/truncation. See models/adapter-contract.md and research/context-management.md.

## Semantic enrichment implementation

`apis/tasks-siren/representation.js` exports createRepresentations(level), validateSemanticLevel and semanticLevels. A metadata helper adds titles, descriptions and safety wording; the server binds the selected factory at creation. Root, collection and item routes and store behavior remain unchanged. S0 removes added representation metadata while preserving task properties, classes, relations and action structures. S1 adds titles, S2 descriptions, S3 safe/unsafe words in affordance descriptions. Legacy remains the default when omitted and is distinct from S0.

`controller/experiment.js` validates manifest.environment.semanticLevel, passes it to createTasksServer, records effective manifest and checks returned level against selection alongside fixture verification. It does not independently fingerprint actual representation content. Standalone server reads SEMANTIC_LEVEL; controller creates server directly and does not use that variable for treatment selection. See research/semantic-representation-reference.md for generated examples.

`test/semantic-levels.test.js` and `test/controller.test.js` cover treatment behavior and orchestration. Implementation tests do not establish model performance. `evidence/event-format.md` documents events; `evaluators/tasks-siren.js` separates outcome checks from agent claims. EXP-004 accepts correct matching ID, successful collection/item observation and unchanged state; it does not require entry adherence or grounded navigation.

## Sources and outstanding work

Existing component references: apis/tasks-siren/README.md, harness/contracts.md, models/adapter-contract.md, controller/README.md, evidence/event-format.md, research/semantic-enrichment.md, research/context-management.md and research/development-runs.md. The current checkpoint adds no code or changes to these files. Provider isolation, exact context verification and independent treatment verification remain pending.
