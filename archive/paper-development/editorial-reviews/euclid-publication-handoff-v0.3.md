# EUCLID: Publication handoff

Version 0.3 | 22 December 2026 | Investigator accepted F0–F3

## Starting instructions for the next thread

Begin with the research paper's title, central thesis and outline for investigator approval. Do not start new experiments or change the apparatus. The experimental execution, verification and consolidated analysis are accepted. The next phase is publication. Keep the paper short, with proportionate rigor and explicit boundaries. Practical design guidance and training follow the paper. EUCLID is independent of TRAM and GRAIL.

This handoff supersedes the earlier working handoff v0.2. The embedded protocol and reports below are source snapshots, retaining their original status wording; subsequent investigator acceptance supersedes their pending-review labels. Consult the repository for normative definitions and detailed evidence before making new claims.

## Research identity and editorial direction

EUCLID investigates observable operational competence without supplemental API-specific or domain-specific conditioning. It cannot directly establish internal model knowledge. The philosophical foundation is Mike Amundsen's principle that software development creates systems for people we will never meet to help them solve problems we have not thought of. Euclid's Elements provides historical inspiration for sufficient foundations enabling independent construction; distinguish deductive mathematics from empirical model research.

Candidate central contribution: runtime representation design is a measurable factor in autonomous business-goal achievement, especially where familiar API conventions are unavailable. Candidate design principle: advertise operational information where inference is unreliable or expensive. These are working formulations, not approved paper titles or final prose.

Writing preferences: calm declarative tone, sentence case, compact structure, no rhetorical antithesis or decorative historical references. Distinguish observations, interpretation and recommendations. Avoid universal claims, model rankings, significance claims and causal explanations for model differences.

## Accepted baseline and repository

- F0: 18 qualification runs, all three models qualified; excluded from formal corpus. Strict action parser retained without model-specific accommodations.
- F1: 1,152 GLM observations; accepted. F2: 360 additional observations; accepted. F3: consolidated analysis; accepted on December 22.
- Formal total: 1,512 observations, 42 cells, 12 goals, three repetitions. 11,563,967 logical tokens, 6,864 HTTP requests, 12,918,365 ms cumulative controller elapsed time. Five runs with unintended net state changes.
- Batch: `cefd4f20-621e-47a2-841c-507f94dc1ff0`. Retain original F1 and completed F1/F2 evidence ZIPs privately. No further hosted inference planned.
- Public website: https://mamund.github.io/euclid-research/. Second Substack article, “Designing APIs for Agents You've Never Met,” completed and archived; comparative development details were deliberately reserved for the research report.
- F3 patch accepted; actual application/commit/push not explicitly confirmed. Verify repository state before modifying files. No Git tag requested.
- Authoritative sources: `research/formal/protocol/euclid-formal-experimental-protocol-v0.3.md`, `research/formal/reports/f1-closeout-v0.1.md`, `research/formal/reports/f2-closeout-v0.1.md`, `research/formal/reports/f3-consolidated-v0.1.md`; `research/formal/results/` contains manifests, cell totals, goal means, goal contrasts, aggregate contrasts and Pareto JSON. Preserve versioned historical reports. Raw evidence remains local.

## Development versus formal evidence

Development: 240 runs, 20 conditions, one observation per goal/condition. Historical U0 four corners 48/48 achieved; U1 A0 0/48; U1 A1–A3 144/144. 1,834,219 logical tokens and 1,113 requests. Historical U0 router differs from formal apparatus. S0A2 was the sole nondominated U1 treatment in development; this did not replicate in the formal GLM study, which has six nondominated U1 conditions. A1 can receive method information through HTTP errors such as Allow; avoid attributing all success to initial representation. Keep development evidence separate from formal results.

## Publication priorities

Lead with the matched U0/U1 contrast and restoration of achievement with advertised relations and targets. Report model-dependent sufficiency, the semantic expenditure tradeoff and the nonreplication of the sole Pareto optimum. Include contrary findings (Gemma A1 exceeds A2; richer representations do not consistently improve achievement). GLM sufficiency: 13 U0 and 9 U1 cells, 22/32 overall. S0A2 is its least information-rich sufficient U1 condition; not a universal threshold. Explicitly disclose the mid-F1 invalid-URI adjudication amendment, strict parser, provider uncertainty, fixed domain, limited repetitions and sequential phases. No new statistical analysis is required by this handoff; any proposed extension requires investigator approval.

