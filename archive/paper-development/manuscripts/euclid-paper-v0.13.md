# Designing APIs for Autonomous Consumers

*An empirical study of runtime affordances, semantic richness, and language model performance*

Mike Amundsen  
EUCLID Research Project  
Working draft v0.13 | December 2026

## Abstract

This study investigates how the design of runtime API representations influences autonomous business-goal achievement by language model consumers. The EUCLID experimental apparatus independently varies semantic richness, affordance completeness, and resource address predictability while maintaining equivalent business functionality and a fixed agent architecture.

The formal study comprises 1,512 observations involving three language models and twelve business goals. All 108 matched observations involving opaque addressing without advertised affordances failed to achieve their goals. Introducing advertised relations and target URIs restored achievement to between 86.1 and 91.7 percent across the three models. Additional semantic and operational information produced varying effects on achievement and computational expenditure.

The findings indicate that representation sufficiency depends on consumer capabilities and the information available throughout the interaction environment. The study contributes an experimental methodology and empirical foundation for evaluating API designs intended to support autonomous consumers without supplemental API-specific conditioning.

**Keywords:** API design, hypermedia, autonomous agents, runtime affordances, semantic richness, representation sufficiency, large language models.

<!-- Abstract and keywords approved. -->

## 1. Introduction

The art of software development is creating systems for people we will never meet to help them solve problems we have not thought of. This principle has particular relevance to the design of application programming interfaces (APIs), where the developers of a service may have little knowledge of its eventual consumers or the circumstances under which those consumers will operate.

The emergence of language model agents as API consumers provides an opportunity to investigate this design problem empirically. Given a business goal and an initial API entry point, an agent can attempt to discover available resources, determine applicable operations, construct requests, and evaluate responses. Its ability to accomplish these tasks depends in part on the information available during execution.

Conventional API designs provide a degree of implicit operational information. Familiar resource names, predictable URI structures, common property names, and established HTTP conventions can help consumers anticipate how an API operates. Language models may exploit these conventions when constructing requests, even in the absence of API-specific documentation. However, successful consumption under these conditions leaves open the question of how much an agent depends on familiar design conventions and how well it can operate when those conventions are unavailable.

Hypermedia offers an established architectural approach to this problem. By advertising available operations and their targets within runtime representations, a service can reduce a consumer's dependence on prior knowledge of resource addresses and interaction patterns. Additional semantic information, including titles, descriptions, and formal constraints, may further assist consumers in determining the meaning and applicability of those operations.

For language model consumers, supplying this information also has a measurable cost. Additional representation content contributes to inference token consumption. Incomplete operational information may lead to unsuccessful requests, additional inference calls, and longer execution times. These competing considerations raise a practical question for API designers: how much information should a service provide at runtime to support effective and efficient autonomous consumption?

The EUCLID research project investigates this question through controlled experiments that independently vary three characteristics of API representations:

- Semantic richness, ranging from conventional domain vocabulary to formal data constraints.
- Affordance completeness, ranging from no advertised operations to explicit operational and input definitions.
- URI predictability, ranging from conventional resource addresses to independently allocated opaque addresses.

The study examines autonomous consumption of a single business API using twelve predefined business goals and three language models. The experimental apparatus provides minimal, standardized conditioning without supplemental API-specific or domain-specific instruction. Business functionality, initial state, and evaluation criteria remain fixed across comparable experimental conditions.

The formal study comprises 1,512 observations across 42 model-condition combinations. Goal achievement is evaluated independently of the agent's reported success. Operational expenditure, repeatability, and unintended net changes to business state provide additional measures of performance.

The results establish that runtime representation design is a measurable factor in autonomous business-goal achievement under the tested conditions. Advertised affordances substantially improve achievement when predictable resource addressing is unavailable. The findings also indicate that representation sufficiency varies across models within the fixed agent architecture and that additional semantic richness can increase computational expenditure without a corresponding improvement in achievement.

The broader architectural question is one of consumer-dependent representation sufficiency: what information must the interaction environment make available for a consumer to achieve its goals? The contribution of this research is a controlled empirical examination of API representation design as a factor in autonomous consumption. Its purpose is to help establish an evidence-based foundation for designing APIs whose consumers and eventual uses may be unknown at design time.

## 2. Background and related work

The challenge of designing networked services for unknown consumers has a long history. Much of the architectural work that shaped the World Wide Web addressed the problem of allowing independently developed software components to interact and evolve without requiring extensive coordination.

Fielding's formulation of Representational State Transfer (REST) in 2000 established hypermedia as a mechanism for directing application state transitions. Consumers select from alternatives made available through received representations, using their knowledge of standardized communication mechanisms and representation types. Fielding subsequently clarified the implications of this constraint for API design in his 2008 essay, *REST APIs Must Be Hypertext-Driven* [1, 2].

The architectural benefit of this approach is a degree of late binding between consumers and services. Decisions about resource addresses and available operations can be deferred until execution. This reduces the need to establish those details when consumer software is developed.

Earlier work by the author explored the operational characteristics of hypermedia representations through the classification of hypermedia factors (H-Factors) [3] and the design of affordance-oriented services [4]. Subsequent work examined the construction of reusable Web clients capable of interpreting hypermedia controls at runtime [5]. EUCLID extends this line of inquiry by experimentally varying the information available to autonomous language model consumers and measuring the resulting business outcomes and operational expenditure.

HTTP itself provides mechanisms for communicating operational information. Standardized request methods convey interaction semantics, while response status codes and headers can provide additional information about available operations. For example, the `Allow` response header identifies methods supported by a target resource [6]. Runtime information may therefore be acquired through several mechanisms, including responses to unsuccessful requests.

Machine-readable API descriptions provide another means of communicating service capabilities. The OpenAPI Specification defines a structured description of HTTP interfaces, including operations, parameters, and data structures [7]. The Web Linking standard establishes a model for expressing typed relationships between resources [8]. These approaches provide complementary mechanisms for making information about a service available to software consumers.

Language models introduce an interesting variation on this architectural problem. A conventional software consumer typically requires its developers to establish how particular representations and interaction mechanisms will be interpreted. A language model can attempt to infer their meaning during execution. Whether that inference produces a valid request, and whether the resulting interaction achieves the intended business goal, are matters for empirical investigation.

