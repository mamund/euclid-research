# EUCLID: Formal research handoff

Version 0.2 | 21 December 2026

Supersedes v0.1 as the working handoff; retain v0.1 as a historical record.

## 1. Purpose and starting point

EUCLID is an independent empirical research project investigating autonomous API consumption. Its overarching purpose is to investigate the boundaries of prior knowledge in models without supplemental domain-specific or API-specific conditioning, and the runtime information necessary to extend their effective operational capabilities. Observable operational competence is the subject of measurement; the experiments cannot directly establish the contents of a model's internal knowledge.

The philosophical foundation is the principle that software development involves creating systems for people we will never meet to help them solve problems we have not thought of. EUCLID explores the conditions under which this principle applies to autonomous consumers. The eventual deliverables are a short research paper, practical training material, a reproducible research repository and a modest public research website. Keep EUCLID independent of TRAM and GRAIL.

**Scope principle:** pursue credible, reproducible findings with proportionate rigor. Select experiments that answer the principal questions; exhaustive treatment combinations, comprehensive model benchmarking and unnecessary infrastructure expansion are outside the commitment. Document limitations and opportunities for other researchers.

**Next task:** verify repository readiness and outstanding closeout documentation, create the initial static research website, then develop and approve EUCLID Formal Experimental Protocol v0.1. Validate the formal execution path before conducting the matched U0/U1 pilot. Do not begin another general analyzer development cycle. Do not launch formal inference runs before protocol approval and preflight.

## 2. Approved research scope

Retain the existing Tasks API, twelve versioned business goals, representation matrix and URI control. Goals require actual API use to retrieve information or produce business outcomes. Discovery and comprehension are observed capabilities rather than primary goals. The API includes filtering and dedicated operations such as marking completion and updating due dates. State-dependent affordance availability, lifecycle transitions and business preconditions are excluded from this round; ordinary existence and input validation remain.

Retain the three existing primary research questions and add a fourth approved line of inquiry:

- RQ1: Runtime information dependency.
- RQ2: Operational efficiency.
- RQ3: Representation sufficiency.
- RQ4: Model-dependent performance. Proposed wording: To what extent does the choice of language model influence the effectiveness, efficiency and reliability of autonomous API consumption under equivalent experimental conditions? Exact wording remains subject to approval.

Supporting investigations cover address provenance, manufactured requests, token expenditure, payoff thresholds, semantic efficiency, optimal representation mixes and the benefits of predictable URIs. Consult the exact approved wording in `research/euclid-research-questions-v0.3.md` and the measurement rules in `research/euclid-evidence-analysis-v0.4.md` before drafting the protocol.

### Experimental variables

| Level | Semantic support | Affordance support |
|---|---|---|
| 0 | Conventional meaningful domain vocabulary, no supplemental annotations | No advertised affordances |
| 1 | Titles | Relation and target URI |
| 2 | Descriptions, including safe/unsafe affordance descriptions | Adds HTTP method |
| 3 | Formal constraints | Adds input definitions and request media type |

Levels are cumulative; the two axes vary independently. Use the repository's normative representation registry and examples for exact field definitions. U0 uses conventional predictable URIs. U1 uses per-run opaque randomized paths, except the known entry point `/`. U is a separate control, not an S/A level. Preserve business functionality, vocabulary, initial fixture, goal, evaluator and harness across treatment comparisons.

The harness is generic, programmatic and minimally conditioned. No HTTP/REST tutorial, API-specific documentation or treatment labels are supplied to the model. The model still has pretraining, instruction tuning, an execution protocol and an assigned goal; this is the operational meaning of unconditioned in EUCLID.

## 3. Development evidence and preliminary findings

The completed exploratory corpus contains 240 runs across 20 conditions: four historical U0 corners (48 runs) and the full U1 matrix (192 runs). Each condition has one observation for each of twelve goals. Overall 192 goals succeeded, with 1,113 HTTP requests and 1,834,219 logical tokens reported in the closeout review.

| Condition group | Successful goals | Observations |
|---|---:|---:|
| Historical U0, four corners | 48/48 | Conventional URI structures, including S0A0 |
| U1, all A0 levels | 0/48 | Supplemental semantics alone did not restore success |
| U1, all A1–A3 levels | 144/144 | Runtime affordances enabled successful goal completion |