Suggested paper structure for discussion: introduction and research questions; experimental design; results; discussion and design implications; limitations; conclusion and reproducibility resources. Title, thesis and final outline remain to be approved.

## Source appendix A: Approved protocol v0.3

# EUCLID: Formal Experimental Protocol

Version 0.3 | 22 December 2026

Status: Design and F0 accepted; execution conditional on explicit plan and apparatus authorization.

Repository destination: `research/formal/protocol/euclid-formal-experimental-protocol-v0.3.md`

## 1. Purpose and scope

Investigate observable autonomous API consumption without supplemental domain-specific or API-specific conditioning. Produce a short research paper, practical design guidance and reusable evidence. Maintain proportionate rigor and a bounded scope. EUCLID remains independent of TRAM and GRAIL.

Use the existing Tasks API, twelve versioned business goals, fixtures, independent evaluator and analyzer. Exclude state-dependent affordances, lifecycle constraints, additional domains and cross-provider comparisons. Development evidence informs the design but is not formal evidence.

## 2. Research questions

Retain the questions and supporting investigations SI01–SI07 in `research/euclid-research-questions-v0.3.md`:

- RQ1: How does the availability of runtime affordances affect an agent's ability to consume an unfamiliar API?
- RQ2: How do affordance completeness and semantic richness affect the cost and effectiveness of autonomous API consumption?
- RQ3: What combination of affordance completeness and semantic richness provides sufficient runtime information for effective and efficient goal achievement?
- RQ4: To what extent does the choice of language model influence the effectiveness, efficiency and reliability of autonomous API consumption under equivalent experimental conditions?

RQ4 uses the working wording from the registry. Measurement rules remain governed by `research/euclid-evidence-analysis-v0.4.md` and the normative representation and goal specifications.

## 3. Experimental variables

| Level | Semantic support | Affordance support |
|---|---|---|
| 0 | Conventional domain vocabulary | No advertised affordances |
| 1 | Titles | Relation and target URI |
| 2 | Descriptions | Adds HTTP method |
| 3 | Formal constraints | Adds input definitions and applicable request media type |

Levels are cumulative and independently varied. U0 uses conventional predictable URIs; U1 uses independently allocated opaque paths per run, except the known entry point. Both use the current routing apparatus. Hold business functionality, vocabulary, fixture, goal, harness and evaluator fixed. Keep treatment labels outside model context.

## 4. Study design and budget

Study 1: all 32 S/A/U combinations, twelve goals, three repetitions, GLM-5.3: 1,152 formal runs. Full factorial coverage permits interaction analysis and avoids selective omission based on preliminary findings.

Study 2: S0A0U0, S0A0U1, S0A1U1, S0A2U1 and S3A3U1, twelve goals, three repetitions, three models. Reuse 180 reference-model observations from Study 1 if settings and apparatus remain identical. Two additional models contribute 360 runs. A1 and A2 are both retained to distinguish effectiveness from incremental efficiency and examine model-dependent method inference.

| Activity | Runs |
|---|---:|
| F0: qualification and rehearsal | 18 |
| F1: representation study | 1,152 |
| F2: additional model comparisons | 360 |
| Formal total | 1,512 |
| Planned executions including rehearsal | 1,530 |

Three repetitions are a pragmatic budget choice, not a power calculation. No optional stopping for favorable results. Additional experiments require separate approval. Replacement attempts for verified infrastructure failures are separately accounted for and require approval if they exceed the planned execution ceiling.

## 5. Models and provenance

Ollama Cloud is the exclusive provider. Selected models: GLM-5.3 (reference, continuity with development evidence), Nemotron 3 Super (architectural diversity), Gemma 4 31B (scale diversity). Confirm exact provider identifiers, availability, provenance and supported settings in F0. Model size does not establish causal explanations for performance differences. Other families considered conceptually include Qwen, DeepSeek, Kimi, GPT-OSS and Mistral; no comparative screening results or verified alternative shortlist are claimed. Newer GLM releases would weaken continuity. The selected models are not a representative sample of all LLMs.

Record named releases, available artifact identifiers, requested and observable effective settings, provider and provenance uncertainty. Pause if model identity or relevant service configuration changes.

