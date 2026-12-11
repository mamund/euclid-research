# Semantic enrichment

Hypothesis: well-afforded representations improve goal-directed performance of vanilla agents. This is untested. Goal ambiguity is a separate variable; earlier documentation-seeking behavior may be reasonable given EXP-001's vague goal.

| Level | Treatment |
|---|---|
| S0 | Structural metadata |
| S1 | S0 plus titles |
| S2 | S1 plus descriptions |
| S3 | S2 plus explicit safe/unsafe wording |

Use the same goal, inputs, fixture, model, prompt, harness, limits, evaluator and representation format across treatments. Compare completion, grounded navigation, inappropriate requests, termination and inference costs. Descriptions must be goal-independent. The S2/S3 comparison isolates explicit safety wording; other text is identical. S0/S1/S2 vary metadata across resources, links, actions and input fields together; they do not isolate individual element types. Task property values are unchanged. Property-level metadata and error descriptions are deferred. The legacy default preserves existing runs and is not equivalent to S0. No model results are claimed by the implementation tests.

Set `environment.semanticLevel` explicitly for new comparisons. The controller records the effective value in run.started and environment.verified; verification checks the selected server configuration and existing fixture checks, not an independent representation fingerprint. Treatment metadata stays outside the model context. The model observes only the resulting representations. Use EXP-003 or EXP-004 for initial read-only comparisons. Formal provenance and context verification remain outstanding.
