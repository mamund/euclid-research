# EUCLID research question registry

Version: 0.3 | Date: 2026-12-22 | Status: Scope approved; protocol and RQ4 wording pending

Repository location: `research/euclid-research-questions-v0.3.md`

## 1. Purpose and scope

EUCLID investigates the runtime information required for an agent to achieve business goals using an unfamiliar API. This registry extends the initial feasibility work to the operational economics of representation design. Questions are prospective; existing development results inform hypotheses but do not constitute confirmatory tests.

The primary outcome remains independent evaluation of business goal achievement and unintended net state changes. Agent claims and termination are separate observations. No prescribed request sequence or reporting format is required for success.

## 2. Experimental dimensions

| Axis | Levels |
|---|---|
| S: supplemental semantics | S0 conventional domain vocabulary; S1 titles; S2 descriptions; S3 formal constraints, cumulative |
| A: affordance completeness | A0 none; A1 relation and URI; A2 adds method; A3 adds input definitions and applicable request media type, cumulative |
| U: URI predictability | U0 conventional; U1 opaque, independently allocated per run |

Hold goal, fixture, business functionality, harness, evaluator and apparatus revision fixed within a controlled comparison. Hold model configuration fixed for representation comparisons; vary the selected model for RQ4 and record settings and provenance. Record model provenance and goal complexity C1–C6. Affordance cardinality is an observed response property, not a manipulated axis in this study. Method and parameter obfuscation remain deferred.

## 3. Primary research questions

The following four primary questions organize the research output. Their consolidation was approved on 2026-12-18. The supporting investigations retain the scope of the original seven questions; their identifiers change from RQ01–RQ07 to SI01–SI07 to avoid ambiguity with the primary questions.

| ID | Focus | Question | Supporting investigations |
|---|---|---|---|
| RQ1 | Runtime information dependency | How does the availability of runtime affordances affect an agent's ability to consume an unfamiliar API? | SI02; SI07 for U0/U1 contrast |
| RQ2 | Operational efficiency | How do affordance completeness and semantic richness affect the cost and effectiveness of autonomous API consumption? | SI03, SI05, SI07 |
| RQ3 | Representation sufficiency | What combination of affordance completeness and semantic richness provides sufficient runtime information for effective and efficient goal achievement? | SI04, SI06 |

| RQ4 | Model-dependent performance | To what extent does the choice of language model influence the effectiveness, efficiency and reliability of autonomous API consumption under equivalent experimental conditions? (Proposed wording.) | Matched comparisons of selected Ollama Cloud models. |

SI01 is a cross-cutting measurement validation investigation supporting the representation questions. The primary questions guide the eventual paper; the supporting investigations preserve analytical detail and may inform additional publications.

### 3.1 Supporting investigations

| ID | Question | Working hypothesis | Comparison and measurements |
|---|---|---|---|
| SI01 | Can manufactured requests be identified reproducibly? | Recorded observations permit deterministic address and interface matching, with explicit indeterminate cases. | Validate classifications against hand-labelled traces, including partial affordances, retained links and Location headers. Report agreement and coverage. |
| SI02 | Does greater affordance completeness reduce manufactured requests? | Greater completeness may reduce unsupported request construction and errors. | Adjacent A levels at fixed S/U; counts and rates of unadvertised addresses, method mismatches and input mismatches; report goal success. |
| SI03 | Does affordance support reduce token expenditure? | Discovery savings may offset representation overhead, especially under U1. | Adjacent A levels at fixed S/U; input/output tokens per attempt and per achieved goal, response bytes, failed discovery costs. |
| SI04 | Is there a payoff threshold for additional affordance detail? | Marginal gains may diminish after sufficient information is supplied for a given goal class. | Adjacent A contrasts, stratified by S/U/model/complexity; success differences, token and request differences, errors and state effects. |
| SI05 | Does supplemental semantics reduce operational costs? | Titles, descriptions or constraints may improve selection or execution enough to offset overhead. | Adjacent S levels at fixed A/U; success, requests, errors, token counts and input conformance where observable. |
| SI06 | Which S/A combinations are efficient under U1? | Multiple efficient combinations may exist, depending on goal and model. | All 16 U1 conditions; Pareto analysis of success, state effects, token and request costs; latency secondary. |
| SI07 | Do advertised affordances provide benefits when predictable unadvertised operations remain available? | U0 may show improvements in errors, selection or recovery even when baseline success is high. | A0–A3 at fixed S under U0; compare success, errors, costs and operation choices; contrast with matched U1 runs. |

## 4. Interpretation and decision criteria

- SI01 is a measurement validation question. Matching an advertised address or operation is not proof of cognitive reliance. U1 address provenance supplies stronger evidence of runtime information acquisition, subject to disclosure audit.
- SI02 concerns completeness. The relationship between number of affordances and manufactured requests can be explored descriptively, but response cardinality depends on prior agent actions and returned records. A causal cardinality experiment requires a separate controlled manipulation.
- SI03–SI05 require joint reporting of success and cost. Cheap failures must not be treated as efficient successes. A0 has no advertised operations; adherence is not applicable there, although unadvertised address counts remain meaningful.
- SI04: report adjacent-level marginal changes rather than assume a single cliff. A candidate threshold is the lowest level meeting a predeclared success and state-safety requirement for which further detail yields insufficient incremental benefit. Numerical tolerances and cost weights remain open until formal protocol approval; exploratory results may guide their selection but cannot validate them retrospectively.
- SI06: report nondominated conditions rather than choose a universal weighted score. A condition dominates another only when no worse on every selected measure and better on at least one. Use matched goal/model strata and report uncertainty in formal trials.
- SI07: repeat U0 controls using the current routing implementation before causal comparison with U1. Earlier U0 evidence is historical development evidence.

## 5. Evidence and experimental sequence

The historical sequence below is complete (240 development runs). The proposed formal pilot is S0/A0–A3/U0–U1, with twelve goals. A bounded model comparison will use selected matched conditions, exclusively through Ollama Cloud. Full matrix replication is not a commitment. Model selection, repetitions and thresholds remain pending. Broader comparisons are future research.

### Historical development plan

The existing 96 corner runs are the initial analyzer validation corpus (48 U0, 48 U1). Preserve all attempts and distinguish exploratory from formal evidence. Next, exercise S0A1/S0A2, S3A1/S3A2, all S1 and all S2 under U1 (144 runs). This is a proposed development sequence, not a randomized formal protocol. Remaining U0 cells are needed to answer SI07 across the full matrix.

Formal study design must specify repetitions, randomization/blocking, model selection, sample size, uncertainty reporting, missing-data rules and practical effect thresholds before confirmatory collection. Provider caching, model provenance and output-budget termination are recorded limitations.

## 6. Review decisions

Primary question consolidation is approved; review supporting investigation wording and scope; decide whether cardinality merits a later axis; agree on cost and safety measures; defer numerical payoff thresholds until formal design. No changes to the API, harness or evaluator are authorized by this draft.

## Revision history

- v0.3: Added RQ4 and bounded Ollama Cloud scope; preserved RQ1–RQ3 and supporting investigations.
- v0.2: Consolidated seven original questions into three primary questions and retained the original investigations as SI01–SI07. No change to experimental dimensions, goals or outcome criteria.
- v0.1: Initial draft.