## 6. Hypotheses and comparisons

- H1: Runtime affordances improve achievement under opaque URIs. Compare adjacent A levels and A0 versus advertised affordances at fixed S/U.
- H2: Marginal operational benefits diminish after sufficient affordance information is available. Compare adjacent A levels, including A1/A2.
- H3: Supplemental semantics may add token expenditure without improving achievement for the current Tasks API. Compare adjacent S levels at fixed A/U.
- H4: Predictable URIs reduce dependency on advertised affordances. Compare matched U0/U1 cells and differences in A-level effects.
- H5: Selected models differ in effectiveness, efficiency or repeatability. Compare matched model/goal/condition observations.
- H6: Richer representations may narrow model performance differences. Compare model gaps across the selected treatments; combined S/A changes cannot isolate either axis individually.

These hypotheses are informed by development observations. Report all planned comparisons, including null or contrary findings. Treat interaction and complexity-stratified analyses as descriptive unless supported by the design and uncertainty. No universal model ranking is intended.

## 7. Execution controls

| Setting | Requested value |
|---|---:|
| Temperature | 0 |
| Seed | 42 |
| Context budget | 65,536 tokens |
| Output limit per inference | 1,024 tokens |
| Maximum steps | 30 |
| Maximum HTTP requests | 30 |
| Maximum run duration | 300 seconds |
| Concurrent runs | 1 |
| Context between runs | None |

Verify common support before formal execution. Record any provider limitations, reasoning-token behavior and effective settings when observable. If a setting must change, approve and record the revision before formal collection. Repeated temperature-zero runs measure operational repeatability, not robustness across sampling configurations.

Freeze and fingerprint harness, API, representations, goals, fixtures, evaluator, prompts and analysis rules. Record Git commit; no tag required. Verify fresh model context and initial API state for every run. Use the generic minimal conditioning and existing action protocol without API tutorials or treatment metadata.

Create prospective run slots with study, model, goal, treatment and repetition identifiers. Randomize order within repetition blocks using a recorded scheduling seed distinct from the inference seed. Preserve plan and execution records, run identifiers and evidence digests. Reconcile all attempted, missing, rejected and valid slots. Do not silently replace failures or count rehearsal evidence as formal evidence. Sequential phases may introduce provider-time confounding; record dates and settings and disclose this limitation.

## 8. Outcomes and interpretation

Primary outcomes: independently evaluated goal achievement and unintended net state changes. Retrieval evaluation uses responses available to the agent; mutation evaluation compares expected and actual final business state. Agent claims and termination are separate observations.

Secondary measures: logical input/output tokens, inference calls, HTTP requests, HTTP errors, execution time, manufactured requests and address provenance. Retain existing analyzer definitions, including indeterminate cases. Address matching does not establish internal cognitive reliance.

Report costs for all valid attempts, including failures. Cost per achievement includes unsuccessful attempts and is undefined with zero achievements or incomplete expenditure. Do not give incomplete evidence a Pareto advantage. Retain the existing five-objective Pareto analysis without a weighted composite score. Financial cost requires verified provider accounting; logical tokens are not necessarily billed tokens.

| Practical difference | Threshold |
|---|---:|
| Goal achievement | 5 percentage points |
| Logical token consumption | 10% |
| HTTP requests | 10% |
| Execution time | 20% |

Report every observed unintended net state change. Relative resource differences use the comparison baseline as denominator; if zero or incomplete, report absolute differences and mark relative change undefined. Report actual differences regardless of threshold. Thresholds are engineering interpretation criteria, not significance or equivalence tests. Approved sufficiency criterion: at least 95% achievement with zero observed unintended net changes, in complete eligible cells. With 36 observations per condition, achievement changes occur in increments of about 2.78 percentage points.

The run is the observational unit. Aggregate repetitions within each goal and weight the twelve goals equally. Report counts, rates, resource totals and matched goal-level differences, including variability across repetitions. If uncertainty intervals are used, resample matched goal clusters rather than treating repeated runs as independent; interpret such intervals as sensitivity to the fixed goal suite, not population-wide inference. Report missingness and avoid claims of equivalence based on small or inconclusive differences.

## 9. Preflight and execution authorization

