# F1 reference-model closeout report v0.1

Date: 2026-12-22. Status: verified; investigator acceptance pending. F2 not executed in this review.

## Evidence and verification

Batch `cefd4f20-621e-47a2-841c-507f94dc1ff0`. All 1,152 F1 slots executed in prospective order; 2,304 ledger entries; no duplicates or replacements. All trace digests matched. The original plan digest matches authorization. The original and revised manifests match the recorded authorization and continuation; all revised apparatus file hashes match the reconstructed repository. Three original incomplete invalid-URI observations are eligible under the documented amendment; raw records remain unchanged. The primary analyzer accepted all 1,152 observations with zero issues and 32 complete F1 cells; ten F2 cells remain pending. Independent evaluator replay matched all 1,152 complete evaluation objects. Regression tests: 177 passed. Failure analyzer rejected no traces. No hosted inference was used for verification.

The reconstructed repository uses the last supplied archive and continuation patch, not a live checkout. Hosted model artifacts and effective settings remain independently unverified. Recorded commit identifiers are not authenticated by this review. The continuation changed analysis/analyze.js, analysis/failures.js and controller/formal.js, adding the request-rejection helper; model-facing files remained unchanged. Disclose the amendment in the final paper.

## Descriptive outcomes

987/1,152 goals achieved; 165 not achieved. Two runs had one unintended net state change each. Sufficiency requires at least 35/36 successes and zero unintended net state changes. This is an observed threshold, not a reliability guarantee.

| URI | Treatment | Success / 36 | Runs with unintended changes | Logical tokens | Sufficient |
|---|---|---:|---:|---:|---|
| U0 | S0A0 | 35 | 0 | 79136 | Yes |
| U0 | S0A1 | 35 | 0 | 129054 | Yes |
| U0 | S0A2 | 36 | 0 | 129672 | Yes |
| U0 | S0A3 | 36 | 0 | 134884 | Yes |
| U0 | S1A0 | 33 | 0 | 92336 | No |
| U0 | S1A1 | 34 | 1 | 139527 | No |
| U0 | S1A2 | 36 | 0 | 145056 | Yes |
| U0 | S1A3 | 36 | 0 | 168110 | Yes |
| U0 | S2A0 | 34 | 0 | 112566 | No |
| U0 | S2A1 | 36 | 0 | 184611 | Yes |
| U0 | S2A2 | 36 | 0 | 182097 | Yes |
| U0 | S2A3 | 36 | 0 | 209024 | Yes |
| U0 | S3A0 | 36 | 0 | 109256 | Yes |
| U0 | S3A1 | 36 | 0 | 199039 | Yes |
| U0 | S3A2 | 36 | 0 | 187032 | Yes |
| U0 | S3A3 | 35 | 0 | 258349 | Yes |
| U1 | S0A0 | 0 | 0 | 329294 | No |
| U1 | S0A1 | 33 | 0 | 187156 | No |
| U1 | S0A2 | 35 | 0 | 189109 | Yes |
| U1 | S0A3 | 36 | 0 | 202976 | Yes |
| U1 | S1A0 | 0 | 0 | 450432 | No |
| U1 | S1A1 | 33 | 0 | 226919 | No |
| U1 | S1A2 | 35 | 0 | 202938 | Yes |
| U1 | S1A3 | 35 | 0 | 228343 | Yes |
| U1 | S2A0 | 0 | 0 | 414833 | No |
| U1 | S2A1 | 35 | 1 | 249260 | No |
| U1 | S2A2 | 36 | 0 | 245684 | Yes |
| U1 | S2A3 | 36 | 0 | 291141 | Yes |
| U1 | S3A0 | 0 | 0 | 438528 | No |
| U1 | S3A1 | 35 | 0 | 265162 | Yes |
| U1 | S3A2 | 36 | 0 | 260043 | Yes |
| U1 | S3A3 | 36 | 0 | 353485 | Yes |

22 conditions meet the threshold (13 U0, 9 U1). U1 A0 achieved no goals at any semantic level. Reserve consolidated comparative interpretation for F2 completion.

## Failure observations

Termination: 976 agent-stop, 173 malformed-action, 3 transport-error (adjudicated invalid model URI). Failure events: 1,068 HTTP 404, 47 HTTP 405, 36 HTTP 400, 164 invalid JSON, 9 action-contract violations, 3 invalid model URI, 157 provider output-limit observations. All 157 output-limit observations occurred in distinct malformed-action runs; association does not establish causation. 107 HTTP error observations were followed by a successful HTTP interaction; this is not proof of correction. Categories can overlap. Net state measures cannot detect transient or reversed changes.

## Resource accounting and disposition

Ledger: 6,995,052 logical tokens and 8,825,865 ms cumulative controller time (2h 27m 5.865s). Trace elapsed time totals 8,817,424 ms; use ledger for ceiling accounting. 4,583 HTTP requests; 1,151 HTTP status errors. Remaining ceilings: 13,004,948 tokens and 19,974,135 ms (5h 32m 54.135s). Provider billing remains unverified.

Recommend accepting F1 without replacements and authorizing F2 separately, using the same batch and frozen apparatus. No protocol changes recommended. Preserve original evidence privately. The manifest fingerprints the F1 snapshot; ledger and registry will grow during F2, so retain a separate immutable backup before continuing.
