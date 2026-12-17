# Independent evaluators

Domain-specific reference checks and outcome verification. Evaluate actual responses or resulting state as appropriate. Do not expose reference answers or evaluation internals to the agent. Define success and failure criteria before trials.

Status: planning only.

`tasks-siren.js` provides provisional development checks. EXP-001/002 require human semantic review; EXP-003 checks collection retrieval and reported IDs; EXP-004 checks matching ID and observation; EXP-005 checks exact new record and preservation of prior records. Controller integration and formal criteria approval remain pending.

## Reference Tasks evaluator

`tasks.js` consumes the selected goal from `research/goals/goals.json` v0.4,
initial and final snapshots, and recorded HTTP observations and termination.
It derives expected net state independently of the store and renderer.

Retrieval success requires all expected complete records in successful HTTP
observations and an unchanged final snapshot. Mutation success requires the
expected complete final snapshot, including the allocator. Completion claims
are secondary evidence; absent, textual, incorrect or negative claims do not
change primary goal achievement. Structured claims can be compared directly;
unstructured claims remain review-required for claim assessment only.

For C2 goals, `selectionEvidence` distinguishes `exact-response-set` (one
response contains exactly the expected records), `acquisition-only` (all
expected records were observed but no exact response set), and `not-acquired`.
Other retrieval goals use `not-applicable`. This conservative indicator does
not establish comprehension or rule out valid client-side filtering. It does
not affect primary success. Historical pilot evaluators remain unchanged.
