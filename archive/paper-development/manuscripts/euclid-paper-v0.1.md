# Designing APIs for Autonomous Consumers

*An empirical study of runtime affordances, semantic richness, and language model performance*

Mike Amundsen  
EUCLID Research Project  
Working draft v0.1 | December 2026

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

## 3. Research questions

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

<!--
Editorial handoff — v0.1 (not publication text)

Approved central thesis:
The design of API runtime representations measurably influences the ability of language model agents to achieve business goals without supplemental API-specific or domain-specific conditioning. Advertised operational affordances are particularly valuable when conventional resource addressing is unavailable. The amount of runtime information sufficient for effective and efficient goal achievement varies across models, and additional semantic information can impose measurable computational costs.

Target: approximately 4,850 words excluding references and supplementary materials. API design research, not a general model benchmark. Lead results with matched URI and affordance contrasts. Preserve contrary findings and nonreplication. Keep development, qualification and formal evidence separate. No new experiments or statistical analyses without approval.

Status: title, thesis and outline approved. Introduction retained verbatim from the initial draft; formal citations and explicit section-level review remain pending. Next: focused literature review and section 2, then section 3. Write abstract last. Preserve approved text verbatim; compare successive versions. Keep this handoff current and remove it for publication.

Primary source: euclid-publication-handoff-v0.3(1).md, dated 22 December 2026, including accepted protocol v0.3 and F2/F3 reports. Repository sources: research/formal/protocol/euclid-formal-experimental-protocol-v0.3.md; research/formal/reports/f1-closeout-v0.1.md; research/formal/reports/f2-closeout-v0.1.md; research/formal/reports/f3-consolidated-v0.1.md; research/formal/results/. Repository state and F3 patch application not independently verified. Public site: https://mamund.github.io/euclid-research/.
-->
