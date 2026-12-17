# Research roadmap

2026-12-17 | Updated remote inference priorities.

## Next implementation checkpoint (proposed EUCLID-014)

- Assess observable provider reset and cache isolation; record evidence and disclose unavailable controls.
- Add independent representation verification and explicit treatment configuration for new trials.
- Display experiment ID, model and verified semantic level in progress and summary output.
- Preserve treatment-independent harness behavior and existing raw evidence. Add regression tests for each integrity change.

## Before formal experiments

- Assess tokenizer, effective template and truncation verification; predeclare acceptable uncertainty.
- Select remote version-identified models and implement formal validity gates under the [model provenance policy](model-provenance.md). Remote development inference has succeeded. Local and artifact-controlled replication are future research.
- Implement balanced repeated trials, recorded randomization, immutable manifests and offline process metrics.
- Approve protocol, sample size, exclusions and analysis before formal collection.

## Research sequence

1. Replicate EXP-004 S0–S3 under consistent conditions.
2. Extend to other goals, including entry-led discovery and state-changing actions; retain separate outcome and process measures.
3. Investigate opaque URI controls and broader hypermedia/documentation conditions from protocol.md.
4. Investigate consumer-driven interface design: advertised title search, naming and placement of affordances. Keep capability changes separate from semantic enrichment.
5. Evaluate model and representation generality, then prepare the research paper and training program using reproducible examples.

Formal research items remain pending. Remote development infrastructure is operational. EUCLID remains independent of TRAM and GRAIL.
