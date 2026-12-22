# Model provenance and remote inference policy

2026-12-17 | Approved scope decision; formal trial procedures remain subject to approval.

Initial EUCLID research uses remote programmatic inference exclusively through Ollama Cloud (scope narrowed 2026-12-21). Cross-provider comparisons are deferred. Open-source, open-weight and proprietary models are eligible. Local inference, independently controlled artifacts and open-source-focused replication are future research. Preserve local adapter compatibility. The experimental apparatus is intended to be open-source; repository licensing remains to be resolved.

## Provenance classification

| Level | Definition |
|---|---|
| P1 — Artifact-identified | Exact model artifact identified by a digest or equivalent immutable identifier. |
| P2 — Version-identified | Explicitly named and versioned model release, without independent artifact verification. |
| P3 — Provider-selected | Provider selects the underlying model or no specific release can be established. |

Prefer P2 for initial remote trials; P3 is permitted with explicit disclosure. P1 is reserved for future artifact-controlled research. A named release qualifies for P2 only when its identity as a specific release is established; a mutable alias alone is insufficient. A P2 identifier does not guarantee immutable weights or runtime settings.

Record provider, endpoint (without credentials), requested model identifier, available release evidence, provenance level, date/time, requested inference settings, available effective settings, license classification where known, and any available artifact, runtime, template, token and cache metadata. Mark unavailable or unverified values explicitly; do not infer effective settings from requested values.

## Reproducibility and validity

Experimental reproducibility concerns the versioned apparatus, fixtures, goals, treatments, conditioning, evaluator and evidence. Inference reproducibility concerns the model and serving environment. Remote opacity limits the latter; it does not automatically invalidate the former.

Remote execution or missing artifact digest alone must not disqualify formal evidence. Formal eligibility still requires a preapproved protocol, verified controllable starting conditions, treatment verification, fresh harness context, independent evaluation, declared trial counts, exclusions and analysis. Provider-side isolation, template behavior and truncation must be assessed; disclose unobservable properties and predeclare acceptable uncertainty before collection. Do not claim verified provider isolation when unavailable. Interleave randomized treatments within short blocks, record timing and observable provider changes, and predefine handling of drift, service errors and missing metrics. Preserve failures and report exclusions separately. Do not silently retry or replace failed trials.

Current controller runs remain development-only; formal validity gates and provenance recording require implementation and tests before formal collection. Historical evidence retains its original classification. Findings apply to the tested hosted models and observed conditions.
