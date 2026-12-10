# Experiment specifications

The experiment controller reads `manifest.schema.json` manifests, prepares and verifies the environment, and passes only the nested `harness` object to the generic runner. Conditions A–D retain their definitions in research/protocol.md. The runner never receives the treatment, classification, fixture or evaluator. Resolve prompt paths relative to repository root. Inline inputs are JSON objects; hash their serialized bytes before execution. No API-specific transformation.

EXP-001 is a development example, not yet executable. Qwen tag, port and budgets are provisional. EXP-002 through EXP-005 remain planned: identify operations, retrieve collection, select resource, create and verify resource. Formal trials require approved protocol and verified model and fixture.

Model, provider, inference settings, prompt, goal, inputs, environment and budgets are configurable variables. Vary one factor at a time for controlled comparisons.

EUCLID-004 supplies all five development manifests for tasks-siren at 127.0.0.1:8080. Start the service separately to use the development entry point; restart before each run. That entry point does not yet invoke evaluators or verify initial state. Integrated controller follows in EUCLID-005.

## Integrated development execution

Run `npm run experiment -- experiments/EXP-001.json` from the repository root with Ollama running and port 8080 free. See `controller/README.md` for evidence location, evaluation and lifecycle details.
