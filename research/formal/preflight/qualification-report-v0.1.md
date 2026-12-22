# F0 qualification report v0.1

Date: 2026-12-22. Evidence classification: preflight. Protocol v0.2.

## Purpose and execution

Qualify three hosted models under unchanged standardized conditioning and strict action parsing. Six matched goals per model, 18 prospective sequential slots. All completed in 89.58 seconds (ledger elapsed time). No formal observations were collected.

## Outcomes

| Goal | GLM-5.3 | Nemotron 3 Super | Gemma 4 31B |
|---|---|---|---|
| G02 | Pass | Pass | Fail |
| G03 | Pass | Pass | Pass |
| G04 | Pass | Pass | Pass |
| G05 | Fail | Pass | Pass |
| G09 | Pass | Pass | Fail |
| G10 | Pass | Pass | Fail |
| Total | 5/6 | 6/6 | 3/6 |

| Metric | GLM | Nemotron | Gemma |
|---|---:|---:|---:|
| Input tokens | 23244 | 22642 | 15191 |
| Output tokens | 5183 | 5999 | 1042 |
| HTTP requests | 18 | 17 | 13 |
| HTTP errors | 1 | 1 | 1 |
| Inference calls | 24 | 23 | 19 |
| Trace elapsed seconds | 33.330 | 47.167 | 8.961 |

Total logical tokens: 73,301. All three requested model identifiers were accepted. Qualification outcomes are excluded from formal estimates.

## Termination and resources

Twelve normal terminations and six malformed-action terminations. GLM G05 and Nemotron G10 produced invalid JSON; Gemma G02, G04 and G09 returned fenced JSON and G10 used an invalid action identifier. Nemotron G10 and Gemma G04 achieved their goals despite malformed termination. Four failed pursuits left state unchanged. Preserve strict parsing and existing conditioning; model-specific accommodations are deferred to separate research.

All 66 provider responses reported done=true and done_reason=stop. All recorded context checks passed. Maximum observed steps 5/30, requests 4/30, trace duration 11.707/300 seconds, estimated input tokens 12,343 (context capacity 65,536), provider input tokens 3,056, output tokens 777/1,024. No observed resource exhaustion or infrastructure failure. Provider internal resource management and effective settings remain unverified.

## Verification

The batch plan bytes match the repository plan and the SHA-256 digest in all ledger entries. All 18 planned slots have matched start/completion entries, trace manifests and terminal results. Offline replay using the existing independent evaluator and recorded events and snapshots reproduced all 18 full evaluation records. Starting snapshots match across runs; starting context digests match within goals. All runs are preflight-only. The reconstructed repository (archive 7 plus F0 patch) passed 167/167 tests. See the evidence manifest for file fingerprints. This verifies consistency of supplied records, not independent attestation of the hosted service or the original execution environment.

## Resource projection and disposition

Model-weighted extrapolation from F0 gives approximately 6.8 million logical tokens and 2.3 hours of sequential trace time for 1,512 formal runs. Retain the development-based 11.6 million token planning estimate because F0 is a limited sample. Provider billing, quotas and formal resource ceiling require separate approval.

All three models are recommended for technical qualification. Goal failure is not a technical disqualifier. No changes to parser, conditioning, resource limits or experimental protocol are proposed. Formal execution remains unauthorized pending the prospective plan, formal apparatus fingerprints, eligibility checks, sufficiency criterion and resource approval.
