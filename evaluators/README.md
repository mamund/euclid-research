# Independent evaluators

Domain-specific reference checks and outcome verification. Evaluate actual responses or resulting state as appropriate. Do not expose reference answers or evaluation internals to the agent. Define success and failure criteria before trials.

Status: planning only.

`tasks-siren.js` provides provisional development checks. EXP-001/002 require human semantic review; EXP-003 checks collection retrieval and reported IDs; EXP-004 checks matching ID and observation; EXP-005 checks exact new record and preservation of prior records. Controller integration and formal criteria approval remain pending.

## Reference Tasks evaluator

`tasks.js` consumes the selected goal from `research/goals/goals.json` v0.4,
initial and final snapshots, and recorded HTTP observations and termination.
It derives expected net state independently of the store and renderer. For
retrieval, it checks complete expected records in successful observations and
checks the returned claim separately. Unstructured success claims require
human review; a missing claim does not satisfy a return goal. Mutation claims
are retained without semantic grading; the complete final state determines
success. See `controller/README.md` for the provisional policy.