Recent research has examined the ability of language models to interact with external tools and APIs. API-Bank provides an executable evaluation environment for investigating tool selection, planning, and invocation [9]. ToolLLM investigates tool-use capabilities through a large collection of real-world APIs, instruction tuning, retrieval, and automated evaluation [10].

Earlier work on RESTdesc combined semantic service descriptions with hyperlinks to support runtime service discovery and consumption [11]. HyperBrain subsequently demonstrated a language model client navigating hypermedia links toward a natural-language goal [12]. Related work has examined learning API functionality from demonstrations when documentation is unavailable [13]. AutomationBench, a 2026 preprint, examines cross-application REST API workflows involving endpoint discovery, business rules, and programmatic end-state evaluation [14]. These studies provide complementary perspectives on the acquisition and use of operational information.

EUCLID approaches the problem from the perspective of the API designer. By holding business functionality constant and systematically varying the information supplied through runtime representations, the experiments examine how service design influences consumer performance. This includes the effectiveness of relatively modest additions to representations and the operational expenditure associated with supplying or inferring information.

The project takes its name from Euclid, whose *Elements* demonstrates how a relatively small set of foundations can support extensive independent construction. The analogy has its limits. Language models are considerably less predictable than geometric constructions. Nevertheless, the underlying question is useful: what foundations must be provided to enable a consumer to proceed independently?

EUCLID investigates a bounded instance of that question through observable API interactions and independently evaluated business outcomes.

## 3. Research questions

The EUCLID study investigates the relationship between runtime representation design and autonomous API consumption. Four research questions guide the experimental design:

**RQ1. Runtime affordances.** How does the availability of runtime affordances affect an agent's ability to consume an unfamiliar API?

**RQ2. Operational effectiveness and efficiency.** How do affordance completeness and semantic richness affect the cost and effectiveness of autonomous API consumption?

**RQ3. Representation sufficiency.** What combination of affordance completeness and semantic richness provides sufficient runtime information for effective and efficient goal achievement?

**RQ4. Model-dependent performance.** To what extent does the choice of language model influence the effectiveness, efficiency and reliability of autonomous API consumption under equivalent experimental conditions?

Development experiments informed six hypotheses examined during the formal study.

| ID | Hypothesis |
|---|---|
| H1 | Runtime affordances improve achievement under opaque URIs. |
| H2 | Marginal operational benefits diminish after sufficient affordance information is available. |
| H3 | Supplemental semantics may add token expenditure without improving achievement for the current Tasks API. |
| H4 | Predictable URIs reduce dependency on advertised affordances. |
| H5 | Selected models differ in effectiveness, efficiency or repeatability. |
| H6 | Richer representations may narrow model performance differences. |

The study uses predefined engineering criteria to assess practical differences and representation sufficiency. These criteria support descriptive comparisons within the experimental conditions. The hypotheses are evaluated against observed outcomes, including contrary findings, without making population-wide statistical inferences.

## 4. Experimental design

The experimental design isolates characteristics of API runtime representations while holding business functionality and consumer execution mechanisms constant. Development experiments established the apparatus and informed the hypotheses. Qualification experiments verified technical compatibility. Only observations collected under the formal protocol contribute to the reported outcome estimates.

### 4.1 Business domain and goal suite

The experimental service is a task management API supporting resource retrieval, creation, modification, filtering, and dedicated business operations. The domain provides recognizable business concepts while supporting a variety of interaction requirements.

Twelve predefined business goals constitute the reference suite. Each specifies an intended outcome without prescribing the sequence of API requests required to achieve it. Table 1 gives representative goal statements verbatim; inputs and expected outcomes are defined separately in the goal registry.

Table 1. Representative business goals

| Goal | Kind | Goal statement |
|---|---|---|
| G01 | atomic | Return all tasks. |
| G05 | atomic | Mark the specified task as completed. |
| G10 | atomic | Create a task using the supplied data. |
| G11 | compound | Find the task with the supplied title and change its due date. |
| G12 | compound | Mark all incomplete tasks due before the supplied date as completed. |

The API excludes state-dependent affordance availability, mandatory lifecycle transitions, and complex business rules. Business functionality, domain vocabulary, goal definitions, and initial fixtures remain constant across comparable conditions. The complete goal suite and fixtures are available in the repository.

### 4.2 Representation variables

Three independent variables characterize the representations: semantic richness (S), affordance completeness (A), and URI predictability (U). Semantic richness describes supplemental information about meaning and constraints. Affordance completeness describes operational information available for constructing interactions. Both use cumulative levels.

Table 2. Semantic and affordance levels

| Level | Semantic richness (S) | Affordance completeness (A) |
|---|---|---|
| 0 | Conventional domain vocabulary | No advertised affordances |
| 1 | Adds titles | Relation and target URI |
| 2 | Adds descriptions | Adds HTTP method |
| 3 | Adds formal constraints | Adds input definitions and applicable request media type |

At S0, representations retain meaningful domain vocabulary. Higher levels add information without changing the underlying business concepts. Listing 1 illustrates the affordance progression at S0 using the entry-point representation. For compactness, the A1–A3 examples retain only the `createTask` affordance from the normative examples; the remaining affordances are omitted. The examples use conventional addresses (U0).

Listing 1. Affordance progression at S0 (abridged normative examples)

**S0A0/U0**

```json
{
  "type": "application/json",
  "data": {}
}
```

**S0A1/U0**

```json
{
  "type": "application/json",
  "data": {},
  "affordances": [
    {
      "rel": "createTask",
      "href": "/tasks"
    }
  ]
}
```

**S0A2/U0**

```json
{
  "type": "application/json",
  "data": {},
  "affordances": [
    {
      "rel": "createTask",
      "href": "/tasks",
      "method": "POST"
    }
  ]
}
```

**S0A3/U0**

```json
{
  "type": "application/json",
  "data": {},
  "affordances": [
    {
      "rel": "createTask",
      "href": "/tasks",
      "method": "POST",
      "inputs": [
        {
          "name": "title",
          "in": "body"
        },
        {
          "name": "description",
          "in": "body"
        },
        {
          "name": "completed",
          "in": "body"
        },
        {
          "name": "dateDue",
          "in": "body"
        }
      ],
      "mediaType": "application/json"
    }
  ]
}
```

Table 3. URI predictability levels

| Level | Description |
|---|---|
| U0 | Conventional, predictable resource addresses |
| U1 | Independently allocated opaque resource addresses |

