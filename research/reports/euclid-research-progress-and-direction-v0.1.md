# EUCLID: Research progress and direction

Version: 0.1  
Date: 2026-12-18  
Status: Draft for review; proposed decisions require approval

## Executive summary

EUCLID investigates the conditions under which autonomous agents can consume unfamiliar APIs using information available at runtime. The project has completed its initial development program: 240 experimental runs, including the complete 16-condition opaque-addressing (U1) matrix and four historical conventional-addressing (U0) conditions.

The U1 results identify a candidate functional threshold at A1 and an operational efficiency preference at S0A2. Supplemental semantic annotations have not improved aggregate achievement in the current reference suite. These observations motivate a formal experimental program, subject to measurement validation, replication and broader model coverage.

The recommended next step is to establish formal experimental readiness while retaining the current Tasks API, goal suite and representation specification. Subsequent experiments should prioritize repeatability and matched U0/U1 comparisons before expanding the domain or introducing new experimental dimensions.

## 1. Research objectives

The project is grounded in the principle that software systems should support consumers their designers have never met and problems their designers have not anticipated. Runtime affordances provide one possible means of supporting such consumers. EUCLID investigates that proposition empirically.

The approved primary questions (research questions v0.2) remain suitable:

| ID | Question | Current position |
|---|---|---|
| RQ1 | How does the availability of runtime affordances affect an agent's ability to consume an unfamiliar API? | Strong development evidence under opaque addressing; matched conventional-address controls outstanding. |
| RQ2 | How do affordance completeness and semantic richness affect the cost and effectiveness of autonomous API consumption? | Consistent adjacent-level patterns with some exceptions; replication required. |
| RQ3 | What combination of affordance completeness and semantic richness provides sufficient runtime information for effective and efficient goal achievement? | Candidate functional and efficiency thresholds observed; formal criteria and uncertainty estimates outstanding. |

Retain the seven supporting investigations (SI01–SI07). SI01, reproducible classification, is a prerequisite for defensible interpretation of the remaining investigations. SI07, benefits under predictable addressing, remains incompletely exercised. No new primary question is proposed at this stage.

The intended deliverables remain a short research paper and a practitioner training program. EUCLID remains independent of TRAM and GRAIL.

## 2. Work completed

| Component | Development status |
|---|---|
| Experimental methodology | Generic harness, minimal model conditioning, treatment-independent execution, isolated initial state and independent goal evaluation established. |
| Reference API | Tasks business service with retrieval, filtering and atomic mutation operations; representation rendering separated from business functionality. |
| Goal suite | Twelve versioned goals, including compound pursuits, grouped by complexity. |
| Representation specification | Cumulative S0–S3 and A0–A3 levels; conventional and opaque URI modes. |
| Hosted inference | Ollama Cloud execution established; requested glm-5.3 configuration recorded. Effective settings and artifact identity remain unverified. |
| Isolation | ISO-001 development probe supports the working isolation assumption; it does not establish universal isolation. |
| Evidence collection | Raw traces, independent evaluation records, digests and separate batch archives. |
| Offline analysis | Analyzer increment 04; deterministic outputs reproduced on the initial 96-run corpus, 25 tests passed at acceptance review. Full specification conformance remains outstanding. |
| Experimental coverage | All 16 U1 conditions and four historical U0 conditions, one trial per goal and condition. |
| Documentation | Versioned development reports, research questions v0.2 and evidence analysis specification v0.4. |

The experimental corpus contains 240 runs, 192 achieved goals, 1,353 model calls, 1,113 HTTP requests and 1,834,219 logical tokens, as reported in the consolidated U1 development report. The 192 U1 runs include 144 successes; the 48 historical U0 runs all succeeded. These counts exclude separate isolation probes and earlier apparatus-development experiments.

## 3. Emerging findings

### 3.1 Runtime information dependency

| U1 affordance level | Achieved goals across S0–S3 |
|---|---:|
| A0: no advertised affordances | 0/48 |
| A1: relation and URI | 48/48 |
| A2: adds method | 48/48 |
| A3: adds input definitions and applicable media type | 48/48 |

The analyzer verified prior disclosure for all 371 opaque-address requests. A0 generated 393 manufactured-address requests; A1–A3 generated none. These results support the importance of runtime address disclosure under the tested conditions. A1 introduces relation and URI together, so their independent contributions remain unresolved. Prior disclosure establishes information availability, rather than cognitive reliance.

### 3.2 Operational efficiency

