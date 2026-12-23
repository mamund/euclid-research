# Designing APIs for Autonomous Consumers

*An empirical study of runtime affordances, semantic richness, and language model performance*

Mike Amundsen  
EUCLID Research Project  
Working draft v0.2 | December 2026

## Abstract

<!-- To be written after the main text. -->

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

The results establish that runtime representation design is a measurable factor in autonomous business-goal achievement under the tested conditions. Advertised affordances substantially improve achievement when predictable resource addressing is unavailable. The findings also indicate that sufficient representation information varies across models and that additional semantic richness can increase computational expenditure without a corresponding improvement in achievement.

The contribution of this research is a controlled empirical examination of API representation design as a factor in autonomous consumption. Its purpose is to help establish an evidence-based foundation for designing APIs whose consumers and eventual uses may be unknown at design time.

## 2. Background and related work

The challenge of designing networked services for unknown consumers has a long history. Much of the architectural work that shaped the World Wide Web addressed the problem of allowing independently developed software components to interact and evolve without requiring extensive coordination.

Fielding's formulation of Representational State Transfer (REST) in 2000 established hypermedia as a mechanism for directing application state transitions. Consumers select from alternatives made available through received representations, using their knowledge of standardized communication mechanisms and representation types. Fielding subsequently clarified the implications of this constraint for API design in his 2008 essay, *REST APIs Must Be Hypertext-Driven* [1, 2].

The architectural benefit of this approach is a degree of late binding between consumers and services. Decisions about resource addresses and available operations can be deferred until execution. This reduces the need to establish those details when consumer software is developed.

Earlier work by the author explored the operational characteristics of hypermedia representations through the classification of hypermedia factors (H-Factors) [3] and the design of affordance-oriented services [4]. Subsequent work examined the construction of reusable Web clients capable of interpreting hypermedia controls at runtime [5]. EUCLID extends this line of inquiry by experimentally varying the information available to autonomous language model consumers and measuring the resulting business outcomes and operational expenditure.

HTTP itself provides mechanisms for communicating operational information. Standardized request methods convey interaction semantics, while response status codes and headers can provide additional information about available operations. For example, the `Allow` response header identifies methods supported by a target resource [6]. Runtime information may therefore be acquired through several mechanisms, including responses to unsuccessful requests.

Machine-readable API descriptions provide another means of communicating service capabilities. The OpenAPI Specification defines a structured description of HTTP interfaces, including operations, parameters, and data structures [7]. The Web Linking standard establishes a model for expressing typed relationships between resources [8]. These approaches provide complementary mechanisms for making information about a service available to software consumers.

Language models introduce an interesting variation on this architectural problem. A conventional software consumer typically requires its developers to establish how particular representations and interaction mechanisms will be interpreted. A language model can attempt to infer their meaning during execution. Whether that inference produces a valid request, and whether the resulting interaction achieves the intended business goal, are matters for empirical investigation.

Recent research has examined the ability of language models to interact with external tools and APIs. API-Bank provides an executable evaluation environment for investigating tool selection, planning, and invocation [9]. ToolLLM investigates tool-use capabilities through a large collection of real-world APIs, instruction tuning, retrieval, and automated evaluation [10].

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

## 5. Results

### 5.1 Runtime information dependency

### 5.2 Operational efficiency

### 5.3 Representation sufficiency

### 5.4 Model-dependent performance

## 6. Discussion

## 7. Limitations and threats to validity

## 8. Conclusion

## References

1. Fielding, R. T. (2000). *Architectural Styles and the Design of Network-based Software Architectures*. Doctoral dissertation. https://roy.gbiv.com/pubs/dissertation/fielding_dissertation.pdf
2. Fielding, R. T. (2008). REST APIs Must Be Hypertext-Driven. https://roy.gbiv.com/untangled/2008/rest-apis-must-be-hypertext-driven
3. Amundsen, M. (2011). *Building Hypermedia APIs with HTML5 and Node: Creating Evolvable Hypermedia Applications*. O'Reilly Media.
4. Amundsen, M. (2014). APIs to Affordances: A New Paradigm for Services on the Web. In *REST: Advanced Research Topics and Practical Applications*, pp. 91–106. Springer.
5. Amundsen, M. (2017). *RESTful Web Clients: Enabling Reuse Through Hypermedia*. O'Reilly Media.
6. Fielding, R., Nottingham, M., and Reschke, J. (2022). HTTP Semantics. RFC 9110. https://www.rfc-editor.org/rfc/rfc9110.html
7. OpenAPI Initiative. (2024). OpenAPI Specification, Version 3.1.1. https://spec.openapis.org/oas/v3.1.1.html
8. Nottingham, M. (2017). Web Linking. RFC 8288. https://www.rfc-editor.org/rfc/rfc8288.html
9. Li, M., et al. (2023). API-Bank: A Comprehensive Benchmark for Tool-Augmented LLMs. https://aclanthology.org/2023.emnlp-main.187/
10. Qin, Y., et al. (2023). ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs. https://arxiv.org/abs/2307.16789

<!--
Editorial handoff — v0.2 (not publication text)

Approved central thesis:
The design of API runtime representations measurably influences the ability of language model agents to achieve business goals without supplemental API-specific or domain-specific conditioning. Advertised operational affordances are particularly valuable when conventional resource addressing is unavailable. The amount of runtime information sufficient for effective and efficient goal achievement varies across models, and additional semantic information can impose measurable computational costs.

Target: approximately 4,850 words excluding references and supplementary materials. API design research, not a general model benchmark. Lead results with matched URI and affordance contrasts. Preserve contrary findings and nonreplication. Keep development, qualification and formal evidence separate. No new experiments or statistical analyses without approval.

Status: title, thesis and outline approved. Introduction unchanged from v0.1. Section 2 incorporated with approved self-citation paragraph; references renumbered in order of appearance. Section 3 draft pending review. Next: experimental design after section 3 review. Write abstract last. Preserve approved text verbatim; compare successive versions. Keep this handoff current and remove it for publication.

Editorial principles: practitioner-led empirical research, accessible rigorous prose, experienced architect's authorial voice, intellectual humility, occasional dry humor, meaningful historical references, first person where appropriate. Peer review is not the stated goal. Maintain proportionate rigor and produce a solid independently published paper. Canonical versioned Markdown; final professional academic-style PDF for Zenodo or similar. Accurately describe review status. Final production may use BibTeX and LaTeX; prefer single-column layout. Verify bibliographic metadata, author lists, editions, chapter pagination and source claims before publication. Literature review is targeted, not systematic; more directly comparable autonomous API discovery research and earlier affordance literature remain to be examined. Numeric citations are provisional; establish stable citation keys during bibliography preparation.

Primary source: euclid-publication-handoff-v0.3(1).md, dated 22 December 2026, including accepted protocol v0.3 and F2/F3 reports. Repository sources: research/formal/protocol/euclid-formal-experimental-protocol-v0.3.md; research/formal/reports/f1-closeout-v0.1.md; research/formal/reports/f2-closeout-v0.1.md; research/formal/reports/f3-consolidated-v0.1.md; research/formal/results/. Repository state and F3 patch application not independently verified. Public site: https://mamund.github.io/euclid-research/.
-->
