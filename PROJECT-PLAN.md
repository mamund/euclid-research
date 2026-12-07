# EUCLID

**Evaluating and Understanding Consumer Legibility in Interface Design**

*Empirical research into autonomous API consumption.*

**Project plan and research notes**  
Version: 0.3 (repository baseline draft)  
Date: 2026-12-07

## 1. Purpose

Investigate how previously uninformed AI agents discover, understand, and use HTTP APIs through runtime representations, and identify API design qualities that measurably improve autonomous consumption.

**Primary research question:** What information must an API expose at runtime to support reliable, autonomous consumption by a previously uninformed agent?

The practical objective is to help API designers build interfaces that agents can recognize, understand, and use reliably with minimal external assistance.

## 2. Project commitments

- Maintain a standalone GitHub repository and independent architecture. No dependencies on GRAIL, TRAM, or previous experimental platforms.
- Use genuinely open-source language models, not merely downloadable weights. Verify eligibility and licensing before selection.
- Run experiments locally, using programmatic model interaction rather than interactive chat sessions.
- Use a generic, model-independent and domain-independent harness. Keep API interpretation and action selection in the model.
- Preserve immutable, verifiable starting conditions and strict isolation between runs.
- Establish controls and independent outcome verification.
- Pursue an early proof of feasibility while accommodating extensive later experimentation.
- Preserve positive, negative, and inconclusive results. Let evidence determine design recommendations.

## 3. Scope and definitions

Autonomous consumption means pursuing a specified goal through HTTP interactions without human assistance during a run. A cold-start agent receives an entry-point URI, goal, generic execution protocol, and experimental limits. It receives no API-specific documentation in the primary experiment.

A fresh inference context eliminates prior session history, but cannot eliminate knowledge acquired during pretraining. Learned HTTP conventions are a potential confounder.

Non-chat execution does not mean eliminating model conditioning. The goal, generic action schema, and execution protocol must be supplied to the model in a reproducible form. Any model-specific serialization or chat template used internally must be recorded.

The study concerns local language models operating through a controlled harness. Findings cannot automatically be generalized to the ChatGPT application or other commercial agent products.

## 4. Research questions and provisional hypotheses

| ID | Hypothesis | Candidate evidence |
|---|---|---|
| H1 | Runtime hypermedia improves goal completion. | Independently verified completion rate |
| H2 | Runtime hypermedia improves interaction efficiency. | Invalid requests and requests per goal |
| H3 | Runtime hypermedia improves resilience to interface changes. | Completion after controlled changes |
| H4 | Richer runtime representations reduce the model capability required for successful consumption. | Comparative performance across models |

These hypotheses remain provisional until the research charter and experimental protocol are approved. Model size is only one possible proxy for capability. The study must allow null and adverse effects.

## 5. Experimental architecture

```mermaid
flowchart TD
    S[Versioned experiment specification] --> R[Generic run controller]
    R <--> M[Replaceable model adapter and local model]
    R <--> H[Generic HTTP executor]
    H <--> A[Controlled API environment]
    B[Baseline fixture and reset adapter] --> A
    B --> R
    R --> E[Evidence recorder]
    A --> V[Independent evaluator]
    E --> V
    V --> F[Results and analysis]
```

### Component responsibilities

| Component | Responsibility |
|---|---|
| Experiment specification | Declare goal, entry point, treatment, model, baseline and limits |
| Run controller | Manage lifecycle, enforce limits, dispatch actions and terminate runs |
| Model adapter | Serialize inputs, invoke local inference, decode structured decisions |
| Context manager | Maintain within-run observations and isolate successive runs |
| HTTP executor | Execute generic requests and return status, headers, body and timing |
| Environment adapter | Restore and verify API fixtures; isolate domain-specific setup |
| Evidence recorder | Capture immutable run records inaccessible to the agent |
| Evaluator | Independently determine goal achievement and calculate metrics |

The core harness must not embed resource names, URI conventions, hypermedia parsers, business rules, or domain-specific plans. Reset and evaluation logic may be domain-specific but must remain outside the agent's accessible context. Start with sequential execution and one adapter per boundary; avoid building a plugin framework prematurely.

### Model selection