S0A2 was the sole nondominated U1 treatment under the five descriptive Pareto objectives: maximize success; minimize unintended net state changes, logical tokens, HTTP requests and HTTP errors. S0A2 eliminated the observed S0A1 HTTP errors and reduced token consumption. Additional semantic annotations increased token expenditure without improving observed achievement in the successful U1 conditions. A1 success sometimes involved method information supplied by HTTP error responses (e.g. Allow); do not attribute success exclusively to the initial representation.

Candidate design principle: **Advertise operational information where inference is unreliable or expensive.** Conventional API design may function as implicit documentation for pretrained models. Runtime affordances can extend operational competence when conventional inference becomes insufficient.

These are preliminary observations, not formal causal or generalizable conclusions. The historical U0 apparatus predates the current router, the model was hosted, execution order was sequential, and there was only one observation per goal/condition. Formal replication must address these limitations. The evidence supports behavior consistent with HTTP/CRUD knowledge; it does not prove comprehensive knowledge of REST as an architectural style.

## 4. Formal readiness and repository status

FR-01 through FR-08 and FR-CLOSE were completed as a workstream. The analyzer version is `0.15-fr07`; FR-08 and FR-CLOSE are documentation-only. Reported acceptance results: 164/164 offline tests, 155/155 frozen checks (34, 94, 27), 240/240 replayed traces, zero ingestion issues, 13/13 byte-identical outputs under reversed input argument order. All previously reported treatment summary fields were preserved. Acceptance is conditional on formal execution preflight and protocol controls.

The user committed/pushed FR-CLOSE, then reported a misapplied commit and reverted. The subsequent uploaded repository archive `(5).zip` was reported intact through FR-07, with all development evidence and tests preserved. The recommended recovery was to reapply FR-08 then FR-CLOSE and inspect/stage the specific documentation files. Archive (6), reviewed on 22 December, contains FR-08 and FR-CLOSE in their intended locations. Four byte-identical duplicates remain in a nested research directory; remove only those copies. No Git tag was requested; the user explicitly declined one.

Key documents: root README, `analysis/README.md`, research questions, evidence analysis specification, representation registry/examples, reference goals/fixtures, development reports, and `research/reports/formal-readiness/` (FR reports, gap register, conformance reports). Preserve older versioned reports. Inspect actual repository files before editing; this handoff is not a substitute for normative specifications.

Working practice: Node.js ES modules, four-space indentation, descriptive source headers; user applies changed-files ZIP patches, validates locally, commits and pushes. Produce a versioned Markdown development report after each experimental batch before beginning the next. Keep raw evidence in ignored local review directories; preserve it. Do not expose credentials, raw prompts or private URI seeds in public reports. No blanket cleanup of ignored evidence.

## 5. Proposed formal studies

### Study 1: Representation dependence

Matched U0/U1 pilot at S0 using A0, A1, A2 and A3, all twelve goals. Eight conditions, 96 runs per complete repetition. Use the current routing apparatus for both URI modes. Repetition count and formal sample size are not yet approved. The pilot is intended to investigate the contribution of advertised operational information while controlling for conventional URI inference.

### Study 2: Model dependence

Compare a small selection of models on matched business goals and selected representation conditions. Investigate effectiveness, efficiency, reliability and sensitivity to URI predictability, including whether runtime affordances reduce observed performance differences. Three or four models is a planning suggestion, not an approved count. Do not automatically multiply the entire representation matrix across models. The selected goals, treatments, repetitions and comparison rules require protocol approval. Conclusions apply to the tested models and conditions.

### Shared protocol decisions

Ollama Cloud is the exclusive inference provider for this study. Open-source, open-weight and proprietary models are eligible if available through that service. Prefer identifiable model versions, reliable programmatic execution and manageable inference costs. Record provenance and uncertainty; do not assume hosted model artifacts or effective settings are independently verifiable. Cross-provider comparisons are deferred.

Protocol decisions to make before execution:

- Specify hypotheses, primary outcomes, comparison rules and practical payoff thresholds.
- Choose the reference and comparison models from Ollama Cloud and record artifact identity or provenance uncertainty; record requested inference settings and limits. Prior development used hosted glm-5.3, temperature 0, seed 42, context 65536, output limit 1024, 30 steps/requests and 300 seconds; these are historical settings, not automatically approved formal settings.
- Freeze versions and fingerprints for the harness, API, representations, goals, fixture, evaluator, prompts and analysis rules. Keep treatment metadata outside model context.
- Establish prospective planned slots, repetition identifiers and randomized execution order. Reconcile attempted, missing, rejected and valid runs externally; record run identifiers and evidence digests after execution. Define retry/interruption and invalidity policies before observing results.
- Validate isolation and formal execution end to end with a small rehearsal, including registry/plan ingestion and formal eligibility. Do not silently count rehearsal or development evidence as formal observations.
- Approve statistical uncertainty reporting and sample-size rationale; repeated goals are not automatically independent observations.

