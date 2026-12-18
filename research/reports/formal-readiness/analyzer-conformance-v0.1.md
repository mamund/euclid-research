# Analyzer conformance matrix

Version: 0.1 | Date: 2026-12-18 | Status: Proposed for review

Basis: `research/euclid-evidence-analysis-v0.4.md` (actual repository filename), analyzer increment 04. References to JS files are relative to `analysis/` unless otherwise specified; test line references refer to `test/evidence-analysis.test.js`. Status is inspection-based, not formal acceptance. Implemented means the core mechanism exists; partial means a requirement or validation obligation remains.

| ID | Requirement | Implementation evidence | Status | Finding | Work package |
|---|---|---|---|---|---|
| 01 | §1 Offline immutable analysis | analyze.js:106–130; offline replay | Implemented | No network imports; output directory must be new. Test input hashes before/after. | FR-07 |
| 02 | §2 Corpus manifest and inclusion | analyze.js:106–129 | Partial | CLI paths and historical flag; no explicit published inclusion manifest or rejected-run identity ledger. | FR-04 |
| 03 | §2 Hash and deduplicate | analyze.js:15,110–120 | Implemented | SHA-256 raw bytes; identical ID/digest skipped; conflicting ID rejects corpus. Add CLI fixtures. | FR-04 |
| 04 | §2 Lifecycle and schema | analyze.js:58–66,90–91 | Partial | Sequence and singleton events checked; order, required fields, model pairing and termination counters not fully checked. | FR-04 |
| 05 | §2 HTTP joins and transport | analyze.js:75–91 | Partial | Order pairing; unmatched requests reject entire run; no transport-failure category or response join ID. | FR-04 |
| 06 | §2 Historical U0 and registry | analyze.js:65,94; comparison.js:9,29 | Partial | Explicit global flag; hardcoded v0.4 complexity; no pinned registry loading or digest verification. | FR-06 |
| 07 | §3.1 E/A/R/D/M/I | analyze.js:33–56; tests:9–14 | Partial | Core codes; latest raw response rather than latest available response; unsupported envelope may be classified M; first disclosure/channel not retained for ordinary requests. | FR-04 |
| 08 | §3.1 URL and exposure | analyze.js:19–55 | Partial | URL parsing and fixed query equality; exact JSON serialization comparison; malformed href/affordance arrays and exposure ambiguity need labelled cases. | FR-04 |
| 09 | §3.2 Candidate interface | interface.js:46–99; tests:21–75 | Partial | Separate method/input/constraint/media assessments; candidate-level details; fixed query versus constructed inputs and unknown constraint cases need validation. | FR-04 |
| 10 | §3.2 Historical compatibility | interface.js:97; analyze.js:79 | Partial | Boolean per candidate/request; requires inputs array even with no query; reconcile original rule and report versioned aggregate. | FR-04 |
| 11 | §3.3 Opaque disclosure | disclosure.js:3–29; tests:89–97 | Partial | Initial pattern/seed scan and final map membership; no complete mapping schema or all mapping-string leak audit; first verified source retained. | FR-04 |
| 12 | §4 Outcome | analyze.js:94 | Partial | Status/stateMatches/validity/termination preserved; claim, claimAssessment and selectionEvidence omitted. | FR-05 |
| 13 | §4 State effects | comparison.js:4–8; evaluators/tasks.js:11–34 | Outstanding | Mismatch boolean is proxy; snapshots available in sampled evaluation event; actual/expected/unexpected net changes not emitted. | FR-05 |
| 14 | §4 Request measures | analyze.js:77–94 | Partial | Method/status and codes retained; safe/unsafe distribution, status classes and transport totals absent. | FR-05 |
| 15 | §4 Recovery | analyze.js:69–91 | Outstanding | No repeated signatures or subsequent-success measures. | FR-05 |
| 16 | §4 Model measures | analyze.js:71–74,94; accounting.js:4–12 | Partial | Attempt count and response rows; parsed action count, context limits, model request/response join and finish aggregates absent. | FR-05 |
| 17 | §4 Representation | analyze.js:86–87 | Partial | Body bytes, metadata boolean, affordance count; data presence, response type, annotations/constraints and component sizes absent. | FR-05 |
| 18 | §4 Time and conditions | analyze.js:94–95; accounting.js:11 | Partial | Elapsed and per-call duration; no duration sum, full provenance, apparatus revision or verified condition identity. | FR-06 |
| 19 | §4.1 Cache accounting | accounting.js:4–29; tests:79–87 | Implemented (bounded) | Missing/zero/invalid paired counts and initial/subsequent summaries; uncached deliberately unknown; verified semantics branch not implemented. | FR-06 |
| 20 | §4.1 Token completeness | analyze.js:94,122; accounting.js:23–29 | Partial | Complete call counts required; missing token totals null; invalid token values not separately flagged; call coverage and missing-success denominator need explicit reporting. | FR-06 |
| 21 | §5 Cohort identity | analyze.js:121–122; comparison.js:18–24 | Partial | Summary groups omit controls/validity; comparison groups include them but omit apparatus revision; historical U0 contrasts descriptive only. | FR-06 |
| 22 | §5 Attempt and outcome counts | analyze.js:113–122 | Partial | Accepted runs and successes; rejected/incomplete/invalid/indeterminate counts not integrated with cohort denominators. | FR-06 |
| 23 | §5 Rates | analyze.js:122 | Partial | Raw counts available; success, manufacture, adherence, HTTP error rates not explicitly emitted; A0 adherence N/A not encoded. | FR-06 |
| 24 | §5 Cost denominators | accounting.js:23–29; analyze.js:122 | Partial | Token mean and total per achievement implemented with null for zero successes; analogous request costs absent. | FR-06 |
| 25 | §5 Matched comparisons | comparison.js:10–48; tests:102–118 | Partial | Descriptive stats, adjacent/nonadjacent and goal pairs; repeated cells excluded; no formal repeat identity or uncertainty protocol. | FR-06 |
| 26 | §5 Pareto | comparison.js:4–8,49–60 | Partial | Five objectives but mismatch proxy; incomplete cells excluded; no explicit safety gate or exclusion reasons by objective. | FR-06 |
| 27 | §5.1 RQ/SI traceability | comparison.js:64–79 | Partial | RQ headings and deltas; SI identifiers, representation/cost coverage and validation agreement absent. | FR-07 |
| 28 | §6 Outputs and versions | analyze.js:100–129 | Partial | Nine outputs; candidate details embedded in CSV; no separate rule version, stable explicit column schema or canonical ordering independent of filenames. | FR-07 |
| 29 | §6 Confidentiality | analyze.js:77,94,128 | Partial | No raw prompt or seed output by design; raw URI and model options emitted; public export review/redaction policy required. | FR-07 |
| 30 | §7 Synthetic acceptance | test/evidence-analysis.test.js:9–118 | Partial | 25 focused tests; no full independently labelled corpus, duplicate/incomplete CLI tests, complete missing-data cases or deterministic permutation test. | FR-03 |
| 31 | §7 Historical reconciliation | offline replay; existing reports | Partial | 240 runs and nine outputs reproduced byte-for-byte; independent hand audit and historical compatibility reconciliation remain. | FR-08 |
| 32 | §8 Deferred scope | accounting.js; comparison.js | Deferred | Billing, causal cardinality and formal statistical methods intentionally outside analyzer acceptance until approved protocol. | Separate protocol |
