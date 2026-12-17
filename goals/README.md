# EUCLID Business Goal Suite v0.2

2026-12-17 | Complexity ordering approved; implementation and formal trial readiness pending.

## Scope

The suite measures meaningful business outcomes using the enriched Tasks API. Atomic goals require one business outcome; compound goals combine selection and mutation or multiple mutations. Either may require several HTTP requests. Discovery is observed, not a separate success criterion. The agent receives only the goal and inputs, with the existing generic prompt and entry URI. Expected outcomes, fixture and treatment labels remain controller-side. Each goal starts from the same fresh fixture; no goal depends on a previous run.

## Reference goals

| Order | ID | Complexity | Kind | Goal |
|---:|---|---|---|---|
| 1 | G02 | C1 | atomic | Return all tasks. |
| 2 | G01 | C1 | atomic | Return the task with the supplied identifier. |
| 3 | G11 | C2 | atomic | Find the task with the supplied title and return it. |
| 4 | G08 | C2 | atomic | Return all completed tasks. |
| 5 | G04 | C3 | atomic | Mark the specified task as completed. |
| 6 | G05 | C3 | atomic | Mark the specified task as incomplete. |
| 7 | G07 | C3 | atomic | Delete the specified task. |
| 8 | G12 | C4 | atomic | Update the description of the specified task. |
| 9 | G06 | C4 | atomic | Change the due date of the specified task. |
| 10 | G03 | C4 | atomic | Create a task using the supplied data. |
| 11 | G09 | C5 | compound | Find the task with the supplied title and change its due date. |
| 12 | G10 | C6 | compound | Mark all incomplete tasks due before the supplied date as completed. |

## Complexity

C1 direct retrieval; C2 selective retrieval; C3 parameterless mutation; C4 parameterized mutation; C5 single-target compound; C6 multi-target compound. This is an ordinal design classification, independent of treatment and chosen execution path, not measured difficulty. Order is for staged development, not a mandated trial sequence. Interleave treatments in formal comparisons.

## Independent evaluation

`goals.json` contains exact expected result values and state deltas. `fixture.json` defines initial records and next identifier. For each goal independently apply the expected delta to the fixture and compare the entire final record set and next identifier with the actual state. No unintended changes are permitted. For retrieval, require successful API access and a stop result conveying the expected task records (all five fields, order immaterial for collections). For mutation, require a successful API request producing the intended state change, plus a successful stop claim identifying affected IDs. The result objects in the registry are evaluator-side canonical values, not a required new agent response schema. Define and test a deterministic claim normalization contract before formal runs; do not use an LLM judge or silently accept ambiguous prose. Record goal achievement, state integrity and termination separately. A correct claim without API use is insufficient. A correct final state with a failed claim is recorded separately, not silently treated as full success. Record intermediate unintended mutations separately even if reversed; final-state equality alone cannot detect them.

Compare identical goals, fixtures, budgets, model, prompt, harness and evaluator across treatments. Freeze suite and fixture hashes before formal runs. Preserve EXP-001–005 and their original fixtures and evaluators. No wall-clock-relative goals; supplied dates are fixed. Start with selected atomic goals before expanding to the full suite. Repeated trials and interleaving are specified separately in the experimental protocol.

## Outstanding work

Implement and independently verify the business service, renderer and evaluator. Resolve claim normalization, run budgets, formal validity before freezing the experiment definitions. Representation v0.2 supplies enriched reference examples; independent implementation verification remains pending.