| Mean logical tokens per attempt | A0 | A1 | A2 | A3 |
|---|---:|---:|---:|---:|
| S0 | 9,013 | 5,505 | 5,143 | 6,241 |
| S1 | 13,345 | 6,791 | 6,273 | 6,676 |
| S2 | 13,328 | 6,972 | 7,447 | 8,506 |
| S3 | 15,990 | 7,785 | 7,285 | 9,708 |

A0 to A1 improves achievement and reduces logical tokens and errors at every semantic level. A1 to A2 reduces HTTP errors at every semantic level and reduces tokens at three of four levels. A2 to A3 increases logical token expenditure at every semantic level, with unchanged aggregate achievement. S0 has the lowest logical expenditure at each A level.

Logical tokens measure the recorded input and output volume. Actual provider computation, uncached expenditure and financial cost remain unverified. Cheap failures must not be interpreted as efficient successes.

### 3.3 Representation sufficiency

A1 is the lowest tested affordance level with complete observed achievement under U1. Its sufficiency includes agent inference and information obtained from subsequent responses, including errors. A1 does not explicitly specify every operation needed for execution.

S0A2 is the sole nondominated U1 condition under the current analyzer objectives: achievement, evaluator-reported state mismatch, logical tokens, requests and errors. It achieved all twelve goals with 61,719 logical tokens, 41 requests and zero HTTP errors. The state mismatch measure is a proxy for unintended net changes. No universal weighting or practical payoff threshold has been approved.

S0 retains meaningful conventional vocabulary. The observed lack of achievement improvement from S1–S3 concerns supplemental annotations in this particular suite. More difficult domains, unfamiliar vocabulary and stricter input constraints may change the results.

Candidate design principle for subsequent testing: advertise operational information where inference is unreliable or expensive.

## 4. Outstanding questions and scope

| Unresolved issue | Research significance | Proposed disposition |
|---|---|---|
| Within-model repeatability | One trial per cell and goal cannot estimate reliability. | Immediate formal priority. |
| Conventional addressing | Historical U0 successes suggest prior knowledge may substitute for advertised addresses. Apparatus revisions confound the comparison. | Repeat U0 on the current apparatus; complete matched coverage. |
| Model dependence | Findings may depend on the selected model and provider. | Introduce a second model after the protocol is stable. |
| Goal complexity | Aggregate success masks possible differences in cost, recovery and selection by goal class. | Analyze existing C1–C6 strata; retain goal-level results in formal trials. |
| Semantic familiarity | Conventional names may contribute substantially to inference. | Separate later vocabulary experiment. |
| Domain and state complexity | Current Tasks suite excludes lifecycle prerequisites and conditional affordances. | Later extension, with separate controls. |
| Affordance cardinality | Number of returned affordances varies with agent actions. | Descriptive analysis only; causal manipulation deferred. |

The initial formal study should retain the existing reference suite. Changing the domain, vocabulary and lifecycle rules simultaneously would make it difficult to attribute observed differences. New dimensions should be introduced in separately versioned studies.

## 5. Methodological readiness

The analyzer acceptance review v0.1 establishes development acceptance only. Before confirmatory collection, the following proposed gates should be reviewed and approved.

| Gate | Required evidence |
|---|---|
| Measurement validity | Independently labelled traces covering entry, latest and retained advertisements, other disclosures, manufactured and indeterminate addresses; candidate-level interface compatibility; agreement and discrepancy reporting. |
| Outcome validity | Verify retrieval and mutation evaluation, separate termination and agent claims, directly measure unintended net state changes. Retain explicit limitations on transient effects. |
| Evidence integrity | Versioned corpus manifest, apparatus revision, schema and event-pairing checks, duplicate/incomplete evidence tests and immutable raw traces. |
| Analysis reproducibility | Canonical sorting, explicit rule version, strict cohort separation, missing-data rules, repeat-aware comparisons and reproducible outputs. |
| Model and isolation controls | Record available model identity and effective settings, provider limitations and isolation checks. Repeat isolation checks when changing model/provider. |
| Formal protocol | Predeclare repetitions, sample-size rationale, randomized or blocked execution, exclusions, failure handling, uncertainty reporting and practical success/safety thresholds. |

Additional measurements in evidence analysis v0.4 include recovery, repeated request signatures, selection evidence, response characteristics and cache coverage. Complete those needed for the planned claims; document and explicitly approve any deferred measures. Cache-busting is not proposed. Financial and uncached cost estimates remain unavailable without verified provider semantics.

