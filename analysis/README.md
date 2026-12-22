# Offline evidence analyzer

## Current status (0.15-fr07)

Limited readiness is closed with conditional acceptance for formal pilot preparation. FR-08 recorded 164/164 offline tests, 155/155 frozen checks, 240 development traces with zero ingestion issues, and 13/13 byte-identical outputs under reversed input argument order. See [acceptance review](../research/reports/formal-readiness/fr-08-v0.1.md) for reproduction commands and limitations.

Formal execution requires protocol approval, prospective plan and attempted-run reconciliation, matched repetition counts and an end-to-end preflight. Hosted model identity and effective settings remain unverified. Public export sanitization and extended descriptive statistics are deferred.

The sections below preserve the historical increment notes; their outstanding-work statements describe the state at each increment, not current status.

## Increment 0.1

Run with Node.js 22 from the repository root:

```bash
node analysis/analyze.js review/s0a0 review/four-corners review/u1 --historical-u0 --out analysis/output/increment-02.1
node --test test/evidence-analysis.test.js
```

Input directories must contain only the intended corpus. The explicit historical flag permits traces without URI mode to be treated as U0; use only for verified historical U0 evidence. Output directory must not exist. No package script or dependencies are required.

This increment implements ingestion, raw digests, sequence and selected lifecycle checks, duplicate detection, observed address provenance, preliminary method/input-name checks, run accounting and basic grouped totals. It is not the complete v0.4 specification. In particular, constraint/media-type checks, full operation matching, mapping audit, pinned goal join, transport/incomplete-run handling, full cache summaries, matched comparisons, Pareto analysis, Markdown report and comprehensive acceptance tests remain outstanding. Candidate input-name checks are preliminary and must not be used as full contract adherence. Cache counts are recorded without assuming billing or uncached-token semantics. Output contains request URIs; keep it as local research evidence.

Validated on the 96 existing corner traces with the explicit historical U0 rule: 96 accepted, zero ingestion issues, 72 successes, 24 failures. All token totals and HTTP counts reconcile with prior corner reports. Address provenance is a different metric from the earlier method/path/query-name compatibility audit. Seven focused unit tests pass. No live inference or API calls were made.

## Increment 02: interface assessment

`interface.js` evaluates each advertised candidate independently. The existing
address provenance counts and aggregate summary remain unchanged. In
`requests.csv`, `candidates` now includes method, inputs (names/location),
inputConstraints, mediaType, operation, historicalMatch and per-input details.
`operationMatch` summarizes candidate compatibility without combining fields
across candidates; `historicalMatch` retains method/path/query-name matching
for the existing A3 corpus. A partial match denotes unspecified fields, not a
contract violation. Entry requests have no advertised candidate by definition.

Supported constraint vocabulary is the current Tasks representation subset:
type, enum (scalar values), minLength, pattern, date format, required, default
(annotation only), minProperties and additionalProperties. Unknown vocabulary
is indeterminate. Repeated query keys are treated as conflicts for this Tasks
interface; no array query serialization is defined. Media type is assessed
against recorded request headers, not inferred wire headers. This is not a
general JSON Schema validator. Candidate details omit supplied values.

Run `node --test test/evidence-analysis.test.js` (15 tests). To preserve the
previous output, use a new output directory, e.g. `--out analysis/output/increment-02`.
Validation on the 96 existing traces reproduced the increment 01 summary
exactly. The 450 requests include 81 compatible, 11 partial/unspecified,
14 conflict and 344 no-advertised-candidate classifications. These counts are
provisional until hand-audited. Full opaque mapping audits, cache aggregation,
matched comparisons and Markdown reports remain pending.

## Increment 02.1: recorded body decoding

Serialized JSON request bodies are decoded for interface assessment without
modifying source evidence. Candidate details distinguish absent, malformed,
non-object and valid object bodies. Malformed or non-object bodies conflict
with explicit Tasks input definitions; unspecified inputs remain unspecified.
The 18 tests include regression cases for serialized bodies. Reprocessing the
96 corner traces yields 87 compatible, 19 partial/unspecified, zero conflict,
and 344 no-advertised-candidate requests. All aggregate totals are unchanged.
These classifications remain subject to independent audit.