Under U1, opaque paths are allocated independently for each run, except for the known initial entry point. The three variables produce 32 distinct representation conditions. For example, S0A2/U1 identifies conventional domain vocabulary with advertised relations, target addresses, and HTTP methods under opaque addressing.

### 4.3 Consumer execution and evaluation

The apparatus consists of a language model, generic execution harness, Tasks API, independent evaluator, and evidence collection mechanism. In this paper, consumer denotes the software interacting with the API. The agent is the particular consumer formed by the model and its surrounding execution architecture, including conditioning, action protocol, and context management. Model-dependent comparisons vary the model within that fixed architecture. Listing 2 reproduces the complete initial model input recorded for goal G08. The harness combines the static conditioning (`prompts/baseline.txt`), a JSON object containing the assigned goal, entry URI, and inputs, and a final output instruction. The static conditioning and output instruction are common across runs. Actions and responses accumulate during the run; no history is transferred between runs. Treatment identifiers remain outside the model context.

Listing 2. Initial model input for goal G08 (verbatim, 695 bytes)

```text
You will receive:

- goal: the desired outcome.
- entryUri: the initial URI.
- inputs: data supplied for accomplishing the goal.

Return one JSON action at a time, using either of these forms:

{"action":"request","method":"GET","uri":"...","headers":{},"body":null}

{"action":"stop","outcome":"success|failure|uncertain","result":"..."}

Begin at the initial URI. Examine each response before selecting your next action. Stop when the goal is achieved or you cannot proceed.

Return only the JSON action.

{"goal":"Update the description of the specified task.","entryUri":"http://127.0.0.1:8080/","inputs":{"id":"104","description":"Pay supplier invoice"}}

Return only your next JSON action.
```

This initial input was byte-identical across the three selected GLM-5.3 observations for G08 in repetition 1 (S0A0/U0, S0A0/U1, and S0A2/U1). These observations provide a running example for Section 5. The listing shows the input recorded by the harness; the provider's effective internal prompt template was not independently verified.

The model proposes actions through the action protocol. The harness validates actions, executes permitted HTTP requests, and returns responses to the model. It provides no supplemental API discovery mechanisms or model-specific request corrections. Each run begins with verified initial business state and fresh model context.

Goal achievement is determined independently of reported success. Retrieval goals are evaluated using responses available to the consumer; modification goals are evaluated by comparing expected and observed final business state. The evaluator also identifies unintended net state changes.

![Experimental apparatus](euclid-figures/figure-1-apparatus.png)

Figure 1. Conceptual data flow through the experimental apparatus. Evaluation uses recorded events and initial and final business state.

### 4.4 Experimental population and model selection

All inference was conducted through Ollama Cloud. GLM-5.3 serves as the reference model, providing continuity with development experiments. Nemotron 3 Super and Gemma 4 31B introduce architectural and scale diversity. The selected models do not constitute a representative sample of available language models.

Table 4. Formal experimental population

| Study | Models | Conditions | Goals | Repetitions | Observations |
|---|---:|---:|---:|---:|---:|
| Representation study | 1 | 32 | 12 | 3 | 1,152 |
| Additional model comparisons | 2 | 5 | 12 | 3 | 360 |
| Total | | | | | 1,512 |

Table 5. Matched model comparison conditions

| Condition | Purpose |
|---|---|
| S0A0/U0 | Conventional addressing baseline |
| S0A0/U1 | Opaque addressing baseline |
| S0A1/U1 | Advertised relations and targets |
| S0A2/U1 | Explicit HTTP methods |
| S3A3/U1 | Maximum representation information |

Reference-model observations from these five conditions are reused, producing 540 matched observations without duplicating executions. Three repetitions per goal and condition were a pragmatic budget choice, not derived from a statistical power calculation.

### 4.5 Execution controls and evidence integrity

Table 6. Requested execution settings

| Setting | Value |
|---|---:|
| Temperature | 0 |
| Inference seed | 42 |
| Context budget | 65,536 tokens |
| Output limit per inference | 1,024 tokens |
| Maximum execution steps | 30 |
| Maximum HTTP requests | 30 |
| Maximum run duration | 300 seconds |
| Concurrent runs | 1 |

Effective provider settings could not be independently verified. Run slots were established prospectively and execution order randomized within repetition blocks. Apparatus components, goals, fixtures, evaluation rules, and execution plans were fingerprinted.

Eighteen qualification runs preceded formal execution. All three models qualified using the same strict action protocol. Qualification observations are excluded from the formal corpus.

During formal execution, a continuation amendment clarified adjudication of invalid model-generated URIs. Three affected observations remained eligible under the documented amendment, with original evidence preserved.

Post-execution verification reconciled all 1,512 planned observations, verified recorded trace hashes and execution order, and reproduced evaluation results using recorded evidence and the existing evaluator. The formal corpus was accepted without replacements.

### 4.6 Outcome measures and analysis

Primary outcomes are independently evaluated business-goal achievement and unintended net changes to business state. Secondary measures include logical token consumption, inference calls, HTTP requests, HTTP errors, execution time, and observable request-address provenance. Resource expenditure includes unsuccessful attempts. Logical tokens do not necessarily correspond to provider billing.

Representation sufficiency is defined prospectively as at least 95 percent achievement with zero observed unintended net state changes in a complete eligible condition. With 36 observations per model-condition combination, this requires at least 35 successes.

Table 7. Practical difference thresholds

| Measure | Threshold |
|---|---:|
| Goal achievement | 5 percentage points |
| Logical token consumption | 10% |
| HTTP requests | 10% |
| Execution time | 20% |

These are engineering interpretation criteria, not tests of statistical significance or equivalence. The analysis aggregates repetitions within each goal and weights the twelve goals equally. Comparisons examine matched conditions and goal-level differences. A five-objective Pareto analysis identifies nondominated conditions within model and URI mode based on achievement, unintended net state changes, logical tokens, HTTP requests, and HTTP errors.

The analysis remains descriptive and restricted to the experimental domain, goal suite, representation conditions, and selected models. Complete condition results and supporting comparisons are intended to accompany the paper as supplementary materials.

## 5. Results

The formal corpus comprises 1,512 eligible observations across 42 complete model-condition combinations. Each combination contains three repetitions of twelve business goals. The results below exclude qualification and development observations. All expenditure measures include unsuccessful attempts.

### 5.1 Runtime information dependency