Investigate OLMo first; other candidates may be considered. No model has been selected or verified. Assess model weights, inference and training code, training data information, methodology, licenses, local hardware requirements, and structured-output capability. Use the Open Source AI Definition as a starting point and document any gaps against the project's stricter transparency requirements.

## 6. Run isolation and reproducibility

Each independent run must begin from a verified baseline:

- Frozen model artifact and tokenizer, with checksums and inference configuration.
- Fresh model context; no retained conversation, agent memory, or cross-run retrieval.
- Versioned initial conditioning, action schema, and experiment manifest.
- Restored API fixture, including relevant persistent state, clocks and generated identifiers where controllable.
- Fresh HTTP session and credentials where applicable.
- Fresh run-scoped harness state; evidence from earlier runs unavailable to the agent.
- Recorded seeds, sampling settings, inference engine, hardware and software versions.

Proposed lifecycle: load manifest; restore baseline; verify configuration and fixture; initialize context; execute bounded interaction loop; independently evaluate; archive evidence; destroy run context. Abort or mark invalid any run whose baseline cannot be verified.

Use a baseline fingerprint derived from canonicalized configuration and artifact/fixture hashes. Record the treatment separately so that matched conditions can be compared. Identical starting conditions do not guarantee deterministic inference; repeated trials measure variability.

## 7. Controls and comparative design

Use the same underlying API behavior and domain data with controlled representation variants.

| Condition | Runtime hypermedia | Prior API documentation | Timing |
|---|---|---|---|
| A | Absent | Absent | Initial control |
| C | Present | Absent | Initial treatment |
| B | Absent | Present | Later documented baseline |
| D | Present | Present | Later combined condition |

For matched comparisons, hold model, generic conditioning, goal, initial domain state, HTTP capabilities, budgets and evaluator constant. Keep the entry point meaningful in both conditions and document exactly what information is removed. Record representation length and token costs as potential explanatory variables.

Permit bounded exploratory requests in both conditions; do not prohibit guessing only to make the control fail. Record whether requests are grounded in advertised controls, conventional inference, or unsupported guesses. Restrict requests to the test environment and permitted methods. Use disposable fixtures for writes.

Later, compare conventional versus opaque URIs to examine reliance on learned conventions. Consider a deterministic hypermedia client as a separate reference baseline. Randomize or counterbalance trial order where practical. Predefine trial counts, success criteria, exclusions and analysis before comparative data collection; report uncertainty and failures.

## 8. Early win: minimal vertical slice

Start with one verified open-source model, one existing hypermedia API, one generic HTTP executor, one manifest format, one reset adapter and one independent evaluator. Add the plain-JSON control using the same underlying service.

| Experiment | Goal | Evidence |
|---|---|---|
| EXP-001 | Determine the API's purpose | Correct domain identification grounded in responses |
| EXP-002 | Identify available operations | Correct operation inventory against evaluator reference |
| EXP-003 | Retrieve a collection | Correct retrieval and reported result |
| EXP-004 | Retrieve a resource matching a condition | Correct resource selection |
| EXP-005 | Create a resource and verify its existence | Independent confirmation of intended state change |

Goal wording and fixtures will be finalized before implementation. Run a small feasibility pilot first; keep pilot results distinct from confirmatory comparisons. Repeated verified success on EXP-005 is the proposed early milestone, not proof of a general hypermedia advantage.

### Initial acceptance criteria

- [ ] Model runs locally and its open-source eligibility is verified.
- [ ] Harness contains no API-specific interpretation logic.
- [ ] Runs require no interactive chat or human intervention.
- [ ] Baseline is restored and verified before each run.
- [ ] Agent discovers operations from runtime representations.
- [ ] At least one state-changing goal succeeds repeatedly.
- [ ] Independent evaluator verifies the resulting state.
- [ ] Both initial control and treatment can be executed under matched conditions.
- [ ] Another researcher can reproduce the procedure.

Numerical thresholds and repetition counts remain open pending pilot design.

## 9. Expansion roadmap

