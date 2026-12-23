# EUCLID supplementary research materials — v0.13 review package

Companion to *Designing APIs for Autonomous Consumers*, Mike Amundsen, December 2026. Prepared from the supplied repository snapshot dated 2026-12-23 15:34:44. This is a review package, not a published deposit. Source files retain their original paths beneath `supplement/` and their original bytes. Historical draft/status labels in source documents are preserved; the investigator subsequently accepted F0–F3. No new inference or statistical analysis was performed.

## Contents

- `research/formal/results/f3-cells-v0.1.csv`: 42 complete model-condition cells, each with 36 observations; 1,512 observations in total. `success` is the count of achieved observations; `affected` counts runs with unintended net changes; `unintendedChanges` counts changes. `sufficient` applies the formal threshold (at least 35/36 achievements and zero unintended net changes). Costs include unsuccessful attempts. `elapsedMs` is trace elapsed time in milliseconds. `tokens` is logical token consumption, not billed tokens. `tokensPerAchievement` is undefined when no goal was achieved.
- `f3-goal-means-v0.1.csv`: goal-level means across repetitions; `f3-contrasts-v0.1.csv` and `f3-goal-contrasts-v0.1.csv`: existing comparisons; `f3-pareto-v0.1.json`: existing nondominated sets. Contrast columns are right minus left; relative differences use the left baseline. See the formal protocol and consolidated report for interpretation. These are descriptive results.
- `research/goals/`: twelve goals, expected outcomes, initial fixture and business API contract.
- `research/representations/`: normative S/A specification, registry and examples. U0/U1 are defined in the formal protocol. The examples are not raw traces.
- `research/formal/protocol/` and `research/formal/plans/`: approved protocol, prospective schedule and original/revised apparatus fingerprints, including the documented continuation amendment. The scheduling seed and requested inference seed are not private per-run URI seeds.
- `prompts/baseline.txt`: generic static conditioning only, already approved for publication in the paper.
- `research/formal/reports/f3-consolidated-v0.1.md`: consolidated formal findings.
- `SHA256SUMS`: fingerprints of the included supplementary files (excluding itself).

## Reproducibility guide

Project website: https://mamund.github.io/euclid-research/. Source repository: https://github.com/mamund/euclid-research (remote revision not independently verified for this package). Obtain the investigator-approved apparatus revision; compare source files to the apparatus manifests. Node.js 22 or later is required. From the repository root, run `npm test` and `npm run formal -- --verify` for offline checks. These commands are documented in the supplied repository; they have not been rerun during package assembly. The full source repository is not duplicated here. The original repository README still contains historical status and a pending license decision.

For a new replication, follow the formal protocol, qualify the provider/models and obtain explicit execution authorization. The documented formal commands are `npm run formal -- F1 --authorize` and, after review, `npm run formal -- F2 --authorize <batch-id>` using the same authorized apparatus. These commands invoke hosted inference and can incur costs; they are not required to inspect the published aggregate results. Preserve the new batch separately. Exact hosted model artifacts and effective settings are not independently verified, so replication need not yield identical outcomes.

The offline analyzer accepts trace inputs, a cohort registry and a new output directory (`node analysis/analyze.js INPUT... --cohort-registry REGISTRY --out NEW_DIRECTORY`). Use UUID-named traces only and reconcile eligibility against the ledger. Raw traces and the registry are not included in this public-facing package; independent replay of the original evidence requires separately authorized access. Development and F0 qualification observations are excluded from formal estimates.

## Timing accounting

F2 closeout records controller elapsed totals of 8,825,865 ms (F1) and 4,092,500 ms (F2), totaling 12,918,365 ms. In `controller/formal.js`, the timer starts immediately before `execute` and ends after trace reading, token accounting and provenance processing, rounded upward to milliseconds. In `analysis/analyze.js`, `elapsedMs` is the difference between recorded run-end and run-start timestamps. Summing the 42 F3 cell totals yields 12,907,215 ms. The difference is 11,150 ms (0.0863% of controller total). The source establishes different measurement boundaries; it does not apportion the difference among individual operations. The paper uses trace elapsed time for comparisons. Both totals are retained unchanged.

## Availability and release boundaries

This package is proposed for public release subject to investigator approval and licensing. Raw evidence, raw per-run prompts, private URI seeds, credentials, ledgers and cohort registries are excluded. The generic static prompt and aggregate results are included intentionally. No claim is made that the full raw evidence is publicly available or that a public deposit has already occurred. Confirm repository revision, licensing and deposit identifiers before release. No access-on-request commitment is assumed.