Table 8. Achievement under matched representation conditions (successes out of 36)

| Condition | GLM-5.3 | Nemotron 3 Super | Gemma 4 31B |
|---|---:|---:|---:|
| S0A0/U0 | 35 | 36 | 23 |
| S0A0/U1 | 0 | 0 | 0 |
| S0A1/U1 | 33 | 33 | 31 |
| S0A2/U1 | 35 | 34 | 23 |
| S3A3/U1 | 36 | 35 | 30 |

Conventional addressing supported substantial goal achievement even without advertised affordances. When resource addresses were opaque, all 108 matched S0A0 observations failed. Across the full GLM-5.3 matrix, all 144 U1 observations at A0 failed, including those with formal semantic constraints at S3.

Advertising relations and target URIs at A1 restored achievement to between 86.1 and 91.7 percent across the three models at S0. These observations provide strong descriptive support for H1 and H4. A1 does not explicitly advertise HTTP methods, although consumers may acquire method information through HTTP responses, including the `Allow` header.

![Runtime information dependency](euclid-figures/figure-2-runtime-dependency.png)

Figure 2. Achievement in three matched conditions (36 observations per model-condition combination). Source: F3 condition results.

The business goal G08 introduced in Section 4.3 provides a concrete illustration. Table 9 summarizes three recorded GLM-5.3 observations from the first repetition. Each received the same initial model input.

Table 9. Recorded request sequences for G08 (method, path, response status)

| Step | S0A0/U0 | S0A0/U1 | S0A2/U1 |
|---|---|---|---|
| 1 | GET / — 200 | GET / — 200 | GET / — 200 |
| 2 | GET /tasks/104 — 200 | GET /tasks/104 — 404 | GET [collection] — 200 |
| 3 | PATCH /tasks/104 — 200 | GET /tasks — 404 | GET [task] — 200 |
| 4 | — | GET /openapi.json — 404 | PATCH [task] — 200 |
| 5 | — | GET /api/tasks/104 — 404 | — |
| Evaluation | Success | Failure | Success |

Opaque paths are replaced with descriptive aliases in this table; request headers and bodies are omitted. Under conventional addressing, the consumer constructed a usable task URI despite receiving no advertised target at the entry point. Under opaque addressing without affordances, the consumer tried four unavailable addresses before execution terminated on a malformed action. With A2 affordances, the consumer followed advertised targets to the collection and task, then submitted the requested description change. The independent evaluator confirmed both successful modifications.

These selected observations illustrate observable differences in interaction behavior. They do not establish the internal reasoning or prior knowledge of the model, and the aggregate results remain the basis for the study's findings.

### 5.2 Operational efficiency

The largest achievement gain under opaque addressing occurred between A0 and A1. Subsequent increases in affordance completeness produced mixed effects, providing qualified support for H2.

Table 10. Operational expenditure at S0 under opaque addressing, GLM-5.3 (36 observations per condition)

| Affordance level | Successes | Logical tokens | HTTP requests | HTTP errors | Total elapsed (s) |
|---|---:|---:|---:|---:|---:|
| A0 | 0 | 329,294 | 262 | 226 | 726.6 |
| A1 | 33 | 187,156 | 126 | 7 | 221.8 |
| A2 | 35 | 189,109 | 123 | 0 | 214.8 |
| A3 | 36 | 202,976 | 123 | 1 | 198.9 |

For GLM-5.3, introducing A1 at S0 improved achievement while reducing all four expenditure measures shown. Moving from A1 to A2 eliminated HTTP errors in this cell and produced two additional successes. Moving to A3 produced one additional success with increased token consumption. These are observed cell differences; the practical thresholds in Section 4.6 govern their interpretation.

Supplemental semantic information also carries measurable expenditure. The consolidated analysis reports that moving from S0 to S3 under U1 increased GLM-5.3 logical token totals by 41.7 percent at A1, 37.5 percent at A2, and 74.2 percent at A3. At A3, both semantic endpoints achieved success in all 36 observations in their respective cells. This supports H3 within the fixed Tasks domain and conventional domain vocabulary. It does not establish that supplemental semantics would be unnecessary in other domains.

### 5.3 Representation sufficiency

The prospective sufficiency criterion requires at least 35 achievements out of 36 and zero unintended net state changes. GLM-5.3 met this criterion in thirteen conventional-addressing conditions and nine opaque-addressing conditions.

Table 11. Sufficient opaque-addressing conditions for GLM-5.3

| Semantic level | A0 | A1 | A2 | A3 |
|---|---|---|---|---|
| S0 | No | No | Yes | Yes |
| S1 | No | No | Yes | Yes |
| S2 | No | No | Yes | Yes |
| S3 | No | Yes | Yes | Yes |

![GLM-5.3 representation sufficiency](euclid-figures/figure-3-sufficiency.png)

Figure 3. Complete GLM-5.3 representation matrix, showing achievement counts and formal sufficiency classifications. Source: F3 condition results.

S0A2 is a sufficient low-information option for GLM-5.3 under opaque addressing, requiring no supplemental semantic annotations. S3A1 also meets the criterion, illustrating that sufficiency can be attained through different combinations of representation information. The S2A1 condition achieved success in 35 observations but failed the sufficiency criterion because one observation produced an unintended net state change.

The five-objective Pareto analysis identified six nondominated GLM-5.3 conditions under opaque addressing: S0A1, S0A2, S0A3, S1A2, S1A3, and S2A3. Nondominance alone does not establish sufficiency. The earlier development finding of S0A2 as the sole nondominated opaque-addressing condition did not replicate in the formal study. S0A2 nevertheless remains both sufficient and nondominated for this model and goal suite.

### 5.4 Model-dependent performance

Across the five matched conditions in Table 8, GLM-5.3 achieved the assigned goal in 139 of 180 observations, Nemotron 3 Super in 138, and Gemma 4 31B in 107. These totals describe performance over the selected conditions rather than a general ranking of language models.

Table 12. Matched opaque-addressing expenditure and unintended net changes (36 observations per cell)