F0: six rehearsal runs per model, representative retrieval and mutation goals across A1/A2/A3. Include both URI modes across the rehearsal plan. Verify authentication, exact model identifiers, action protocol, settings, isolation, plan ingestion, formal eligibility, evaluator and evidence integrity. Poor goal achievement alone does not disqualify a model. Technical incompatibility requires documented review, not model-specific coaching.

Estimate actual elapsed time, usage limits and cost from rehearsal. Historical 240-run corpus contained 1,834,219 logical tokens and 1,113 HTTP requests; linear projection for 1,512 formal runs is approximately 11.56 million logical tokens and 7,012 requests. These are planning estimates, not billing forecasts. Approved cumulative ceilings: 20 million logical tokens and eight hours of run time. Check between attempts; a final attempt may overshoot.

F1 and F2: execute only after preflight approval. Preserve valid model failures, including exhaustion of execution budgets. Verified transport or apparatus failures may be invalidated with recorded reasons and linked replacement attempts; ambiguous cases require review under the existing evidence rules. Pause on isolation failure, evidence corruption, model identity change or provider problems that undermine comparability. Preserve all attempts. Stop at the approved budget. Produce versioned batch reports before proceeding to the next batch.

F3: consolidate findings, limitations and practical guidance. No new analyzer features unless required for credible results.

## 10. Evidence classification, reporting and future research

Maintain three distinct evidence categories: development (exploratory and apparatus validation), preflight (qualification and rehearsal), and formal (prospectively planned observations satisfying formal eligibility). Only the last category contributes to formal outcome estimates. Development and preflight may inform design and document limitations, but must never be pooled with formal observations. Preserve invalid attempts and their disposition separately within their originating phase.

Use `research/formal/` as the canonical entry point for formal protocol, preflight, plans, results and reports. Use `research/development/README.md` as the index to historical materials in their existing locations. Keep shared specifications and apparatus at their current paths. Preserve historical protocol versions and existing evidence; do not relocate files merely for presentation. Label reports and public summaries by evidence category. At publication, make formal findings the primary navigation path and review historical links before any archival migration.

Version 0.3 records approved eligibility, sufficiency and ceilings; failure classification is offline.

Publish a concise paper, methodology, source and appropriately sanitized supporting evidence. Distinguish historical development observations, rehearsal and formal results. Preserve raw evidence in ignored local review directories; do not expose credentials, raw prompts or private URI seeds. Update the public website with formal findings when reviewed.

Leave broader model benchmarking, other providers, additional domains, lifecycle complexity, unfamiliar vocabulary and cross-domain replication to future researchers. Report hosted-model provenance uncertainty, limited goal diversity, small repetition count and model selection limitations.

## 11. Approval and remaining gates

F0 accepted; all three models qualified. Retain strict parsing and requested settings. Valid model failures, including configured resource exhaustion, remain eligible. Provider and apparatus failures are ineligible; ambiguous timeouts pause for review. No automatic replacement. Preserve every attempt. The investigator must approve the prospective plan and apparatus before hosted execution. Provider effective settings and billing remain unverified.


## Source appendix B: Accepted F3 consolidated report

# EUCLID consolidated formal research report v0.1

Date: 2026-12-22. Draft for investigator review.