Generated output belongs under `analysis/output/` (ignored by Git). Create
that parent directory first; each analysis requires a new child directory.

## Increment 03

Use `--out analysis/output/increment-03` (create the parent directory first).
Generated output belongs under the ignored `analysis/output/` directory.
`calls.csv` adds provider-reported per-call token counts, cache status and durations.
Run and cohort summaries distinguish initial and subsequent cache coverage and
report the mean logical tokens of successful runs. Uncached tokens remain null
pending verification of provider accounting semantics; no billing is inferred.
U1 request rows include an opaque-address audit with the first verified prior
response sequence and disclosure channel. Run rows record initial prompt checks
and initial/final mapping consistency. Private mappings are used only for
verification, not disclosure. This audit covers the Tasks URI pattern and
advertised href/Location channels, not arbitrary text disclosure or cryptographic
rederivation of mappings. Full hand-labelled audit and Pareto analysis remain pending.

## Increment 04: descriptive comparisons

Use `--out analysis/output/increment-04` (create the parent directory first).
`comparisons.json` contains per-goal paired deltas, complexity summaries, descriptive
statistics and Pareto sets within each URI mode. `report.md` summarizes contrasts.
Positive deltas mean right minus left. Only single-run matched goal cells are paired;
missing or repeated cells are excluded explicitly. The five objectives use evaluator
net-state mismatch as a proxy, not a count of unintended mutations. Historical U0
and routed U1 differ in apparatus generation; contrasts are descriptive. No adjacent
S/A comparisons exist in the four-corner corpus. No optimality threshold is inferred.
The complexity lookup is limited to goal suite v0.4. Formal repetition matching,
full independent classification audit and apparatus revision pinning remain pending.

### Explicit corpus selection (FR-04c)

For a frozen corpus, supply `--manifest FILE` alongside the input paths and
`--out NEW_DIRECTORY`. The manifest is JSON with `version: 1`, a nonempty
`inclusionCriteria` string and `runs`, an array of `{runId, digest}` entries
(SHA-256 of raw JSONL bytes). Every accepted run must match exactly and every
manifest entry must be present. Identical copies are deduplicated. Any ingestion
issue in manifest mode rejects the corpus. Conflicting duplicates also reject
unmanifested analysis. Fatal diagnostics are written to `NEW_DIRECTORY.rejected.json`
without creating the analytical output directory; use a fresh destination.
Manifest preparation and approval must precede publication analysis.

Transport failures are counted separately in runs and summaries; HTTP status
errors retain their existing definition. Structural event validation covers the
reference trace event types, with optional measurement fields kept nullable.

### Net business state effects (FR-05a)

For reference Tasks evidence, the analyzer verifies the goal-suite SHA-256 against
 the recorded specification, checks the two recorded initial snapshots agree,
 and reconstructs expected state using the existing evaluator's snapshot helper.
 Creation and deletion count once per identity; changes to existing records count
 once per top-level property. Incorrect values count as missing and unintended.
 Created records must match the expected record including its deterministic ID.
 `nextId` is a system allocator, reported separately as `allocatorMatches`;
 `exactStateMatch` retains full snapshot equality. Unknown or inconsistent evidence
 yields null counts and a `stateMeasurement` reason. Summary totals require full
 coverage. Pareto comparisons use `unintendedChanges` in place of `stateMismatch`.
 These measurements cannot detect reversed or transient effects.

### FR-05b behavior measurements

Run and request CSVs include repeat, revisit, variation, repeated failure,
post-mutation retrieval and corrective retry indicators. Signatures use exact
method and URI and recursively sorted structured body keys; absent and null
bodies are equivalent. Error episodes begin at HTTP 4xx/5xx or transport failure
and close at the next 2xx (intervening redirects do not close an episode).
Distance is the request-index difference from the first failure to that 2xx.
Corrective retry means a changed signature on the last failed target during an
open episode; it does not establish causality or intent. Post-mutation retrieval
uses successful unsafe HTTP methods as a proxy, not observed state changes.
HTTP durations derive from paired event timestamps; model durations use recorded
provider metrics. Missing first-request/success or incomplete timing is null.