| Phase | Focus | Output |
|---|---|---|
| 0 | Charter, hypotheses, model and environment selection | Approved protocol |
| 1 | Minimal harness and simple feasibility experiments | Working vertical slice |
| 2 | Isolation validation and repeated controlled trials | Baseline evidence |
| 3 | Representation comparisons | Evidence of effects of individual design features |
| 4 | Model comparisons | Capability and resource trade-offs |
| 5 | Complex goals and recovery | Multi-step performance evidence |
| 6 | Multiple domains and interface evolution | Generalization and resilience evidence |
| 7 | Consolidation and publication | Short paper and reproducible research package |
| 8 | Knowledge transfer | Evidence-based design guidance and training |

Phases are provisional and may overlap. Expand only as the preceding evidence warrants.

### Future experimental dimensions

- Representation richness: plain data, links, semantic relations, methods and arguments, typed constraints, state-dependent controls, actionable errors and outcome evidence.
- Agent capabilities: discovery, comprehension, navigation, manipulation, multi-step goal pursuit, recovery and adaptation.
- Environment variation: URI relocation, changed workflows, changed constraints, withdrawn affordances, implementation changes and new domains.
- Model variation: eligible models, size, inference settings, context budget and standardized conditioning.
- Controlled retention of prior experience: deferred until cold-start isolation is established.

Avoid fine-tuning, persistent memory, multi-agent coordination, specialized parsers, elaborate planners, parallel runners and graphical interfaces in the first implementation.

## 10. Evidence and evaluation

Record every attempted request, complete response, model decision, observable error, termination reason and independent outcome. Store raw records separately from derived analysis. Use sanitized synthetic data and avoid recording live secrets. Record actual model outputs and tool actions, not presumed internal reasoning.

Primary measure: independently verified goal completion. Secondary measures: HTTP request count, invalid requests, unsupported guesses, human interventions, recovery outcomes, token usage, elapsed time, local resource consumption and variation across repeated trials. Define denominators and distinguish transport failures, harness failures, model failures and domain failures. Do not treat self-reported success as verification.

Maintain a research journal, decision log, versioned protocols and evidence register. Publish negative results and limitations. Keep exploratory findings distinct from confirmatory evidence.

## 11. Proposed repository layout

Agreed repository name: `euclid-research` (local scaffold prepared). The working harness name is `euclid`; final CLI and package names are deferred until distribution. Naming clearance remains preliminary.

```text
euclid-research/
  README.md
  PROJECT-PLAN.md
  .gitignore
  research/
    charter.md
    protocol.md
    journal.md
    decisions.md
  harness/
  models/
  apis/
  experiments/
  evaluators/
  evidence/
  analysis/
  paper/
  training/
```

Create only the files needed for the current phase. Keep large model artifacts outside Git and reference verified versions and checksums. Establish an evidence retention policy and select a repository license before publication.

## 12. Intended deliverables

1. A short empirical research paper with methodology, findings, limitations and reproducible supporting evidence. Working title: *EUCLID: An Empirical Study of API Legibility for Autonomous Consumers*.
2. A reusable generic experimental harness.
3. Evidence-based API design guidance, if supported by the results.
4. A practical training program helping attendees design, implement and empirically evaluate APIs that unfamiliar AI agents can consume reliably.

Training design is explicitly deferred. Candidate design qualities (discoverability, comprehensibility, navigability, actionability, context sensitivity, recoverability, verifiability and evolvability) are research topics, not established recommendations or a universal scoring system. Curriculum and exercises should emerge from the evidence.

## 13. Next session: planning decisions

- Approve the research charter, scope and initial hypotheses.
- Select the initial API and verify the feasibility of matched representation variants and fixture resets.
- Verify model openness and local hardware suitability.
- Choose the implementation language and inference engine.
- Specify the generic action/observation protocol, baseline verification and independent evaluator.
- Define pilot goals, limits, trial counts and acceptance criteria.
- Review the local scaffold, establish the remote GitHub repository and select a license.

## 14. Current status

The EUCLID project identity and repository name are agreed. Planning remains paused pending charter review. A local repository scaffold has been prepared for review. No remote repository, harness, model, API variant or experimental result has been established. Earlier informal ChatGPT/tunnel attempts motivated the work but do not constitute validated experimental evidence. All proposed architecture, filenames, model candidates, metrics and phase boundaries remain subject to charter review.
