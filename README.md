# EUCLID

**Evaluating and Understanding Consumer Legibility in Interface Design**

*Empirical research into autonomous API consumption.*

## Research question

What information must an API expose at runtime to support reliable, autonomous consumption by a previously uninformed agent?

EUCLID investigates this question through controlled experiments with remotely hosted language models and HTTP APIs. The harness will remain independent of model, domain and representation. Outcomes will be independently verified.

## Status

2026-12-22: Initial development and limited analyzer readiness (FR-01–FR-08) are complete. The 240 development runs cover 16 routed U1 conditions and four historical U0 conditions. Under the tested U1 conditions, A0 achieved 0/48 goals and A1–A3 achieved 144/144; S0A2 was descriptively nondominated. These are exploratory observations, not formal treatment-effect estimates.

Analyzer acceptance is conditional on formal protocol approval and end-to-end execution preflight. The current study is restricted to Ollama Cloud and includes a bounded model comparison. The next phase is preparation of a matched S0/A0–A3/U0–U1 pilot (96 runs per repetition). No formal evidence collection has begun. EUCLID remains independent of GRAIL, TRAM and earlier experimental platforms.

See the [FR-08 acceptance review](research/reports/formal-readiness/fr-08-v0.1.md) and [current research direction](research/reports/euclid-research-progress-and-direction-v0.2.md).

## Publications and research direction

- [Research questions v0.3](research/euclid-research-questions-v0.3.md)
- [Formal research handoff v0.2](research/euclid-formal-research-handoff-v0.2.md)
- [Can AI agents figure out APIs on their own?](https://mamund.substack.com/p/can-ai-agents-figure-out-apis-on)
- [Designing APIs for Agents You've Never Met](substack/2026-12-21-designing-apis-for-agents-final.md) — queued for publication.
- [Static website source](docs/index.html) — GitHub Pages deployment pending.

## Start here

- [Project plan](PROJECT-PLAN.md): scope, architecture and roadmap.
- [Research charter](research/charter.md): question, commitments and boundaries.
- [Experimental protocol](research/protocol.md): historical draft run procedure and controls; a new formal pilot protocol is pending.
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

Pending selection. No open-source license is asserted for this scaffold. Resolve licensing before public distribution.