### FR-05c representation accounting

`responses.csv` records exact UTF-8 body bytes and derived compact JSON sizes for data and affordances. Semantic bytes sum compact annotation objects at resource, property, affordance and input locations; these overlap affordance bytes and are not additive wire partitions. Constraint counts are top-level constraint keywords, not recursive values. Run totals cover recognized envelopes only, with explicit coverage; empty and other JSON bodies retain byte counts. Request rows identify preceding model request/response sequences and immediate same-target 405 Allow-consistent retries (consistency is not proof of use).

### Cohort audit (FR-06a)

Optional `--cohort-registry FILE` accepts JSON `{ "version": "0.1", "runs": [...] }`. Each row requires runId, digest (raw SHA-256), study, protocol, cohort, repetition (string), order (positive integer), condition (e.g. S0A2/U1), goal, harnessRevision, apiRevision, evaluatorRevision and modelIdentity. Duplicate run IDs or planned slots are rejected. Declarations are checked against observed digest, condition and goal. `cohorts.json` records identities, eligibility reasons and unmatched declarations. Identity includes recorded controls and declared revisions; treatment and repetition are excluded. Existing comparisons remain descriptive, separated by identity. Formal eligibility is preliminary and requires future controller support for formal classification and valid status; declaration accuracy and model artifact identity are not independently verified. Planned but unexecuted slots and formal comparison filtering are deferred to FR-06b/c. No historical repetition IDs are inferred.

FR-06b adds `aggregation.json`: per-cohort/condition eligibility strata, observed distributions (sample standard deviation), per-goal summaries and equal-goal means requiring all twelve goals and complete metric coverage. Development-only runs are evaluable in descriptive strata. Registry slots are digest-bound; absent registry means unknown planned count. Component representation totals describe recognized envelopes only; consult representation coverage. Existing summary and comparisons remain legacy descriptive outputs pending FR-06c.

### FR-06c comparative analysis

Formal-eligible observations are separated from other evidence. Formal contrasts use differences of per-goal means; run IDs are retained without arbitrary pairing. Formal Pareto estimates require all twelve goals and complete objective measurements among included observations. Development comparisons retain the original single-trial rules. `aggregation.json` includes observed cost per achievement and recovery rate; zero denominators or incomplete costs yield null. These are descriptive estimates, not statistical inference. Registry completeness and planned-slot eligibility remain outstanding.

### Prospective plan (FR-06d)

The optional `slots` array in the v0.1 cohort registry contains study, protocol,
cohort, repetition, condition, goal and order, without runId or digest. The
existing `runs` array binds executed slots to evidence. Freeze the plan before
execution. `plan.json` records slot status and comparison eligibility. Formal
comparisons require all twelve goals in every declared repetition of a cell,
with valid evidence and compatible recorded controls. Without a plan, formal
comparisons are suppressed. Development comparisons are unchanged. The analyzer
cannot authenticate plan creation time or infer undeclared attempts.

### FR-07 research traceability

`traceability.json` maps RQ1–RQ3 and SI01–SI07 (question registry v0.2)
 to existing outputs and limitations. It fingerprints every other output using
SHA-256. `provenance.json` additionally records analyzer JavaScript source
fingerprints and the optional cohort registry digest. These are reproducibility
identifiers, not authentication or proof of formal protocol compliance.
Input argument order is normalized by path sorting; relocation or renaming of
files and arbitrary registry reordering are not covered by this guarantee.
Raw evidence and detailed CSV files remain local; this is not a public-export
redaction mechanism. No new measurement definitions are introduced.

## Supplementary failure classification v0.1

See [failure evidence and classification](../research/formal/euclid-failure-taxonomy-v0.1.md) for the offline companion, rules, usage and limitations. It does not change primary analysis outputs or establish formal eligibility.
