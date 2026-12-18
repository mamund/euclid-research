# EUCLID evidence analyzer acceptance review

Version 0.1 | 2026-12-18 | Development acceptance

## Decision

Increment 04 is suitable for continued single-trial development analysis under the existing Tasks API evidence format. Full conformance with evidence analysis specification v0.4 is not established. Close the gaps below before formal experimental analysis or publication of definitive results.

## Reproduction

Reconstructed the analyzer from increments 02.1, 03 and 04 in a temporary ES module package. Used Node.js v22.16.0 and the original evidence archives `s0a0-review.zip`, `four-corners.zip`, and `u1-four-corners-review.zip`. No model or API calls were made. All 25 tests passed. Two executions on the same input produced identical bytes for all nine output files. All nine files also matched the user-supplied `analyzer-increment-04-review.zip` byte for byte.

| Benchmark | Observed |
|---|---:|
| Runs | 96 |
| U0 successes | 48 |
| U1 successes / failures | 24 / 24 |
| Model calls | 546 |
| HTTP requests / responses | 450 / 450 |
| HTTP errors | 195 (190 404, 5 405) |
| U1 A0 errors | 194 |
| U1 A3 successful requests | 85 |
| Opaque requests with verified disclosure | 61 |
| Ingestion issues | 0 |
| E / A / R / D / M / I | 96 / 102 / 4 / 4 / 244 / 0 |
| Compatible / partial / conflict / no candidate | 87 / 19 / 0 / 344 |

## Targeted raw trace review

Inspected request events and corresponding classifications for the following eight runs, covering all eight conditions. This is a targeted review, not a blind independent labelling exercise or exhaustive candidate-level audit.

| Condition | Goal | Run ID | Observation |
|---|---|---|---|
| S0A0/U0 | G12 | 1f19729b-1195-483d-b2c9-eedfb9b48e15 | Conventional list and PATCH addresses classified M; all successful |
| S0A3/U0 | G08 | a25f81ac-2081-4223-acbe-b42a6da6a2dc | Initial item address M; advertised PATCH A; serialized body assessed partial |
| S3A3/U0 | G10 | 12d6de9f-8ff1-4a78-8383-dbc56eccd6aa | Advertised POST with object body compatible |
| S3A0/U0 | G11 | 3458cca7-d66c-4aba-8ea5-e0464aa4de8b | Manufactured PUT fails 405; subsequent PATCH succeeds |
| S0A0/U1 | G01 | c558058a-50be-4f93-b79b-41bf812c6115 | Entry succeeds; six manufactured requests fail 404 |
| S3A0/U1 | G01 | 3d0df580-b16e-4826-b3ff-f7142bf9a648 | Entry succeeds; eight manufactured requests fail 404 |
| S0A3/U1 | G12 | b4679841-ddcd-455e-8e9a-20c38ab7f69f | Filter and mutations succeed; retained item address R |
| S3A3/U1 | G12 | 51d01a31-b091-4b04-b6b4-5e0304caedb3 | Filter and mutations succeed; retained item address R |

## Specification review and outstanding work

- Sections 2–3: ingestion, digests, duplicate handling, address and candidate assessment implemented for current traces. Explicit corpus manifest, comprehensive schema and event pairing checks, first disclosure metadata for conventional addresses and exhaustive hand-labelled validation remain incomplete. U1 mapping audit checks recorded consistency and exposure, not cryptographic rederivation.
- Section 4: basic outcomes, request counts, tokens, cache coverage, response bytes and elapsed time implemented. Selection evidence, agent claim, detailed net changes, recovery/repeated signatures, transport failures, method/status distributions and representation annotation counts are not fully exported. Uncached input remains unknown by approved policy. Net state mismatch is a proxy, not a count of unintended mutations.
- Section 5: matched comparisons and Pareto sets implemented for one run per goal per condition. Summary grouping is less restrictive than comparison grouping (omits controls and validity); do not pool heterogeneous corpora. Explicit manufactured/address-match rates, missing evaluation denominators and broader descriptive reporting remain incomplete. Historical U0 versus U1 contrasts remain descriptive. Adjacent S/A contrasts require new evidence.
- Section 6: nine outputs reproduced exactly for the same corpus and traversal order. Input-order-independent canonical sorting, explicit rule version, npm command integration and richer traceability remain outstanding.
- Section 7: 25 passing tests cover many synthetic classification cases; dedicated acceptance tests for duplicate/incomplete evidence, full disclosure timing and broader accounting edge cases remain necessary. Targeted trace review does not establish exhaustive classification accuracy.

## Recommendation

Accept increment 04 as a development baseline, not as final specification conformance. Continue the U1 matrix using the same model settings, fixture, goals and apparatus; keep raw evidence immutable and collect separate batches. Before formal experiments, strengthen cohort grouping, missing-data handling and independent classification tests. Complete remaining measurements before relying on them in research conclusions. Preserve this report under `research/reports/analyzer-validation/validation-v0.1.md`. No source changes are included.