| Model | Condition | Logical tokens | HTTP requests | HTTP errors | Affected runs |
|---|---|---:|---:|---:|---:|
| GLM-5.3 | S0A1 | 187,156 | 126 | 7 | 0 |
| GLM-5.3 | S0A2 | 189,109 | 123 | 0 | 0 |
| GLM-5.3 | S3A3 | 353,485 | 125 | 0 | 0 |
| Nemotron 3 Super | S0A1 | 240,374 | 130 | 20 | 0 |
| Nemotron 3 Super | S0A2 | 229,352 | 128 | 15 | 0 |
| Nemotron 3 Super | S3A3 | 363,998 | 121 | 12 | 0 |
| Gemma 4 31B | S0A1 | 156,849 | 117 | 7 | 2 |
| Gemma 4 31B | S0A2 | 149,732 | 108 | 3 | 1 |
| Gemma 4 31B | S3A3 | 318,386 | 121 | 5 | 0 |

The matched S0A2 condition was sufficient for GLM-5.3 but not for either comparative model. Nemotron met the sufficiency criterion at S3A3 under opaque addressing. Gemma met it in none of the five matched conditions. Gemma's achievement declined from 31 to 23 when explicit HTTP methods were added at S0, despite fewer HTTP errors and lower token expenditure. The richest representation restored some of that achievement and had no observed unintended net changes.

These results provide descriptive support for H5. Support for H6 is mixed: the richest representation narrowed the achievement gap across models relative to S0A2, but the gap was already smaller at S0A1. Five observations across the complete formal corpus produced unintended net state changes. Differences in compliance with the strict action protocol are also part of measured model performance, limiting attribution of these differences solely to API comprehension.

The formal results therefore demonstrate model-dependent differences in observed representation sufficiency within the tested apparatus. They do not establish a universally sufficient representation level. Complete condition results and the existing goal-level contrasts are reserved for the supplementary materials.

## 6. Discussion

### 6.1 Designing for unknown consumers

The conventional-addressing results illustrate the practical value of established API design conventions. Familiar resource names and predictable URI structures provide information that language model consumers can exploit even in the absence of advertised operational affordances.

However, this introduces an implicit dependency between the consumer and the implementation conventions of the service. The opaque-addressing experiments expose that dependency by removing the ability to construct usable resource addresses from familiar patterns.

The restoration of goal achievement through advertised affordances provides empirical support for a long-standing principle of hypermedia architecture: operational decisions can be deferred until runtime, using information supplied by the service.

This has implications for designing APIs intended to support consumers whose implementations and capabilities are unknown at design time. Runtime affordances provide a mechanism through which service providers can communicate operational possibilities without requiring every consumer to acquire implementation-specific knowledge in advance.

The experiment does not establish that opaque addressing is preferable in production APIs. Its purpose is to isolate the contribution of advertised operational information from the contribution of predictable addressing conventions.

### 6.2 The economics of runtime information

The cost of communicating operational information deserves greater attention in the design of APIs for language model consumers.

Traditional software clients can often process additional representation metadata at relatively modest computational expense. Language model consumers may repeatedly process that information as part of an expanding inference context. The resulting expenditure depends on representation size, interaction length, model behavior, and the way the consumer assembles its context.

The formal results demonstrate that supplying additional information can reduce overall expenditure when that information prevents unsuccessful interactions. The introduction of A1 under opaque addressing provides a particularly clear example.

Beyond that initial improvement, the economic benefits become less predictable. Additional semantic annotations increased logical token consumption substantially in several conditions without producing corresponding improvements in goal achievement.

These observations suggest that runtime information should be treated as an engineering resource with measurable costs and benefits. The relevant unit of evaluation is the attempted business goal, with achievement assessed alongside expenditure, including the cost of unsuccessful attempts.

For API designers, this creates an opportunity to evaluate representation design using operational evidence alongside established concerns such as expressiveness, consistency, and maintainability.

### 6.3 Representation sufficiency

API description formats have traditionally been concerned with the completeness and precision of the information they communicate. These remain important qualities. The EUCLID results introduce a complementary design consideration: sufficiency.

Representation sufficiency describes whether a consumer can achieve its goals using the information available in the interaction environment, within specified achievement and reliability requirements. Operational expenditure can then be compared among sufficient alternatives.

The GLM-5.3 results demonstrate that sufficiency can be attained through several combinations of semantic richness and affordance completeness. The existence of multiple nondominated conditions further suggests that representation design involves trade-offs whose relative importance depends on the operational priorities of the service provider and consumer.

The A1 results also illustrate the importance of considering the wider interaction environment. A representation that omits explicit HTTP methods may still support successful interaction because additional operational information can be acquired through HTTP responses, including the `Allow` header.

Representation sufficiency therefore depends on both consumer capabilities and the interaction environment as a whole. Evaluating an individual representation in isolation may overlook information available elsewhere during execution.

This suggests a practical direction for API design: establish measurable achievement and reliability requirements, evaluate candidate representations against those requirements, and examine the operational expenditure associated with each sufficient alternative.

The experimental sufficiency threshold used in this study is one example of such a requirement. Production environments will need criteria appropriate to their own business and operational risks.

### 6.4 Consumer-dependent representation sufficiency

The differences observed across the three language models complicate the search for a generally sufficient API representation.

A representation that supports reliable goal achievement for one model may produce substantially different results when consumed by another. The Gemma results also demonstrate that increasing affordance completeness does not guarantee improved performance.

This has implications for API providers who intend to support a heterogeneous population of autonomous consumers. Evaluating an interface using a single language model may provide an incomplete account of its suitability for wider consumption.

The architecture of the service can remain independent of any particular model while its representations are evaluated against a range of consumer capabilities. This is consistent with established approaches to interoperability testing, where implementations are assessed through their observable behavior under common interaction conditions.

An additional consideration is the evolution of consumer capabilities over time. As language models improve or change, the amount and form of runtime information they require may also change. Representation sufficiency should consequently be treated as an empirical and potentially revisable property.

The EUCLID apparatus provides one approach to conducting such evaluations. By separating representation design from business functionality and evaluating outcomes independently of consumer assertions, it allows API designers to investigate the contribution of their own design decisions to autonomous consumption.

Returning to the architectural principle that motivated this research, designing for people we will never meet increasingly includes designing for software consumers whose capabilities we cannot fully anticipate. Runtime affordances provide an established architectural mechanism for supporting those consumers. Empirical evaluation offers a means of determining how effectively that mechanism serves them.

## 7. Limitations and threats to validity

The EUCLID experiments were deliberately bounded to isolate the contribution of runtime representation design to autonomous API consumption. These boundaries support controlled comparison and reproducibility while limiting the extent to which the findings can be generalized.

