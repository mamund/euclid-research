# EUCLID Business Goal Suite v0.4

2026-12-17 | Complexity ordering approved; implementation and formal trial readiness pending.

## Scope

The suite measures meaningful business outcomes using the enriched Tasks API. Atomic goals require one business outcome; compound goals combine selection and mutation or multiple mutations. Either may require several HTTP requests. Discovery is observed, not a separate success criterion. The agent receives only the goal and inputs, with the existing generic prompt and entry URI. Expected outcomes, fixture and treatment labels remain controller-side. Each goal starts from the same fresh fixture; no goal depends on a previous run.

## Reference goals

| Order | ID | Complexity | Kind | Goal |
|---:|---|---|---|---|
| 1 | G01 | C1 | atomic | Return all tasks. |
| 2 | G02 | C1 | atomic | Return the task with the supplied identifier. |
| 3 | G03 | C2 | atomic | Find the task with the supplied title and return it. |
| 4 | G04 | C2 | atomic | Return all completed tasks. |
| 5 | G05 | C3 | atomic | Mark the specified task as completed. |
| 6 | G06 | C3 | atomic | Mark the specified task as incomplete. |
| 7 | G07 | C3 | atomic | Delete the specified task. |
| 8 | G08 | C4 | atomic | Update the description of the specified task. |
| 9 | G09 | C4 | atomic | Change the due date of the specified task. |
| 10 | G10 | C4 | atomic | Create a task using the supplied data. |
| 11 | G11 | C5 | compound | Find the task with the supplied title and change its due date. |
| 12 | G12 | C6 | compound | Mark all incomplete tasks due before the supplied date as completed. |

## Complexity

C1 direct retrieval; C2 selective retrieval; C3 parameterless mutation; C4 parameterized mutation; C5 single-target compound; C6 multi-target compound. This is an ordinal design classification, independent of treatment and chosen execution path, not measured difficulty. Order is for staged development, not a mandated trial sequence. Interleave treatments in formal comparisons.

## Independent evaluation

Version 0.4 flattens each `expected` object: business result properties (`tasks`, `task`, or `ids`, as applicable) appear directly alongside `stateChanges`. There is no `result` or `results` wrapper. Goal identifiers, inputs, expected values and fixture are unchanged.

`stateChanges` is an evaluator-only array describing expected net business-state differences relative to the initial fixture. An empty array requires unchanged state. Update entries identify a record and the properties to set; create and delete entries describe the corresponding expected record changes. These are expected effects, not a prescribed request sequence. The controller supplies the expected outcome to the independent evaluator; neither the model, generic agent harness nor HTTP API receives it. The evaluator applies the deltas to an independent fixture copy and compares the full resulting state, including the identifier allocator. API responses retain their existing representation envelope.

`goals.json` contains exact expected result values and state deltas. `fixture.json` defines initial records and next identifier. For each goal independently apply the expected delta to the fixture and compare the entire final record set and next identifier with the actual state. No unintended changes are permitted. For retrieval, require successful API access and a stop result conveying the expected task records (all five fields, order immaterial for collections). For mutation, require a successful API request producing the intended state change, plus a successful stop claim identifying affected IDs. The business result properties in the registry are evaluator-side canonical values, not a required new agent response schema. Define and test a deterministic claim normalization contract before formal runs; do not use an LLM judge or silently accept ambiguous prose. Record goal achievement, state integrity and termination separately. A correct claim without API use is insufficient. A correct final state with a failed claim is recorded separately, not silently treated as full success. Record intermediate unintended mutations separately even if reversed; final-state equality alone cannot detect them.

Compare identical goals, fixtures, budgets, model, prompt, harness and evaluator across treatments. Freeze suite and fixture hashes before formal runs. Preserve EXP-001–005 and their original fixtures and evaluators. No wall-clock-relative goals; supplied dates are fixed. Start with selected atomic goals before expanding to the full suite. Repeated trials and interleaving are specified separately in the experimental protocol.

## Outstanding work

The business baseline is implemented and tested. Implement and independently verify S3A3 and the evaluator. Resolve claim normalization, run budgets, formal validity before freezing the experiment definitions. Representation v0.2 supplies enriched reference examples; independent implementation verification remains pending.

## Identifier migration

Version 0.3 renumbers goals in approved complexity order. Inputs and expected outcomes are unchanged. Historical references retain their original version and identifiers.

| v0.2 | v0.3 |
|---|---|
| G02 | G01 |
| G01 | G02 |
| G11 | G03 |
| G08 | G04 |
| G04 | G05 |
| G05 | G06 |
| G07 | G07 |
| G12 | G08 |
| G06 | G09 |
| G03 | G10 |
| G09 | G11 |
| G10 | G12 |
