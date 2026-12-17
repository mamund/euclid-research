# EUCLID

**Evaluating and Understanding Consumer Legibility in Interface Design**

*Empirical research into autonomous API consumption.*

## Research question

What information must an API expose at runtime to support reliable, autonomous consumption by a previously uninformed agent?

EUCLID investigates this question through controlled experiments with remotely hosted language models and HTTP APIs. The harness will remain independent of model, domain and representation. Outcomes will be independently verified.

## Status

2026-12-17: local and remote development infrastructure is operational; a remote EXP-005 run achieved independently verified success. Formal trials remain pending. The charter and protocol are drafts for review. This project is independent of GRAIL, TRAM and earlier experimental platforms.

## Start here

- [Project plan](PROJECT-PLAN.md): scope, architecture and roadmap.
- [Research charter](research/charter.md): question, commitments and boundaries.
- [Experimental protocol](research/protocol.md): proposed run procedure and controls.
- [Model provenance policy](research/model-provenance.md): remote inference scope and validity.
- [Decision log](research/decisions.md): agreed and pending decisions.
- [Research journal](research/journal.md): chronological activity.
- [Evidence register](evidence/register.md): experimental records index.

## Running development experiments

Use Node.js 22 or later. For remote inference, follow the [Ollama Cloud setup instructions](models/README.md#ollama-cloud-development-runs), including session-based and optional persistent API key configuration, troubleshooting and a sample experiment command. Local inference remains supported.

## Repository organization

| Directory | Responsibility |
|---|---|
| research | Research governance and methodology |
| harness | Generic experimental execution |
| models | Model eligibility and inference adapters |
| apis | Controlled services, fixtures and reset adapters |
| experiments | Declarative experimental specifications |
| evaluators | Independent outcome verification |
| evidence | Run records and provenance |
| analysis | Derived results and reproducible analysis |
| paper | Research publication |
| training | Future evidence-based training |

## License

Pending selection. No open-source license is asserted for this scaffold. Resolve licensing before public distribution.