The following considerations establish the scope within which the results should be interpreted.

### 7.1 Construct validity

The primary outcome measure in this study is business-goal achievement. An independent evaluator determines whether the required information was obtained or the intended business state was established. This provides an observable measure of effectiveness without relying on the consumer's assertion of success.

Goal achievement does not establish that a consumer developed a correct or comprehensive understanding of the API. Successful execution may result from inference, recognition of familiar patterns, or exploratory interaction. The experimental apparatus does not distinguish reliably between these mechanisms.

The reliability measures also have defined boundaries. Unintended state changes are evaluated by comparing initial and final business state. Temporary unintended changes that are subsequently reversed may escape detection by this measure. The absence of unintended net changes should therefore be interpreted as a limited indicator of operational reliability.

Logical token consumption, HTTP request counts, and trace elapsed time provide complementary measures of operational expenditure. Logical token consumption does not necessarily correspond to provider billing, and elapsed time includes the effects of remote inference and network communication. These measurements support comparisons within the experimental environment without establishing absolute production costs.

### 7.2 Internal validity

The experimental apparatus was designed to isolate representation variables while maintaining equivalent business functionality, initial state, consumer conditioning, and evaluation criteria.

The formal observations were conducted using verified starting conditions and isolated execution contexts. Evidence integrity checks and independent evaluator replay provide additional assurance that the reported outcomes correspond to the recorded interactions.

Several factors nevertheless warrant consideration.

The language models were accessed through a hosted inference provider. Although model identifiers and requested inference settings were recorded, the underlying model artifacts and effective provider-side configuration could not be independently verified. Changes in hosted infrastructure or inference behavior may have influenced individual observations.

The formal experimental phases were executed sequentially. The prospective ordering of observations within repetition blocks reduces some ordering effects, but temporal differences between phases remain a possible source of variation.

The execution harness also imposes a particular interaction protocol, including strict action parsing and finite execution budgets. Some unsuccessful observations terminated because the model produced an invalid action or exceeded an operational constraint. These outcomes characterize performance within the specified agent architecture.

A documented protocol amendment addressed the handling of invalid model-generated URIs during formal execution. Although the amendment and its application are recorded in the research materials, it introduces a qualification to the uniformity of execution conditions.

The fixed agent architecture is an important boundary of the study. Differences in observed model performance may interact with the conditioning, action protocol, and context management employed by the harness. Alternative agent architectures could produce different results using the same models and API representations.

### 7.3 External validity

The study examines a single business domain, a predefined suite of twelve goals, three language models, and a specific family of HTTP-based JSON representations.

The Tasks API was deliberately constructed to support meaningful business operations while excluding several forms of complexity commonly encountered in production systems. These include state-dependent affordance availability, mandatory lifecycle transitions, and conditional business rules.

The semantic richness experiments retain meaningful domain vocabulary throughout all conditions. Consequently, the results concerning supplemental semantic information do not establish its value when consumers encounter unfamiliar or ambiguous terminology.

The opaque-addressing conditions represent a controlled removal of URI predictability. They expose the contribution of runtime operational information but do not necessarily reflect the addressing practices or interaction patterns of typical production APIs.

Similarly, the representation levels employed in EUCLID constitute one operationalization of semantic richness and affordance completeness. Alternative representation formats, vocabulary conventions, and mechanisms for communicating operational information may produce different outcomes.

The selected language models provide evidence of variation across consumers within the tested agent architecture. They do not constitute a representative sample of the available model population.

The broader principle of consumer-dependent representation sufficiency is an architectural interpretation supported by these observations. Establishing its applicability across additional classes of consumers and interaction environments requires further investigation.

### 7.4 Conclusion validity

The formal study comprises 1,512 observations across 42 model-condition combinations. Each complete combination contains three repetitions of twelve business goals.

This design supports systematic descriptive comparison across representation conditions. The number of repetitions per goal, however, limits the precision with which individual achievement probabilities and sources of variability can be estimated.

The analysis applies equal weighting to the business goals. In production environments, goals may differ substantially in frequency, complexity, business value, and the consequences of unsuccessful execution. Alternative weighting schemes could influence assessments of operational effectiveness and efficiency.

The practical significance thresholds and representation sufficiency criteria were established before formal execution. They provide consistent evaluation rules for this study but should not be interpreted as universal acceptance criteria.

The Pareto analysis identifies nondominated representation conditions within the observed experimental population and selected performance measures. It does not establish that those conditions would remain nondominated under alternative business goals, consumer architectures, or operational priorities.

The formal analysis is descriptive. Observed differences are reported without claims of statistical significance or population-wide inference. The results provide evidence for architectural interpretation and further investigation within these boundaries.

## 8. Future research

The initial EUCLID study was designed to establish a manageable experimental foundation for investigating autonomous API consumption. Several potentially important variables were deliberately excluded from the formal experiments. The findings also raise additional questions that warrant investigation.

The following research directions extend the experimental foundation established by EUCLID.

### 8.1 Extensions to the experimental scope

**Semantic vocabulary.** The current study retains meaningful domain vocabulary across all representation conditions. Future experiments could systematically vary vocabulary familiarity, ambiguity, and specificity to investigate the contribution of supplemental semantic information when consumers cannot readily infer meaning from established terminology.

**State-dependent affordances.** The experimental API makes business operations available independently of most resource state. Introducing conditional affordance availability, lifecycle transitions, and business prerequisites would allow investigation of how consumers interpret changing operational possibilities and construct longer execution sequences.

**Business domain diversity.** Replicating the experiments across additional business domains would help establish whether the observed relationships between representation design and consumer performance persist under different data structures, operational requirements, and levels of domain complexity.

**Model and provider diversity.** Expanding the experimental population to include additional model families, inference providers, and locally hosted models would provide a broader basis for assessing model-dependent performance. Locally hosted models could also permit stronger verification of model provenance and inference configuration.

**Alternative representation and description formats.** The experimental representations constitute one approach to communicating semantic and operational information. Future experiments could investigate established hypermedia formats and supplementary API descriptions, including OpenAPI [7], Smithy [15], TypeSpec [16], and Application-Level Profile Semantics (ALPS) [17]. Such comparisons could examine the relative contributions of different descriptive mechanisms, their suitability for autonomous consumption, and the operational expenditure associated with interpreting them.

