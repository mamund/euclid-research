# EUCLID

**Evaluating and Understanding Consumer Legibility in Interface Design**

*Empirical research into autonomous API consumption.*

## Research question

What information must an API expose at runtime to support reliable, autonomous consumption by a previously uninformed agent?

EUCLID investigates this question through controlled experiments with remotely hosted language models and HTTP APIs. The harness is independent of model, domain and representation. Outcomes are independently evaluated.

## Status

2026-12-23: Formal execution and consolidated analysis are complete. The formal corpus contains 1,512 observations across 42 model-condition combinations, twelve business goals and three repetitions per goal and condition. Qualification and development runs are excluded from formal estimates.

All 108 matched opaque-addressing observations without advertised affordances failed. Adding advertised relations and target URIs restored achievement to 31–33 of 36 observations per model. Findings are descriptive and bounded by the tested domain and agent architecture.

The [version 1.0 research paper](https://doi.org/10.5281/zenodo.25577014) is published on Zenodo. See the [publication index](paper/README.md) for the PDF, source and supplementary archives. See the [consolidated formal report](research/formal/reports/f3-consolidated-v0.1.md). EUCLID remains independent of GRAIL and TRAM.

## Publications and research direction

- [Designing APIs for Autonomous Consumers](https://doi.org/10.5281/zenodo.25577014) — published research report, version 1.0, December 2026. [PDF](paper/euclid-paper-v1.0.pdf) · [Zenodo record](https://zenodo.org/records/25577014).
- [Supplementary research materials](paper/supplement/README.md).

- [Research questions v0.3](research/euclid-research-questions-v0.3.md)
- [Formal research handoff v0.2](research/euclid-formal-research-handoff-v0.2.md)
- [Can AI agents figure out APIs on their own?](https://mamund.substack.com/p/can-ai-agents-figure-out-apis-on)
- [Designing APIs for Agents You've Never Met](substack/2026-12-21-designing-apis-for-agents-final.md) — queued for publication.
- [Static website source](docs/index.html) — [Live research website](https://mamund.github.io/euclid-research/).

## Research navigation

- [Formal research](research/formal/README.md): current protocol, completed studies and results.
- [Development history](research/development/README.md): exploratory findings and apparatus validation, excluded from formal estimates.

## Start here

- [Project plan](PROJECT-PLAN.md): scope, architecture and roadmap.
- [Research charter](research/charter.md): question, commitments and boundaries.
- [Experimental protocol](research/protocol.md): historical draft run procedure and controls; see the formal research index for the current protocol.
- [Model provenance policy](research/model-provenance.md): remote inference scope and validity.
- [Decision log](research/decisions.md): agreed and pending decisions.
- [Research journal](research/journal.md): chronological activity.
- [Evidence register](evidence/register.md): experimental records index.

## Running development experiments

Use Node.js 22 or later. For remote inference, follow the [Ollama Cloud setup instructions](models/README.md#ollama-cloud-development-runs), including session-based and optional persistent API key configuration, troubleshooting and a sample experiment command. Local inference remains supported.

## Offline tests

Run `npm test` from the repository root. The default suite is restricted to `test/*.test.js` and does not invoke the live provider isolation script. Invoke `scripts/test-provider-isolation.js` separately when intentionally conducting a provider experiment.

Keep working traces in `review/`, generated analysis in `analysis/output/`, and local diagnostic logs in `evidence/local/`. These directories are ignored by Git; preserve research evidence separately.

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

Experimental software: [MIT](LICENSE). Author-owned paper, figures and supplementary research materials: [CC BY 4.0](paper/LICENSE.md). Third-party materials retain their original rights.
