# Research roadmap

2026-12-11 | Proposed priorities after EUCLID-013.

## Next implementation checkpoint (proposed EUCLID-014)

- Validate between-run provider reset and cache isolation; record reset and initial cache evidence.
- Add independent representation verification and explicit treatment configuration for new trials.
- Display experiment ID, model and verified semantic level in progress and summary output.
- Preserve treatment-independent harness behavior and existing raw evidence. Add regression tests for each integrity change.

## Before formal experiments

- Resolve exact tokenizer, effective template and truncation verification.
- Establish practical inference for a genuinely open-source model; local OLMo CPU runs encountered context, latency and malformed-output limitations. Evaluate hosted or GPU execution without relaxing provenance requirements.
- Implement balanced repeated trials, recorded randomization, immutable manifests and offline process metrics.
- Approve protocol, sample size, exclusions and analysis before formal collection.

## Research sequence

1. Replicate EXP-004 S0–S3 under consistent conditions.
2. Extend to other goals, including entry-led discovery and state-changing actions; retain separate outcome and process measures.
3. Investigate opaque URI controls and broader hypermedia/documentation conditions from protocol.md.
4. Investigate consumer-driven interface design: advertised title search, naming and placement of affordances. Keep capability changes separate from semantic enrichment.
5. Evaluate model and representation generality, then prepare the research paper and training program using reproducible examples.

All items pending. EUCLID-013 is documentation and analysis only. EUCLID remains independent of TRAM and GRAIL.