**Discoverable service metadata.** Future experiments could investigate the contribution of supplementary service information made discoverable during execution. The service description, documentation, and metadata link relations defined in RFC 8631 [18] (`service-desc`, `service-doc`, and `service-meta`) provide established mechanisms for advertising such resources. Discovery formats such as APIs.json [19] could extend this investigation to collections of related APIs and their associated resources. Experiments could examine whether consumers recognize these discovery mechanisms, determine when supplementary information is required, retrieve appropriate resources, and incorporate the resulting information into their operational decisions.

### 8.2 Questions arising from the findings

**Information sufficiency thresholds.** The formal results indicate that substantial improvements in goal achievement can occur with relatively modest additions to runtime information. Further investigation could examine finer-grained representation variations to identify sufficiency thresholds and determine how those thresholds change with consumer capabilities and business requirements.

**Distributed operational information.** The observed acquisition of operational information through HTTP response headers suggests that the entire interaction environment deserves attention. Future experiments could independently vary information supplied through representations, protocol metadata, status codes, and error responses to examine their individual and combined contributions. In particular, the use of HTTP Problem Details (RFC 9457) [20] for client error responses could support investigation into the value of structured diagnostic information. Experiments could examine whether consumers recognize the nature of a failure, identify appropriate corrective actions, and recover without unnecessary interactions. The contribution of problem type identifiers, discoverable problem documentation, and domain-specific extension members also warrants investigation.

**Agent-dependent performance.** The differences observed across models motivate further investigation into the influence of agent architecture. Systematically varying conditioning, action protocols, error recovery, and execution budgets while holding the model constant would help distinguish model-dependent behavior from agent-dependent behavior.

**Adaptive representations.** The observed costs of supplemental information suggest an opportunity to investigate progressive disclosure. Services might initially supply relatively compact representations while making additional semantic and operational information available when required. Experiments could examine whether such approaches maintain reliable goal achievement while reducing overall operational expenditure. Holding available information substantially constant while varying whether it is embedded in representations, discoverable through links, or preloaded before interaction could help isolate the effects of information placement and timing.

**Context management.** The accumulation of interaction history contributes to inference expenditure in the current apparatus. Alternative approaches to retaining, summarizing, or retrieving previously acquired operational information could be evaluated for their effects on goal achievement, reliability, and efficiency.

**Longitudinal replication.** Repeating the experiments as new generations of language models become available would help establish how consumer-dependent representation sufficiency evolves over time. Such replication could also provide evidence concerning the durability of API design decisions as consumer capabilities change.

These research directions share a broader architectural concern: determining what information an interaction environment must make available to support consumers whose capabilities and objectives cannot be fully anticipated.

The EUCLID experimental apparatus, representation classifications, and independent evaluation approach provide a starting point for such investigations. Further research may refine these classifications, identify additional variables, and establish more broadly applicable principles for autonomous API consumption.

## 9. Conclusion

This research investigated the contribution of runtime API representations to autonomous business-goal achievement by language model consumers operating without supplemental API-specific conditioning.

Across 1,512 formal observations, the experiments demonstrated that representation design materially influences consumer effectiveness and operational expenditure. Conventional addressing provided information that consumers could exploit in the absence of advertised affordances. When predictable addressing was removed, even relatively modest runtime affordances restored substantial levels of goal achievement across all three tested models.

The results also demonstrated that increasing the amount of available information does not consistently improve consumer performance. Several representation conditions satisfied the experimental achievement and reliability criteria, with differing operational costs. The comparative model results provide evidence that the effectiveness of a representation depends in part on the capabilities of its consumer within the tested agent architecture.

These findings support a broader architectural principle:

*Representation sufficiency depends on the capabilities of the consumer and the information available throughout the interaction environment.*

For API designers, this principle suggests that representation design can be evaluated empirically against business outcomes, operational expenditure, and reliability requirements. Established hypermedia mechanisms provide a foundation for communicating operational possibilities at runtime. Supplementary descriptions, protocol metadata, and diagnostic responses offer additional avenues for supporting autonomous consumption.

The EUCLID project contributes a reproducible experimental methodology, a classification of representation characteristics, and a body of formal evidence through which these architectural considerations can be investigated. Its findings are bounded by the selected business domain, models, representation formats, and agent architecture. Further investigation can extend this foundation to more diverse consumers and interaction environments.

The architectural challenge that motivated this research predates contemporary artificial intelligence: creating systems for people we will never meet to help them solve problems we have not thought of.

Autonomous software consumers give that challenge renewed practical significance. Our ability to support them will depend in part on how effectively we communicate the possibilities available within the systems we design.

## Research materials and availability

The accompanying supplementary package contains the complete formal condition results, goal-level means and contrasts, Pareto results, goal registry, representation specification, formal protocol, prospective plan, apparatus fingerprints, and a reproducibility guide. The project website is https://mamund.github.io/euclid-research/. Raw formal traces and private URI seeds are retained separately and are not included in the supplementary package. Trace elapsed time is measured between recorded run-start and run-end timestamps; controller resource accounting uses a broader timing boundary, documented in the supplementary guide. Public release of the package and source revision is subject to final investigator approval.

## References

