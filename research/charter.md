# Research charter

Status: draft for approval | 2026-12-07

## Purpose

Determine which runtime API information supports reliable autonomous consumption by unfamiliar language-model agents. Produce empirical findings and, where justified, practical design guidance.

## Primary question

What information must an API expose at runtime to support reliable, autonomous consumption by a previously uninformed agent?

## Commitments

- Standalone project and generic harness, independent of prior platforms.
- Remote programmatic inference for initial research, without model licensing restrictions; prefer version-identified releases. See [model provenance policy](model-provenance.md). Local and artifact-controlled inference are future research.
- Cold-start context containing only generic execution instructions, goal, entry point, supplied task inputs and limits in undocumented conditions.
- Verified baseline restoration and isolation for each run.
- Matched controls, bounded exploration and independent evaluation.
- Preserve negative and inconclusive findings; distinguish pilot from confirmatory evidence.

## Provisional hypotheses

H1: Runtime hypermedia improves goal completion.
H2: Runtime hypermedia improves interaction efficiency.
H3: Runtime hypermedia improves resilience to interface changes.
H4: Richer runtime representations reduce the model capability required for successful consumption.

All remain subject to operational definitions and testing. Pretraining knowledge and representation length are potential confounders.

## Scope

Begin with HTTP, one model and one controlled API. Expand only after feasibility and isolation are demonstrated. No fine-tuning, persistent memory, specialized interpretation, or multi-agent execution in the first phase.

## Deliverables

Reproducible research package, generic harness, short empirical paper and evidence-supported guidance. Training development follows research findings.

## Approval

Pending review. See the project plan for full scope and roadmap.
