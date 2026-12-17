# Decision log

## Agreed direction

| ID | Decision |
|---|---|
| D001 | EUCLID project identity; repository name euclid-research |
| D002 | Independent architecture; no GRAIL or TRAM dependency |
| D003 | Genuinely open-source models for formal baseline research and local programmatic inference; development exception in D010 |
| D004 | Generic harness, strict isolation and independent evaluation |
| D005 | Early vertical slice followed by controlled comparisons |
| D006 | Permit bounded exploration in both treatment and control |
| D007 | Paper and practical training as eventual deliverables; defer curriculum |

## Pending decisions

| ID | Decision needed |
|---|---|
| P001 | Charter and protocol approval |
| P002 | Repository license (remote created) |
| P003 | Formal model eligibility, exact checkpoint and effective inference configuration |
| P004 | Resolved by D008 |
| P005 | Initial API, matched variants and fixture reset |
| P006 | Exact action schema, fingerprint and retention; JSON Lines agreed |
| P007 | Pilot goals, budgets, repetitions and evaluation thresholds |
| P008 | Final CLI/package names and naming clearance |

Record future decisions with date, rationale, status and superseded decision where applicable.

## 2026-12-10 — Implementation decisions

| ID | Decision (agreed direction) | Rationale |
|---|---|---|
| D008 | Node.js ES modules; target zero npm dependencies | Familiar runtime and native HTTP support |
| D009 | Configurable model, provider, endpoint and inference options; Ollama HTTP first | Independent model comparisons |
| D010 | Qwen for development; OLMo candidate for formal baseline | Early feasibility without relaxing formal eligibility |
| D011 | Versioned external prompt; separate goal, entry URI and JSON inputs | Controlled conditioning and task data |
| D012 | Generic HTTP request and stop actions; JSON Lines evidence; independent Node.js evaluators | Minimal inspectable execution and verification |
| D013 | Incremental ZIPs of added/modified files only; user applies and commits locally | Preserve repository ownership and reviewability |

D010 historically clarified D003; both are superseded for initial research by D018 below. Exact schemas, model prompt serialization and formal approval remain pending.

## 2026-12-10 — Experimental contracts

| ID | Decision | Rationale |
|---|---|---|
| D014 | Separate controller metadata from harness configuration; condition never enters runner or model | Treatment-independent execution |
| D015 | Minimal baseline prompt v0.1; prompt is a configurable variable; explicit goal, entryUri, inputs | Avoid teaching API consumption strategy |
| D016 | Request and stop only; uncertainty allowed; text response bodies; malformed actions terminate without repair | Directly observable behavior |
| D017 | Consistent full-context serialization and ordered evidence events | Reproducibility |

P006 partially resolved by action schema and evidence contract; fingerprint and retention remain pending. Manifest nesting, transport details and initial budgets are implementation defaults, subject to review.

## Remote Ollama development support (2026-12-16)

Infrastructure extension: permit authenticated Ollama Cloud inference for
development runs. Preserve the existing harness, evaluator, prompt and
business API. Use a separate manifest; historical manifests remain unchanged.
Cloud provenance is explicitly unverified. Formal eligibility and remote
reproducibility require separate review. No live cloud run has been verified
by this patch.

## 2026-12-17 — Approved remote research scope

| ID | Decision | Rationale |
|---|---|---|
| D018 | Remote-only initial inference; no licensing restriction; Ollama Cloud initial provider | Operational feasibility; supersedes D003 and D010 |
| D019 | P1 artifact-identified, P2 version-identified preferred, P3 provider-selected permitted with disclosure | Separate model provenance from overall experimental reproducibility |
| D020 | Remote inference alone does not disqualify formal evidence | Preserve controlled experimental design while disclosing inference uncertainty |

See [model provenance policy](model-provenance.md). Existing development evidence remains unchanged. Formal validity implementation is pending.

## 2026-12-17 — Representation specification checkpoint

The revised cumulative S0–S3 and A0–A3 dimensions are recorded in [Representation Specification v0.1](representations/README.md). The previous semantic-only Siren treatments remain historical. The new wire layout and reference registry are proposed for review; no implementation or formal evidence is implied.

## 2026-12-17 — Goal complexity and enriched representation checkpoint

Approved C1–C6 ordinal goal complexity and increasing development order; retain G01–G12 identifiers, inputs, outcomes and fixture. See goals/README.md. Representation v0.2 extends the registry and examples to the enriched contract. Constant application/json discriminator and detailed constraint encoding are proposed implementation choices for review. No runtime changes or formal trials.