1. Fielding, R. T. (2000). *Architectural Styles and the Design of Network-based Software Architectures*. Doctoral dissertation, University of California, Irvine. https://roy.gbiv.com/pubs/dissertation/fielding_dissertation.pdf
2. Fielding, R. T. (2008). REST APIs Must Be Hypertext-Driven. https://roy.gbiv.com/untangled/2008/rest-apis-must-be-hypertext-driven
3. Amundsen, M. (2011). *Building Hypermedia APIs with HTML5 and Node: Creating Evolvable Hypermedia Applications*. O'Reilly Media. https://www.oreilly.com/library/view/building-hypermedia-apis/9781449309497/
4. Amundsen, M. (2014). APIs to Affordances: A New Paradigm for Services on the Web. In *REST: Advanced Research Topics and Practical Applications*, pp. 91–106. Springer. https://doi.org/10.1007/978-1-4614-9299-3_6
5. Amundsen, M. (2017). *RESTful Web Clients: Enabling Reuse Through Hypermedia*. O'Reilly Media. https://www.oreilly.com/library/view/restful-web-clients/9781491921890/
6. Fielding, R., Nottingham, M., and Reschke, J. (2022). HTTP Semantics. RFC 9110. https://www.rfc-editor.org/rfc/rfc9110.html
7. OpenAPI Initiative. (2024). OpenAPI Specification, Version 3.1.1. https://spec.openapis.org/oas/v3.1.1.html
8. Nottingham, M. (2017). Web Linking. RFC 8288. https://www.rfc-editor.org/rfc/rfc8288.html
9. Li, M., Zhao, Y., Yu, B., Song, F., Li, H., Yu, H., Li, Z., Huang, F., and Li, Y. (2023). API-Bank: A Comprehensive Benchmark for Tool-Augmented LLMs. In *Proceedings of EMNLP 2023*, pp. 3102–3116. https://doi.org/10.18653/v1/2023.emnlp-main.187
10. Qin, Y., et al. (2024). ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs. *International Conference on Learning Representations (ICLR 2024)*. https://openreview.net/forum?id=dHng2O0Jjr
11. Verborgh, R., Steiner, T., Van Deursen, D., Van de Walle, R., and Gabarró Vallés, J. (2011). Efficient Runtime Service Discovery and Consumption with Hyperlinked RESTdesc. In *7th International Conference on Next Generation Web Services Practices*, pp. 373–379. https://doi.org/10.1109/NWeSP.2011.6088208
12. Vachtsevanou, D., Lemee, J., Rot, R., Mayer, S., Ciortea, A., and Ramanathan, G. (2023). HyperBrain: Human-inspired Hypermedia Guidance using a Large Language Model. In *Proceedings of the 34th ACM Conference on Hypertext and Social Media*. https://doi.org/10.1145/3603163.3609077
13. Patel, B., Jagmohan, A., and Vempaty, A. (2025). Learning of API Functionality from In-Context Demonstrations for Tool-based Agents. *Findings of EMNLP 2025*. https://aclanthology.org/2025.findings-emnlp.994/
14. Shepard, D., and Salimans, R. (2026). AutomationBench. arXiv preprint 2604.18934. https://arxiv.org/abs/2604.18934
15. Smithy Project. (n.d.). *Smithy 2.0 Specification*. https://smithy.io/2.0/spec/index.html
16. TypeSpec Project. (n.d.). *TypeSpec Documentation*. https://typespec.io/docs/
17. ALPS Project. (n.d.). *Application-Level Profile Semantics (ALPS): Specifications*. https://alps.io/spec/
18. Wilde, E. (2019). Link Relation Types for Web Services. RFC 8631. https://www.rfc-editor.org/rfc/rfc8631.html
19. APIs.json Project. (n.d.). *APIs.json*. https://apisjson.org/
20. Nottingham, M., Wilde, E., and Dalal, S. (2023). Problem Details for HTTP APIs. RFC 9457. https://www.rfc-editor.org/rfc/rfc9457.html

<!--
Editorial handoff — v0.13 (not publication text)

Approved central thesis:
The design of API runtime representations measurably influences the ability of language model agents to achieve business goals without supplemental API-specific or domain-specific conditioning. Advertised operational affordances are particularly valuable when conventional resource addressing is unavailable. The amount of runtime information sufficient for effective and efficient goal achievement varies across models, and additional semantic information can impose measurable computational costs.

Original target: approximately 4,850 words excluding references and supplementary materials; revisit length after completing the expanded nine-section manuscript. API design research, not a general model benchmark. Lead results with matched URI and affordance contrasts. Preserve contrary findings and nonreplication. Keep development, qualification and formal evidence separate. No new experiments or statistical analyses without approval.

Status: title, thesis and outline approved. Introduction unchanged from v0.1. Section 2 incorporated with approved self-citation paragraph; references renumbered in order of appearance. Section 3 approved. Section 4 approved, including complete initial model input for G08. Section 5 approved. Section 6 approved and incorporated verbatim. New Section 8 (Future research) approved in outline; distinguish deliberately deferred scope extensions from questions arising from findings. Research directions are opportunities, not commitments. Section 7 approved and incorporated verbatim. Sections 8 and 9 approved and incorporated. Abstract and keywords approved. Coordinated editorial pass completed in v0.9; bibliography and targeted related-work review completed at initial source-metadata level in v0.10; evidence and numerical consistency audit completed in v0.11 for recorded aggregate metrics and manuscript results; see audit report. Figures completed in v0.12. Supplementary review package assembled in v0.13; timing boundaries documented. Next: final bibliography normalization, release metadata and PDF preparation. Final bibliographic normalization (including full author lists where required, precise edition subtitles, and versioned project documentation where appropriate) remains a production task. Terminology aligned in v0.9; Section 6.4 renamed. Preserve formal research questions and protocol, approved abstract, and recorded examples. Compare successive versions. Keep this handoff current and remove it for publication.

Editorial principles: practitioner-led empirical research, accessible rigorous prose, experienced architect's authorial voice, intellectual humility, occasional dry humor, meaningful historical references, first person where appropriate. Peer review is not the stated goal. Maintain proportionate rigor and produce a solid independently published paper. Canonical versioned Markdown; final professional academic-style PDF for Zenodo or similar. Accurately describe review status. Final production may use BibTeX and LaTeX; prefer single-column layout. Verify bibliographic metadata, author lists, editions, chapter pagination and source claims before publication. Literature review is targeted, not systematic; more directly comparable autonomous API discovery research and earlier affordance literature remain to be examined. Numeric citations are provisional; establish stable citation keys during bibliography preparation.

Primary source: euclid-publication-handoff-v0.3(1).md, dated 22 December 2026, including accepted protocol v0.3 and F2/F3 reports. Repository sources: research/formal/protocol/euclid-formal-experimental-protocol-v0.3.md; research/formal/reports/f1-closeout-v0.1.md; research/formal/reports/f2-closeout-v0.1.md; research/formal/reports/f3-consolidated-v0.1.md; research/formal/results/. Supplied repository snapshot 20261223-153444 contains F3 report. Prompt, representation examples and goals match SHA-256 entries in apparatus-v0.1.json (internal version 0.2). Remote repository state not verified. Figures 1–3 incorporated in v0.12; PNG and SVG assets supplied separately; Section 4 prose condensed from discussion draft. Formal evidence ZIP inspected for G08 initial input; byte equality verified across three selected GLM-5.3 repetition-1 traces. Section 5 includes sanitized G08 request sequences; no new inference or full integrity audit performed. Public site: https://mamund.github.io/euclid-research/.
-->
