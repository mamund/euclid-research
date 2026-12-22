# EUCLID: Formal Experimental Protocol

Version 0.2 | 22 December 2026

Status: Research design agreed; formal execution conditional on preflight and resource approval.

Repository destination: `research/formal/protocol/euclid-formal-experimental-protocol-v0.2.md`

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

Report every observed unintended net state change. Relative resource differences use the comparison baseline as denominator; if zero or incomplete, report absolute differences and mark relative change undefined. Report actual differences regardless of threshold. Thresholds are engineering interpretation criteria, not significance or equivalence tests. A provisional sufficiency criterion discussed earlier is at least 95% achievement with zero observed unintended net changes; confirm this criterion explicitly before formal execution. With 36 observations per condition, achievement changes occur in increments of about 2.78 percentage points.

The run is the observational unit. Aggregate repetitions within each goal and weight the twelve goals equally. Report counts, rates, resource totals and matched goal-level differences, including variability across repetitions. If uncertainty intervals are used, resample matched goal clusters rather than treating repeated runs as independent; interpret such intervals as sensitivity to the fixed goal suite, not population-wide inference. Report missingness and avoid claims of equivalence based on small or inconclusive differences.

## 9. Preflight and execution authorization

F0: six rehearsal runs per model, representative retrieval and mutation goals across A1/A2/A3. Include both URI modes across the rehearsal plan. Verify authentication, exact model identifiers, action protocol, settings, isolation, plan ingestion, formal eligibility, evaluator and evidence integrity. Poor goal achievement alone does not disqualify a model. Technical incompatibility requires documented review, not model-specific coaching.

Estimate actual elapsed time, usage limits and cost from rehearsal. Historical 240-run corpus contained 1,834,219 logical tokens and 1,113 HTTP requests; linear projection for 1,512 formal runs is approximately 11.56 million logical tokens and 7,012 requests. These are planning estimates, not billing forecasts. Approve resource ceiling and execution plan after F0.

F1 and F2: execute only after preflight approval. Preserve valid model failures, including exhaustion of execution budgets. Verified transport or apparatus failures may be invalidated with recorded reasons and linked replacement attempts; ambiguous cases require review under the existing evidence rules. Pause on isolation failure, evidence corruption, model identity change or provider problems that undermine comparability. Preserve all attempts. Stop at the approved budget. Produce versioned batch reports before proceeding to the next batch.

F3: consolidate findings, limitations and practical guidance. No new analyzer features unless required for credible results.

## 10. Evidence classification, reporting and future research

Maintain three distinct evidence categories: development (exploratory and apparatus validation), preflight (qualification and rehearsal), and formal (prospectively planned observations satisfying formal eligibility). Only the last category contributes to formal outcome estimates. Development and preflight may inform design and document limitations, but must never be pooled with formal observations. Preserve invalid attempts and their disposition separately within their originating phase.

Use `research/formal/` as the canonical entry point for formal protocol, preflight, plans, results and reports. Use `research/development/README.md` as the index to historical materials in their existing locations. Keep shared specifications and apparatus at their current paths. Preserve historical protocol versions and existing evidence; do not relocate files merely for presentation. Label reports and public summaries by evidence category. At publication, make formal findings the primary navigation path and review historical links before any archival migration.

Version 0.2 adds this classification and navigation policy; the experimental design and execution gates are unchanged.

Publish a concise paper, methodology, source and appropriately sanitized supporting evidence. Distinguish historical development observations, rehearsal and formal results. Preserve raw evidence in ignored local review directories; do not expose credentials, raw prompts or private URI seeds. Update the public website with formal findings when reviewed.

Leave broader model benchmarking, other providers, additional domains, lifecycle complexity, unfamiliar vocabulary and cross-domain replication to future researchers. Report hosted-model provenance uncertainty, limited goal diversity, small repetition count and model selection limitations.

## 11. Approval and remaining gates

Research design, selected models, three repetitions, execution settings and practical difference thresholds were agreed in discussion on 22 December 2026. This document consolidates those decisions. Detailed scheduling, replacement accounting and rehearsal coverage are proposed operational interpretations for review. Exact model identifiers, effective settings, resource ceiling, sufficiency criterion, apparatus fingerprints and formal execution eligibility remain to be confirmed. No formal inference runs are authorized until preflight review and execution approval.

Preserve historical question registry and handoff versions; update their successor versions or index references to reflect this protocol when incorporating it into the repository. No source-code changes are authorized by this document.