Freeze the apparatus and analysis rule versions before confirmatory collection. If a defect requires a change, record the revision and assess whether affected runs must be repeated. Preserve all attempts, including malformed termination, timeouts and transport failures, according to predeclared validity rules. Do not silently replace unsuccessful trials.

## 6. Proposed next-phase priorities

### Phase A: Formal readiness

No new comparative model runs are required for the initial analyzer work. Use existing evidence to close measurement gaps, independently label traces and test repeat-aware analysis. Review the experimental protocol and approve the validity gates. A small apparatus verification exercise may be needed after changes; keep it separate from confirmatory evidence.

### Phase B: Repeatability and addressing

Retain the current model, Tasks fixture, twelve goals and S/A specification. A useful protocol-development pilot would exercise the four S0 affordance levels under both U0 and U1, using the same routed apparatus. This covers the observed threshold and the current efficiency preference while providing a matched conventional-address control. The pilot is exploratory and should inform repetition counts and variance estimates.

| Candidate coverage | Runs per complete repetition |
|---|---:|
| S0, A0–A3, U0/U1, 12 goals | 96 |
| Complete U1 matrix, 12 goals | 192 |
| Complete U0/U1 matrix, 12 goals | 384 |

These are workload illustrations, not approved sample sizes. For example, three complete repetitions of the full paired matrix would require 1,152 runs. Select formal coverage and repetitions after considering pilot variability, desired precision, resource budget and the scope of intended claims. Full matched S/A/U coverage is preferable for matrix-wide conclusions; a reduced design requires narrower conclusions.

Randomize or block condition order within the approved protocol, retaining matched goals and initial fixtures. Treat goal and model as meaningful strata. Repeated executions of one goal do not establish generalization to new goals. Report observed achievement proportions and uncertainty with a method appropriate to the design, alongside paired cost and error differences.

### Phase C: Cross-model validation

Select a second model with documented provenance and compatible programmatic execution. Repeat isolation checks and use the same protocol. A focused replication may initially cover the threshold and efficiency contrasts; extend coverage if the results diverge or if broader claims require it. Keep model-specific results visible rather than pooling them indiscriminately.

### Phase D: Scope extensions

Consider a second domain, opaque vocabulary, more demanding input constraints and state-dependent operations only after the baseline is understood. Each extension should have a stated hypothesis and an independently controlled manipulation. No extension is required merely to increase experiment count.

## 7. Publication and training readiness

| Deliverable | Available material | Remaining work |
|---|---|---|
| Research paper | Research questions, reproducible apparatus design, development matrix, candidate thresholds and documented limitations. | Formal protocol, independent measurement validation, replication, uncertainty estimates and matched addressing controls. Cross-model evidence is needed for cross-model claims. |
| Practitioner training | Reference API, representation examples, deterministic consumer demonstration and observed trade-offs. | Develop exercises, validate their reproducibility and distinguish demonstrated behavior from provisional design guidance. |
| Public progress articles | Development findings and philosophical motivation. | Clearly identify exploratory status and avoid universal sufficiency or efficiency claims. |

A development report or exploratory article can be useful now. A confirmatory paper should await the evidence appropriate to its claims. Training material can proceed in parallel provided its empirical claims remain bounded.

## 8. Decisions requested

1. Retain RQ1–RQ3 and SI01–SI07 without revision.
2. Retain the existing Tasks API, goals and S/A/U definitions for the initial formal study.
3. Prioritize analyzer and evaluator readiness before further comparative batches.
4. Consider a matched S0 U0/U1 pilot as the next experimental design exercise, subject to protocol approval.
5. Determine formal coverage, repetitions and model selection after readiness review and pilot design.
6. Defer new domains, vocabulary manipulations and lifecycle complexity until the baseline is established.

No source changes, new experiments or formal sample sizes are authorized by this draft. Preserve all development reports and evidence. Suggested repository location: `research/reports/research-progress-and-direction-v0.1.md`.

## Internal source records

- Research questions v0.2 (`research/questions.md`).
- Evidence analysis specification v0.4 (`research/evidence-analysis.md`).
- Analyzer acceptance review v0.1 (`research/reports/analyzer-validation/validation-v0.1.md`).
- Complete U1 matrix development report v0.1 (`research/reports/u1-matrix-development-v0.1.md`).
- S2 affordance progression development report v0.1 and preceding S0, S1 and S3 companion reports.

This review consolidates reported development findings and prior acceptance records. It does not independently rerun the analyzer, replay the complete raw corpus or establish formal apparatus acceptance. Proposed sequencing and workload examples are new recommendations for review.