## Scope and methods
Protocol v0.3; 1,512 eligible observations, 42 complete model-condition cells, 12 goals and three repetitions per cell. F0 and development excluded. Recomputed using the existing analyzer with UUID-named trace files and the completed cohort registry; zero ingestion issues. Goal means weight each goal equally. No inferential tests or population estimates.
## RQ1: Runtime information dependency
All 144 GLM U1 A0 observations failed; all 108 matched three-model S0A0/U1 observations failed. A1 restored 33/36, 33/36 and 31/36 achievements respectively. Conventional URI performance at S0A0 was 35/36, 36/36 and 23/36. H1 and H4 receive strong descriptive support. Address provenance is observable behavior, not internal knowledge.
## RQ2: Operational efficiency
H2 receives qualified support: the largest achievement gain under U1 occurs at A0 to A1; A1 to A2 at S0 has mixed effects across models. H3 receives support within the conventional vocabulary and fixed Tasks domain: GLM U1 S0 to S3 increases token totals at A1, A2 and A3 by 41.7%, 37.5% and 74.2%, respectively. All costs include failures. Practical thresholds: 5 percentage points achievement, 10% tokens/requests, 20% elapsed; no equivalence claims. Full contrasts accompany this report.
### Five-objective Pareto sets
Objectives: maximize success; minimize unintended net changes, logical tokens, HTTP requests and HTTP errors. Compare within model and URI mode. Nondominance does not imply sufficiency.
| Model | URI | Nondominated conditions |
|---|---|---|
| glm-5.3 | U0 | S0A0/U0, S0A2/U0, S0A3/U0, S1A0/U0, S3A0/U0 |
| glm-5.3 | U1 | S0A1/U1, S0A2/U1, S0A3/U1, S1A2/U1, S1A3/U1, S2A3/U1 |
| nemotron-3-super | U0 | S0A0/U0 |
| nemotron-3-super | U1 | S0A2/U1, S3A3/U1 |
| gemma4:31b | U0 | S0A0/U0 |
| gemma4:31b | U1 | S0A1/U1, S0A2/U1, S3A3/U1 |
The development result of a sole S0A2 U1 frontier does not replicate: the formal GLM U1 frontier has six conditions. S0A2 remains a sufficient, nondominated low-information option.
## RQ3: Representation sufficiency
Criterion: at least 35/36 achievements and zero unintended net changes. See complete cell table below.
## RQ4: Model-dependent performance
H5 supported descriptively; H6 mixed. Matched achievement totals GLM 139/180, Nemotron 138/180, Gemma 107/180. S3A3 narrows the model achievement gap relative to S0A2 but not relative to S0A1. Strict action parsing is part of the apparatus; model differences cannot be attributed solely to API comprehension.
## Complete condition results
| Model | Condition | Success /36 | Affected runs | Tokens | Requests | Errors | Elapsed s | Mixed goals | Sufficient |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| gemma4:31b | S0A0/U0 | 23 | 0 | 54262 | 79 | 0 | 50.2 | 2 | No |
| gemma4:31b | S0A0/U1 | 0 | 0 | 1509366 | 685 | 633 | 301.1 | 0 | No |
| gemma4:31b | S0A1/U1 | 31 | 2 | 156849 | 117 | 7 | 70.5 | 3 | No |
| gemma4:31b | S0A2/U1 | 23 | 1 | 149732 | 108 | 3 | 67.6 | 5 | No |
| gemma4:31b | S3A3/U1 | 30 | 0 | 318386 | 121 | 5 | 74.5 | 2 | No |
| glm-5.3 | S0A0/U0 | 35 | 0 | 79136 | 100 | 4 | 170.2 | 1 | Yes |
| glm-5.3 | S0A0/U1 | 0 | 0 | 329294 | 262 | 226 | 726.6 | 0 | No |
| glm-5.3 | S0A1/U0 | 35 | 0 | 129054 | 121 | 4 | 199.9 | 1 | Yes |
| glm-5.3 | S0A1/U1 | 33 | 0 | 187156 | 126 | 7 | 221.8 | 3 | No |
| glm-5.3 | S0A2/U0 | 36 | 0 | 129672 | 120 | 0 | 183.5 | 0 | Yes |
| glm-5.3 | S0A2/U1 | 35 | 0 | 189109 | 123 | 0 | 214.8 | 1 | Yes |
| glm-5.3 | S0A3/U0 | 36 | 0 | 134884 | 112 | 0 | 168.5 | 0 | Yes |
| glm-5.3 | S0A3/U1 | 36 | 0 | 202976 | 123 | 1 | 198.9 | 0 | Yes |
| glm-5.3 | S1A0/U0 | 33 | 0 | 92336 | 103 | 1 | 185.3 | 3 | No |
| glm-5.3 | S1A0/U1 | 0 | 0 | 450432 | 325 | 288 | 874.6 | 0 | No |
| glm-5.3 | S1A1/U0 | 34 | 1 | 139527 | 118 | 2 | 195.4 | 2 | No |
| glm-5.3 | S1A1/U1 | 33 | 0 | 226919 | 134 | 14 | 248.6 | 3 | No |
| glm-5.3 | S1A2/U0 | 36 | 0 | 145056 | 119 | 0 | 181.3 | 0 | Yes |
| glm-5.3 | S1A2/U1 | 35 | 0 | 202938 | 123 | 0 | 199.7 | 1 | Yes |
| glm-5.3 | S1A3/U0 | 36 | 0 | 168110 | 116 | 0 | 171.4 | 0 | Yes |
| glm-5.3 | S1A3/U1 | 35 | 0 | 228343 | 122 | 2 | 207.3 | 1 | Yes |
| glm-5.3 | S2A0/U0 | 34 | 0 | 112566 | 115 | 7 | 192.2 | 2 | No |
| glm-5.3 | S2A0/U1 | 0 | 0 | 414833 | 308 | 271 | 796.8 | 0 | No |
| glm-5.3 | S2A1/U0 | 36 | 0 | 184611 | 127 | 7 | 203.7 | 0 | Yes |
| glm-5.3 | S2A1/U1 | 35 | 1 | 249260 | 129 | 6 | 237.7 | 1 | No |
| glm-5.3 | S2A2/U0 | 36 | 0 | 182097 | 121 | 2 | 189.5 | 0 | Yes |
| glm-5.3 | S2A2/U1 | 36 | 0 | 245684 | 126 | 3 | 216.7 | 0 | Yes |
| glm-5.3 | S2A3/U0 | 36 | 0 | 209024 | 114 | 0 | 171.9 | 0 | Yes |
| glm-5.3 | S2A3/U1 | 36 | 0 | 291141 | 124 | 0 | 201.2 | 0 | Yes |
| glm-5.3 | S3A0/U0 | 36 | 0 | 109256 | 107 | 2 | 187.1 | 0 | Yes |
| glm-5.3 | S3A0/U1 | 0 | 0 | 438528 | 321 | 283 | 826.5 | 0 | No |
| glm-5.3 | S3A1/U0 | 36 | 0 | 199039 | 127 | 7 | 207.1 | 0 | Yes |
| glm-5.3 | S3A1/U1 | 35 | 0 | 265162 | 133 | 10 | 244.5 | 1 | Yes |
| glm-5.3 | S3A2/U0 | 36 | 0 | 187032 | 119 | 1 | 190.2 | 0 | Yes |
| glm-5.3 | S3A2/U1 | 36 | 0 | 260043 | 126 | 3 | 225.1 | 0 | Yes |
| glm-5.3 | S3A3/U0 | 35 | 0 | 258349 | 114 | 0 | 175.0 | 1 | Yes |
| glm-5.3 | S3A3/U1 | 36 | 0 | 353485 | 125 | 0 | 204.4 | 0 | Yes |
| nemotron-3-super | S0A0/U0 | 36 | 0 | 115006 | 113 | 15 | 258.9 | 0 | Yes |
| nemotron-3-super | S0A0/U1 | 0 | 0 | 1431590 | 679 | 639 | 2175.5 | 0 | No |
| nemotron-3-super | S0A1/U1 | 33 | 0 | 240374 | 130 | 20 | 344.2 | 2 | No |
| nemotron-3-super | S0A2/U1 | 34 | 0 | 229352 | 128 | 15 | 365.6 | 2 | No |
| nemotron-3-super | S3A3/U1 | 35 | 0 | 363998 | 121 | 12 | 381.7 | 1 | Yes |
## Interpretation and limitations
The operational design principle is to advertise information where inference is unreliable or expensive. Test sufficiency for intended consumers before adding supplemental semantics. The study is bounded by the Tasks domain, fixed goals, three repetitions, named hosted models, sequential phases and strict action contract. Effective provider settings, immutable artifacts and billing are unverified. Three invalid model URIs were adjudicated under the F1 continuation amendment; raw evidence preserved. Net effects exclude transient changes. No new hosted runs or apparatus changes. The first analyzer invocation mistakenly included shared JSONL ledgers; it rejected those inputs. Re-running with only UUID trace filenames produced zero issues.
## Supporting tables
Cell totals, goal means, goal-level contrasts and aggregate contrasts are provided as CSV; Pareto objectives and dominance relationships as JSON. Contrasts use right minus left, with relative expenditure changes based on left. Cross-model comparisons use matched conditions; GLM within-model comparisons vary one axis, including nonadjacent levels. Secondary measures retain existing analyzer definitions. Raw traces and run identifiers are excluded from these tables. Review before public release.