The run is the primary observational unit. Aggregate repeated observations within each goal and weight the twelve goals equally for comparisons. Include valid failures in outcome and expenditure accounting. Incomplete objective evidence must not create a Pareto advantage. Cost per achievement includes unsuccessful attempts and is undefined with zero achievements or incomplete expenditure. Retrieval evaluation uses observed responses available to the agent; mutation evaluation uses expected versus actual final business state, including unintended net changes. Claims and termination are separate from achievement. Logical tokens are input plus output; provider cache semantics and financial costs require separate verification.

Remaining limitations: formal execution has not been validated end to end; externally supplied plans cannot independently establish their creation time or detect undeclared attempts; hosted model artifact/effective inference settings remain uncertain; public-output sanitization and extra descriptive statistics are deferred. No new analyzer feature should be added unless needed for credible formal results.

## 6. Future considerations (outside current scope)

The paper should include a limitations and future research section. Preserve a reusable apparatus and evidence where practical so other researchers can extend the work. Retain these as candidate extensions, not commitments:

- Structural complexity: multiple resource types (users, notes, tasks, reviews) and relationships.
- Operational complexity: less predictable affordances such as summarize, print, share and upgrade.
- Behavioral complexity: lifecycle constraints, preconditions and state-dependent availability.
- Vocabulary familiarity: familiar versus unfamiliar domain terms.
- Broader model diversity, cross-provider comparisons, local inference and cross-domain replication beyond the bounded Ollama Cloud comparison.
- Larger-scale statistical validation, multi-API workflows, authorization and trust boundaries.
- Economic efficiency and the conditions under which supplemental semantics repay their cost.

Candidate hypothesis: as structural and operational complexity increases, established conventions may become less sufficient and explicit runtime information more valuable. A richer API could reveal semantic benefits even under U0. This is untested. Keep the current round focused on the basics; expand only if findings and interest warrant it.

## 7. Publication and communication

Keep the original Substack article as a historical record: https://mamund.substack.com/p/can-ai-agents-figure-out-apis-on

The second article, “Designing APIs for Agents You've Never Met,” is complete, queued for publication and added to the repository's `substack/` folder, as confirmed by the user on 21 December. Publication date and public URL are not yet confirmed. It retains the feasibility findings and restrained discussion of preliminary comparative observations; detailed comparative results are reserved for the research report. A short LinkedIn update was drafted with findings explicitly preliminary. Publication work is separate from the formal protocol task.

### Public research website

Create a modest static GitHub Pages site within the existing EUCLID research repository. Prefer `/docs` if compatible with the current layout and Pages configuration. Use plain HTML and CSS, initially a single page, without a build pipeline or JavaScript framework. Keep maintenance requirements low.

Cover the research overview, philosophical and historical inspiration, research questions, methodology, preliminary and eventual formal findings, publications, reproducibility resources and future research. Link to authoritative repository documents rather than duplicating technical specifications. Clearly label preliminary findings and distinguish them from formal results. Review public content for credentials, raw prompts and private URI seeds before publication. Add the second article's public link when available. The site may launch before formal research is complete.

Website creation and GitHub Pages configuration are approved deliverables, not completed work. Verify the repository layout and Pages settings before implementation.

## 8. Instructions for resuming in a new thread

Use this document as context, then inspect the latest repository and approved research specifications. FR-08/FR-CLOSE restoration is verified in archive (6). After repository verification and the initial website task, start the formal research work with a proposed experimental protocol for review, not a large inference batch. Flag methodological decisions that still require approval. Keep the work compact and focused on credible research rather than expanding the tooling.

### Agreed sequence of work

1. Complete this v0.2 handoff and retain the prior version.
2. Verify repository readiness and FR-08/FR-CLOSE restoration.
3. Create and publish the initial static research website.
4. Draft and approve Formal Experimental Protocol v0.1, including bounded study designs, model selection, repetitions and analysis rules.
5. Validate formal execution with a rehearsal; conduct the matched U0/U1 pilot and approved formal studies.
6. Publish a short research paper and develop practical design guidance and training material.

The study designs, sample sizes, model identities and formal inference settings are not yet approved. Archive (6) was inspected for documentation and duplicate-file presence; live GitHub configuration remains unverified. Preserve historical evidence and normative specifications; reconcile this handoff against them before implementation.
