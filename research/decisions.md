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

## 2026-12-17 — Reference goal evaluation

Primary evaluation concerns observed information acquisition and independently
verified business state. Completion claims and reporting accuracy are secondary;
no prescribed reporting format is required. Record exact response-set evidence
for selective retrieval separately from acquisition. Preserve original evidence
and historical pilot evaluation policies.

## 2026-12-21 — Bounded formal research and communication

- D021: Keep the study proportionate to a short research paper and practical guidance; leave broader investigations to future researchers.
- D022: Add model-dependent performance as RQ4; exact wording and matched comparison design remain pending.
- D023: Restrict current study inference to Ollama Cloud, narrowing D018. Preserve model licensing eligibility and local adapter compatibility.
- D024: Publish a modest static research website using GitHub Pages from `/docs`, subject to live configuration.
- D025: Second Substack article completed, queued and archived; public URL pending.

See [handoff v0.2](euclid-formal-research-handoff-v0.2.md) and [question registry v0.3](euclid-research-questions-v0.3.md). No formal runs before protocol approval and preflight.