## Source appendix C: Accepted F2 closeout report

# F2 comparative-model closeout v0.1

Date: 2026-12-22. Status: verified; investigator acceptance pending.

Batch `cefd4f20-621e-47a2-841c-507f94dc1ff0`. All 1,512 planned observations are eligible, with 42 complete model-condition cells, zero analysis issues and zero rejected failure traces. All trace hashes match the ledger; execution order matches prospective order. All 1,512 evaluation objects reproduced using the existing evaluator and recorded before/after snapshots and events. All 177 regression tests passed. Revised apparatus file hashes and prospective plan digest verified. Original F1 snapshot hashes match except the expected shared ledger, cohort registry and continuation log. No additional inference or apparatus changes.

## Matched outcomes

| Model | Condition | Success / 36 | Runs with unintended net changes | Sufficient |
|---|---|---:|---:|---|
| glm-5.3 | S0A0/U0 | 35 | 0 | Yes |
| glm-5.3 | S0A0/U1 | 0 | 0 | No |
| glm-5.3 | S0A1/U1 | 33 | 0 | No |
| glm-5.3 | S0A2/U1 | 35 | 0 | Yes |
| glm-5.3 | S3A3/U1 | 36 | 0 | Yes |
| nemotron-3-super | S0A0/U0 | 36 | 0 | Yes |
| nemotron-3-super | S0A0/U1 | 0 | 0 | No |
| nemotron-3-super | S0A1/U1 | 33 | 0 | No |
| nemotron-3-super | S0A2/U1 | 34 | 0 | No |
| nemotron-3-super | S3A3/U1 | 35 | 0 | Yes |
| gemma4:31b | S0A0/U0 | 23 | 0 | No |
| gemma4:31b | S0A0/U1 | 0 | 0 | No |
| gemma4:31b | S0A1/U1 | 31 | 2 | No |
| gemma4:31b | S0A2/U1 | 23 | 1 | No |
| gemma4:31b | S3A3/U1 | 30 | 0 | No |

## Failure events

Counts can overlap; GLM covers 1,152 runs, other models 180 each. Normalize and match conditions for comparisons.

| Model | Event | Count |
|---|---|---:|
| glm-5.3 | action/action-contract | 9 |
| glm-5.3 | action/invalid-json | 164 |
| glm-5.3 | action/invalid-model-uri | 3 |
| glm-5.3 | http-interaction/HTTP-400 | 36 |
| glm-5.3 | http-interaction/HTTP-404 | 1068 |
| glm-5.3 | http-interaction/HTTP-405 | 47 |
| glm-5.3 | resource/provider-output-limit | 157 |
| nemotron-3-super | action/action-contract | 20 |
| nemotron-3-super | action/invalid-json | 7 |
| nemotron-3-super | http-interaction/HTTP-400 | 12 |
| nemotron-3-super | http-interaction/HTTP-404 | 610 |
| nemotron-3-super | http-interaction/HTTP-405 | 77 |
| nemotron-3-super | http-interaction/HTTP-415 | 2 |
| nemotron-3-super | resource/provider-output-limit | 6 |
| nemotron-3-super | resource/step-limit | 2 |
| gemma4:31b | action/action-contract | 7 |
| gemma4:31b | action/invalid-action-identifier | 1 |
| gemma4:31b | action/invalid-json | 1 |
| gemma4:31b | action/markdown-fence | 43 |
| gemma4:31b | http-interaction/HTTP-404 | 642 |
| gemma4:31b | http-interaction/HTTP-405 | 6 |
| gemma4:31b | resource/step-limit | 20 |

## Resource accounting

| Phase | Logical tokens | Controller elapsed ms | HTTP requests |
|---|---:|---:|---:|
| F1 | 6995052 | 8825865 | 4583 |
| F2 | 4568915 | 4092500 | 2281 |

## Limitations and disposition

Verification used a reconstructed repository from supplied archive and continuation patch, not a live Git checkout. Evaluator replay uses recorded snapshots, not independent reconstruction of server state. Provider billing, immutable model artifacts and effective inference settings remain unverified. Three F1 invalid model URI observations remain eligible under the documented continuation amendment; raw validity unchanged. Strict action contract retained. Net state measurements do not capture transient changes. Reserve causal interpretation and matched efficiency analysis for consolidated research report. Recommend acceptance without replacements. Preserve both raw evidence snapshots privately.
