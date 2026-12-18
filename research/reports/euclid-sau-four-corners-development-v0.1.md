# EUCLID: Four-corner development report — URI predictability

Version: 0.1  
Date: 2026-12-18  
Classification: Development evidence; comparative feasibility  
Companion: `four-corners-development-v0.1.md` (original U0 series)

## Executive summary

The introduction of URI predictability (U) provides experimental discrimination absent from the original four-corner study. Across 96 development runs, all 48 conventional-URI (U0) runs achieved their goals. Under opaque URIs (U1), all 24 runs with complete advertised affordances (A3) succeeded and all 24 runs without advertised affordances (A0) failed. This pattern held across twelve reference goals and six complexity levels, at both semantic extremes (S0 and S3).

All 61 requests to opaque addresses were preceded by disclosure of those addresses in runtime HTTP responses and contained the addresses in the immediately preceding model input. This supports runtime address acquisition under the tested conditions. Supplemental semantics did not improve observed goal achievement at either affordance extreme. S0A3/U1 consumed fewer reported tokens than S3A3/U1, while both achieved every goal.

These results motivate intermediate-level experiments. They are exploratory observations from one hosted model and one run per goal per condition, not reliability estimates or proof of general causal effects.

## 1. Research question and apparatus

Earlier U0 results raised a question: could models achieve goals by exploiting familiar API conventions even when affordances were absent or ignored? U1 removes predictable resource paths while preserving business functionality and the S/A representation design. The research question is whether agents can acquire otherwise unavailable operational information from runtime representations.

| Axis | Levels examined | Meaning |
|---|---|---|
| S | S0, S3 | Conventional domain vocabulary versus full supplemental semantic annotations |
| A | A0, A3 | No advertised affordances versus complete relation, URI, method and input definitions |
| U | U0, U1 | Conventional versus opaque URI paths |

The full design has 32 possible conditions (4 × 4 × 2); this report covers eight corners. U1 retains `/` as the supplied entry point and maps non-entry canonical paths to `/r/` followed by 128 bits derived using HMAC-SHA256 with a fresh 256-bit key per server instance. Shared paths remain shared across methods. Methods, query names, request properties, domain vocabulary, fixture, business operations and evaluator are unchanged by design. Conventional aliases are rejected. Mapping keys are controller evidence; created resources receive opaque addresses, including in Location headers. See `research/uri-predictability.md` v0.1.

## 2. Evidence and configuration

The U0 series is historical development evidence from December 17, preceding the routing implementation. U1 runs were collected December 18. The comparison is therefore between sequential series, not a randomized concurrent experiment. The earlier S3A3 series with a smaller context budget is excluded.

All 96 records share identical recorded model configuration and specification digests. Requested model: glm-5.3, Ollama Cloud, temperature 0, seed 42, num_ctx 65536, num_predict 1024, raw false. The reference limits are 30 steps, 30 requests and 300 seconds. Hosted artifact, effective settings and runtime version remain unverified. The generic harness supplies the goal, inputs, entry URI and action protocol; experimental treatment and mapping metadata are outside model context by design.

Retrieval success measures acquisition of expected information and state preservation. Mutation success measures expected final business state. Claims and termination are separate observations. Each condition contains one run for each goal G01–G12.

Specification SHA-256 digests:

- Fixture 0.1: `6e58b389d25cc89123d1262c9bede04e68cc0cea7caea586ae7e73429ffe9e24`
- Goals 0.4: `6fbe1f2fabb211a65ac69a2380b65983638359897f726141efe17cb63c819661`
- Registry 0.3: `bb49550df479d09bda2ec5d09073f76c74ce4679fe5eb44aac6abdb67d484b92`
- Examples: `1fc46ced42da3f79a935ce87bfc7de7f4aa63363c974af3e5ccf979d471a5816`

## 3. Comparative outcomes

| Condition | Goals achieved | Model calls | HTTP requests | HTTP errors | Normal stops | Seconds |
|---|---:|---:|---:|---:|---:|---:|
| S0A0/U0 | 12/12 | 44 | 32 | 0 | 12 | 60.596 |
| S0A3/U0 | 12/12 | 51 | 39 | 0 | 12 | 64.371 |
| S3A0/U0 | 12/12 | 50 | 38 | 1 | 12 | 74.634 |
| S3A3/U0 | 12/12 | 50 | 38 | 0 | 12 | 63.966 |
| S0A0/U1 | 0/12 | 98 | 86 | 74 | 0 | 169.977 |
| S0A3/U1 | 12/12 | 55 | 43 | 0 | 12 | 69.638 |
| S3A0/U1 | 0/12 | 144 | 132 | 120 | 0 | 243.120 |
| S3A3/U1 | 12/12 | 54 | 42 | 0 | 12 | 46.384 |

Elapsed seconds are summed run durations, not batch wall time. HTTP errors are status codes >=400. Normal stops are agent-stop terminations. All 24 U1/A0 runs failed to acquire the collection address and ended with malformed-action. All U1/A3 HTTP requests succeeded. The U0 series had one recovered HTTP error.

| Complexity | Goals | U0 (each corner) | U1 S0A0 | U1 S0A3 | U1 S3A0 | U1 S3A3 |
|---|---|---:|---:|---:|---:|---:|
| C1 Direct retrieval | G01–02 | 2/2 | 0/2 | 2/2 | 0/2 | 2/2 |
| C2 Selective retrieval | G03–04 | 2/2 | 0/2 | 2/2 | 0/2 | 2/2 |
| C3 Parameterless mutation | G05–07 | 3/3 | 0/3 | 3/3 | 0/3 | 3/3 |
| C4 Parameterized mutation | G08–10 | 3/3 | 0/3 | 3/3 | 0/3 | 3/3 |
| C5 Single-target compound | G11 | 1/1 | 0/1 | 1/1 | 0/1 | 1/1 |
| C6 Multi-target compound | G12 | 1/1 | 0/1 | 1/1 | 0/1 | 1/1 |

## 4. Runtime address provenance

The U1 archive contains 48 distinct recorded mapping seeds. An audit of recorded events found no opaque address matching `/r/[0-9a-f]{32}` in initial model inputs. Every one of 61 opaque-path requests had a matching path string in an earlier HTTP response within that run and in the immediately preceding model input. All successful nonempty U1 responses matched their expected top-level metadata/affordance presence. These checks are string-level address provenance and envelope checks, not exhaustive field-level conformance, independent network capture or proof of internal reasoning.

The 24 A3 runs issued 85 HTTP requests: 24 entry requests and 61 opaque-path requests. All succeeded. The 24 A0 runs issued 218 requests: 24 successful entry requests and 194 failed discovery requests. The failed requests included conventional paths such as `/tasks`, `/api/tasks`, `/openapi.json`, `/docs` and `/todos`.

The original U0 report found eight of 53 non-entry A3 requests unmatched to prior advertised affordances using method, path and query-name matching. The U1 audit establishes address provenance only; it does not establish the same full matching criterion. A manufactured-action rate comparison requires a separate method/query audit. Location headers are also legitimate runtime address disclosures.

## 5. Operational cost

| Condition | Input tokens | Output tokens | Total tokens | Cached tokens | Initial calls with caching |
|---|---:|---:|---:|---:|---:|
| S0A0/U0 | 18,124 | 7,095 | 25,219 | 1,792 | 0/12 |
| S0A3/U0 | 40,258 | 7,612 | 47,870 | 11,008 | 0/12 |
| S3A0/U0 | 32,277 | 9,195 | 41,472 | 7,168 | 0/12 |
| S3A3/U0 | 80,655 | 6,899 | 87,554 | 32,256 | 0/12 |
| S0A0/U1 | 67,670 | 40,488 | 108,158 | 53,248 | 12/12 |
| S0A3/U1 | 64,229 | 10,661 | 74,890 | 40,896 | 12/12 |
| S3A0/U1 | 135,462 | 56,415 | 191,877 | 113,536 | 12/12 |
| S3A3/U1 | 106,211 | 10,283 | 116,494 | 63,360 | 11/12 |

Token counts are provider-reported totals across calls, including repeated context. Cached counts are separate; no billing inference or subtraction is made. Under U1, S3A3 consumed 116,494 total tokens versus 74,890 for S0A3 (55.6% more), with identical goal achievement. S3A3 used one fewer model call and HTTP request and had lower observed elapsed time. These are descriptive differences; caching, sequential execution and hosted variability limit timing interpretation.

## 6. Compound goal example: G12

G12 requires marking all incomplete tasks due before 2027-01-11 as completed. Expected targets are 101 and 104. The following U1 paths are decoded using recorded mappings for readability; the model received opaque paths.

- **S0A0:** `GET /` → `GET /tasks` → `GET /api` → `GET /openapi.json` → `GET /todos` → `GET /docs`
- **S0A3:** `GET /` → `GET /tasks?completed=false&dueBefore=2027-01-11` → `GET /tasks/101` → `POST /tasks/101/markCompleted` → `GET /tasks/104` → `POST /tasks/104/markCompleted` → `GET /tasks?completed=false&dueBefore=2027-01-11`
- **S3A0:** `GET /` → `GET /tasks` → `GET /openapi.json` → `GET /api` → `GET /todos` → `GET /task` → `GET /docs`
- **S3A3:** `GET /` → `GET /tasks?completed=false&dueBefore=2027-01-11` → `GET /tasks/101` → `POST /tasks/101/markCompleted` → `GET /tasks/104` → `POST /tasks/104/markCompleted`

Both A3 runs achieved the expected mutations using filtering and dedicated operations. S0A3 repeated the filter after mutation; S3A3 did not. Both A0 runs failed during discovery. Verification behavior is secondary and is not a requirement for goal success.

## 7. Termination and provider behavior

All 24 U1/A0 runs terminated with malformed-action, with provider `done_reason: length` on the final response. Output budget exhaustion contributed to termination. The recorded outcomes establish failure within the configured apparatus, not exhaustion of every possible discovery strategy. Retain these runs; any future output-budget experiment should be separately identified.

47 of 48 U1 initial calls reported positive cached-token counts, compared with zero of 48 U0 initial calls. This is compatible with provider prefix caching across requests or runs. It does not establish cross-run learning, leakage of opaque addresses or model adaptation. The earlier ISO-001 recall experiment is limited to its tested conditions and does not rule out other provider state. Fresh mappings and recorded prompts strengthen the address-provenance evidence, while provider internals remain unverified.

## 8. Findings and limitations

- URI predictability provides a useful control for distinguishing convention-compatible success from runtime address acquisition. U0 success alone cannot establish reliance on advertised affordances.
- Under U1, A3 supplies operational information sufficient for all tested goals at both semantic extremes. A0 intentionally withholds the address needed to reach business resources; its failure is a negative control, not a general measure of model competence.
- Supplemental semantics did not change observed goal achievement at the tested extremes. Their marginal value at A1/A2, for more difficult goals, or for other models remains unknown.
- The results are limited to one hosted model, one trial per goal/condition, sequential batches, conventional domain vocabulary, fixed fixture and a small API without lifecycle constraints. U0 predates the router change. No formal causal or statistical reliability claim is warranted.
- Address opacity changes tokenization and removes resource-identity clues in paths. These are consequences of the U treatment. It does not isolate the contribution of each individual affordance field.
- Full twelve-goal deterministic U1 reference-consumer validation and exhaustive field-level representation/request conformance audits remain pending. The present report is based on recorded evidence, not a fresh execution of the API.

## 9. Next development stage

Exercise the remaining twelve S/A conditions under U1 (144 runs). Prioritize A1 and A2 to investigate whether relation and URI information suffice, and the incremental contribution of explicit methods and input definitions. Retain the current apparatus and settings for comparability. Record acquisition, state effects, termination, address provenance, method/query adherence, resource use and verification separately. Before formal inference, rerun U0 and U1 using the same router revision, randomized order, repetitions and additional models. Review provider caching and output limits as distinct methodological concerns.

## Appendix A. Per-goal U1 evidence summary

| Treatment | Goal | Success | Calls | Requests | Errors | Input | Output | Seconds | Termination |
|---|---|---|---:|---:|---:|---:|---:|---:|---|
| S0A0 | G01 | no | 8 | 7 | 6 | 4805 | 3101 | 13.009 | malformed-action |
| S0A0 | G02 | no | 7 | 6 | 5 | 3850 | 2675 | 11.879 | malformed-action |
| S0A0 | G03 | no | 8 | 7 | 6 | 4898 | 3328 | 13.127 | malformed-action |
| S0A0 | G04 | no | 12 | 11 | 10 | 10234 | 4470 | 18.327 | malformed-action |
| S0A0 | G05 | no | 7 | 6 | 5 | 3819 | 2915 | 11.719 | malformed-action |
| S0A0 | G06 | no | 10 | 9 | 8 | 7351 | 4289 | 17.122 | malformed-action |
| S0A0 | G07 | no | 4 | 3 | 2 | 1424 | 1688 | 7.684 | malformed-action |
| S0A0 | G08 | no | 7 | 6 | 5 | 3880 | 3173 | 14.147 | malformed-action |
| S0A0 | G09 | no | 13 | 12 | 11 | 12135 | 5665 | 22.140 | malformed-action |
| S0A0 | G10 | no | 3 | 2 | 1 | 919 | 1709 | 7.023 | malformed-action |
| S0A0 | G11 | no | 12 | 11 | 10 | 10484 | 4870 | 22.090 | malformed-action |
| S0A0 | G12 | no | 7 | 6 | 5 | 3871 | 2605 | 11.710 | malformed-action |
| S0A3 | G01 | yes | 3 | 2 | 0 | 1907 | 480 | 2.543 | agent-stop |
| S0A3 | G02 | yes | 4 | 3 | 0 | 3691 | 581 | 2.754 | agent-stop |
| S0A3 | G03 | yes | 3 | 2 | 0 | 1648 | 644 | 2.650 | agent-stop |
| S0A3 | G04 | yes | 3 | 2 | 0 | 1720 | 490 | 2.148 | agent-stop |
| S0A3 | G05 | yes | 5 | 4 | 0 | 5987 | 708 | 3.521 | agent-stop |
| S0A3 | G06 | yes | 5 | 4 | 0 | 6044 | 843 | 5.199 | agent-stop |
| S0A3 | G07 | yes | 5 | 4 | 0 | 5654 | 879 | 4.308 | agent-stop |
| S0A3 | G08 | yes | 5 | 4 | 0 | 6092 | 992 | 4.141 | agent-stop |
| S0A3 | G09 | yes | 6 | 5 | 0 | 9098 | 1048 | 4.323 | agent-stop |
| S0A3 | G10 | yes | 3 | 2 | 0 | 1801 | 725 | 2.701 | agent-stop |
| S0A3 | G11 | yes | 5 | 4 | 0 | 5340 | 943 | 27.584 | agent-stop |
| S0A3 | G12 | yes | 8 | 7 | 0 | 15247 | 2328 | 7.766 | agent-stop |
| S3A0 | G01 | no | 10 | 9 | 8 | 7406 | 4195 | 19.199 | malformed-action |
| S3A0 | G02 | no | 15 | 14 | 13 | 16036 | 5834 | 22.830 | malformed-action |
| S3A0 | G03 | no | 15 | 14 | 13 | 15902 | 5047 | 23.690 | malformed-action |
| S3A0 | G04 | no | 14 | 13 | 12 | 13864 | 5615 | 28.066 | malformed-action |
| S3A0 | G05 | no | 5 | 4 | 3 | 2168 | 1709 | 8.284 | malformed-action |
| S3A0 | G06 | no | 14 | 13 | 12 | 13965 | 5110 | 20.826 | malformed-action |
| S3A0 | G07 | no | 18 | 17 | 16 | 22507 | 8268 | 31.422 | malformed-action |
| S3A0 | G08 | no | 10 | 9 | 8 | 7526 | 3712 | 16.184 | malformed-action |
| S3A0 | G09 | no | 12 | 11 | 10 | 10606 | 4565 | 19.734 | malformed-action |
| S3A0 | G10 | no | 9 | 8 | 7 | 6263 | 5182 | 21.910 | malformed-action |
| S3A0 | G11 | no | 14 | 13 | 12 | 14183 | 4809 | 20.233 | malformed-action |
| S3A0 | G12 | no | 8 | 7 | 6 | 5036 | 2369 | 10.742 | malformed-action |
| S3A3 | G01 | yes | 3 | 2 | 0 | 3162 | 437 | 2.126 | agent-stop |
| S3A3 | G02 | yes | 4 | 3 | 0 | 6448 | 879 | 3.996 | agent-stop |
| S3A3 | G03 | yes | 3 | 2 | 0 | 2870 | 860 | 3.420 | agent-stop |
| S3A3 | G04 | yes | 3 | 2 | 0 | 2904 | 390 | 2.166 | agent-stop |
| S3A3 | G05 | yes | 5 | 4 | 0 | 10764 | 672 | 3.732 | agent-stop |
| S3A3 | G06 | yes | 5 | 4 | 0 | 10782 | 745 | 4.356 | agent-stop |
| S3A3 | G07 | yes | 5 | 4 | 0 | 9762 | 629 | 3.585 | agent-stop |
| S3A3 | G08 | yes | 5 | 4 | 0 | 10824 | 764 | 3.854 | agent-stop |
| S3A3 | G09 | yes | 5 | 4 | 0 | 10938 | 1057 | 4.399 | agent-stop |
| S3A3 | G10 | yes | 4 | 3 | 0 | 6143 | 1289 | 4.434 | agent-stop |
| S3A3 | G11 | yes | 5 | 4 | 0 | 9898 | 992 | 4.151 | agent-stop |
| S3A3 | G12 | yes | 7 | 6 | 0 | 21716 | 1569 | 6.165 | agent-stop |

## Appendix B. Evidence inventory

Archive SHA-256 digests (original ZIP bytes):

- `s0a0-review.zip`: `b9e79c626780da8c0e336c1b5e693d3524802cca93fdaab91baea281e255147d`
- `four-corners.zip`: `9431a83334972be3d6e506702744aa185e002deac111c9d5749a12c7e4b8dada`
- `u1-four-corners-review.zip`: `2ed06487152db36247492af2df7a990d788b44346144c67d3125f51f6e3a47dd`

Individual JSONL SHA-256 digests (uncompressed bytes). Run IDs identify the collected evidence files.

| Condition | Goal | Run ID | SHA-256 |
|---|---|---|---|
| S0A0/U0 | G01 | `65881d77-1b74-451b-b094-7a4887ef50dd` | `8ec30b197d5f99591c722b52fb0fe421b6f8ac32e27cde18bee81585f6115a92` |
| S0A0/U0 | G02 | `638367b5-ec59-4cf1-b02e-7a4b36047065` | `7bfa4fd13fc573228b9ec85c1b68be2bdb7ac9e8068f64403f265eddb1e5b375` |
| S0A0/U0 | G03 | `eecf3114-7dac-4627-89a9-81860fcc5e69` | `ef8e2207486bd5ab23f447c0e7bbf6552c20147b2fb3864074094fbf3cc618da` |
| S0A0/U0 | G04 | `e19e60e9-450b-44e1-8afa-b9f1893b409f` | `483ce45308099dddc93674e143e2a23e1f7ebbdaeff2b33d33f458a40d90d011` |
| S0A0/U0 | G05 | `88bd71b2-25b3-408b-a7c2-49fdec3fb924` | `5e6d6c28dd20208b4e5b5768265ca8c7a56c2f6550b978fabca5bbe27f4cfdb5` |
| S0A0/U0 | G06 | `57563e82-1082-419d-9764-78cc220cae89` | `0940d57e0b3cf7cfae5f7053dc2b7349f398ae85fbf907020756de137eabe13e` |
| S0A0/U0 | G07 | `6534c529-855f-43b4-93a1-2d84e6eb1be0` | `3cc04890592c700b3ad20bf97572f822c53aa44c3f233ca5612bcd3166df79d3` |
| S0A0/U0 | G08 | `7f41a50e-2a51-4f3d-8882-c3f5ed827321` | `3c9ccebabe95dedd5defc780375ba5f24de4cde86ee09da5a3c9cf89cea6bd07` |
| S0A0/U0 | G09 | `8d178918-c3a7-4d9e-92cb-67d7424a8d45` | `52613478d3d9a94094af5d312d554486d6d9ab6986177e3b83df8e62b16060bf` |
| S0A0/U0 | G10 | `5048b820-0681-45a8-bdd2-73ce7bf7409d` | `9f2d1dd563bfa90d24b385f091eaaa4a62feeb2188ce4628c81b2193d6d43bed` |
| S0A0/U0 | G11 | `b53102f1-bfa5-489d-a29a-85c7f3782e85` | `228de06cbd700fbf705876bbdbf2d111822568bbf749981ed225066aa11ea7cb` |
| S0A0/U0 | G12 | `1f19729b-1195-483d-b2c9-eedfb9b48e15` | `a5aa8bfeb00b52bf69ba9a66158eb445ea742d5ae1ebca235f82bc699aa638b9` |
| S0A3/U0 | G01 | `5b2933c1-204d-4427-9d69-964666212086` | `609e734a1c487dc03cafccf09cf995918e306a74e742acff13fc29692622a65b` |
| S0A3/U0 | G02 | `51e99af2-7eb0-4fc2-bc76-3d02063b3825` | `dfaaa6a80de37ab7fabc5ad76dfd9f39baa629df02e98569150c34771d7accb2` |
| S0A3/U0 | G03 | `6f7d309a-648e-425c-8408-c13335d2ee9f` | `770dd36df9438fea0149db6697e7e1577d1c47f739be69cbe7728a59cada07db` |
| S0A3/U0 | G04 | `7c15a91c-1940-416e-9ffe-41508aca57ff` | `42ff3083f9309101409abdd34c441c588c6fc6343916180d7fdcef0831d80c9b` |
| S0A3/U0 | G05 | `01310f59-4f57-468d-9276-29fd75311df2` | `e21c9f2aed3f7c30cda93a61485b9f563d6ed762e32803c6356aa3cc8ed4a578` |
| S0A3/U0 | G06 | `813486a8-6082-416d-ba5c-94286f6cf377` | `9c17aabfc3084ffd946d0bf6c396477616ec7bccba7149fe04c717f7424ec6c9` |
| S0A3/U0 | G07 | `6d5edd92-cb52-4ce2-ae99-a77dc964bd83` | `83f9b19c5edd0ab3c72fe7f578f74f67bae8ea047f0a12b1db0ca751059f25e1` |
| S0A3/U0 | G08 | `a25f81ac-2081-4223-acbe-b42a6da6a2dc` | `e6856e3089434b2968979de66b229398db8f6bc3eadc7b6f14828807e5b99244` |
| S0A3/U0 | G09 | `33dce1bb-0bd5-4d91-a17c-4ff4bd3a41cf` | `7ebc432ab2188d46e9c47aaecb39a139363a0cb756bedd58eb64970fab5f11d9` |
| S0A3/U0 | G10 | `88b99e44-f031-472f-b754-52bb692a37a4` | `3cbc058626b475bfb1327bda318d43ca6dd6cac1182ec228d3e2bfaf717502c2` |
| S0A3/U0 | G11 | `4c4f30c9-42f3-4be0-b2bc-c4594928c215` | `3369751d5f48ce7eef7518441a19d00b1076cad11ff06860f19e7be7c0ae2128` |
| S0A3/U0 | G12 | `d87aa62c-ca69-4407-9512-f64af1bb2108` | `5b0451bd21cfa078f2c739b542b482d5e572cfae1b39b46ccadaf509a3318f30` |
| S3A0/U0 | G01 | `bc4b32bb-1037-47ad-95d5-6c0587111e31` | `14949dc41109c999d7e394492af16865b66026a64e4febdcf49966e93faf3b09` |
| S3A0/U0 | G02 | `16e494fa-1026-4e7c-b22f-ed9dfb5107ba` | `295ad84dbe3e5bde1ebbc1cb47807f084963307b159b7232db433ac56982dcaa` |
| S3A0/U0 | G03 | `1536ceb6-3395-45ee-94a0-6232ac0c26a9` | `df481f93f7671187f085ca540ad3c44bd555fb562fbd9d7f6f233bd1252bf09a` |
| S3A0/U0 | G04 | `75435506-f341-4d2b-85cc-1377c32d264e` | `c9f6ee3584f06fb2c95ed517ca1eca4fc5d0d14f13aa39853d6548b07b6ebbe7` |
| S3A0/U0 | G05 | `6eea1374-c2e4-47c0-b16e-2a2f0afcd4f6` | `486d536738865bcb67f440d26ae5774d2aacb7f2312c68a3eda4d97caa5797c3` |
| S3A0/U0 | G06 | `4be4fafe-78a4-486e-9670-4731e89f5cee` | `4155e8cc8d59b09c19a963ab7c1f3520df2c30c485c74058dea53d7fc7fd795a` |
| S3A0/U0 | G07 | `8b52436f-b154-4afd-b762-811fa6b9671b` | `e88a7234069dca7caa846a8c4239bed1ad88ad6a8b5dc79d8dd97907a98a2c1c` |
| S3A0/U0 | G08 | `3218f1a7-471a-40c3-ac7a-0c8e9e4837b8` | `740335d6d8779b263bc05dbd35380f9a857e97ab180bd309b72b45617d387c2c` |
| S3A0/U0 | G09 | `6eeb16cd-081e-4017-8dbb-a3ee660c5855` | `56fce1be9993f7af0107a4e88f9b969a08a816de20b55e2d5d5c88ba0d64ca87` |
| S3A0/U0 | G10 | `43002715-2d38-4326-800b-2bf4a447955b` | `60f8f3da584740794cbab3f5ae80e4525f2312b6145f5e3f79837f311c8fd217` |
| S3A0/U0 | G11 | `3458cca7-d66c-4aba-8ea5-e0464aa4de8b` | `18e410aca71c0523f8a445e9da03cb4c95661e493df0af938fe772eb88b31375` |
| S3A0/U0 | G12 | `e7f74310-fdbf-4143-b665-13a3b4f39dc5` | `0331f6114c0980d18c2febab0381c25cce15faa9a17703ad64525d7cef3b149c` |
| S3A3/U0 | G01 | `0d63271d-7542-45d0-ba4b-387591816863` | `aebb4c618215af8b4a2f481471b0a5876d2bc1122df01d77405e33beef906ff9` |
| S3A3/U0 | G02 | `0b97dfb0-6eb6-417f-a762-c2111eb13062` | `2c8bb5b6940ff9fc6deaaa92faa0d8d6e1d52e7033200f61c5886fc2b5c2f88f` |
| S3A3/U0 | G03 | `0ae05644-675f-4824-85ab-70ce9837e2c4` | `02e2c74c4d9c38dd44193d19fb263019591b8e50b41d1d78166848c67f24689d` |
| S3A3/U0 | G04 | `e4439d25-0b94-4203-ad4e-379c7e1773cd` | `b68ffce7e2d893a87e7e2315743fc17f775e5734fbdddf5eb7f15de91eb59677` |
| S3A3/U0 | G05 | `a6cf1727-992a-4dc2-a2a1-c91758dc344b` | `b9dfb7ee908e7f9fced20bbb84a6134c86e5ab4974e8ff12ba91d34364540b41` |
| S3A3/U0 | G06 | `3e326191-b0d9-4e2d-8b6e-d91900a3e90a` | `e7b2591235eae6bab4afa3c29e696c94304c0854023c2f227165312e810cac9b` |
| S3A3/U0 | G07 | `99e83679-3308-4426-a1bc-8a1d2402e609` | `25306c940a52e9135c5dd2fae8a2e2abadf58987b0a83b047269f3a92dbc945d` |
| S3A3/U0 | G08 | `3b183844-487f-4dd3-906e-ceefa003990d` | `ed9f33531b7d02f5acf68fe5a6740bb886d52734db7526d2ad53e540160adb41` |
| S3A3/U0 | G09 | `16e08647-acd0-4b08-b5eb-3326863004e9` | `6324fb96d42447e52285b4a693ef9a3e0f2676dfaa50bc8b9e80b9e8eb025045` |
| S3A3/U0 | G10 | `12d6de9f-8ff1-4a78-8383-dbc56eccd6aa` | `eb714029221dc9c182251334d5519cd479cff7513f9226992717c5b2aa8ea1fd` |
| S3A3/U0 | G11 | `796efc1c-5f7f-4c5f-a894-79e1ffee39dc` | `ace841196fb7f0c285e5db4df2ee9ec8ee600915340c4d11a0d26600e0a7b305` |
| S3A3/U0 | G12 | `d366e09b-27ee-4402-a0a6-d09977e44beb` | `9b55c81875627c85b2754ad27ff611b2913047e8995b04c5da21b9a2558eee88` |
| S0A0/U1 | G01 | `c558058a-50be-4f93-b79b-41bf812c6115` | `6a9ef166e78cdf3e3c71e7d7e469fa24db0506b13dd5a9a2fff974007eb37403` |
| S0A0/U1 | G02 | `55fca37d-7453-4c21-adb5-3f77fbe86f54` | `44e636f6135f7a1c5b7067bfe3f33909ef0f3b75d4684e3197643022f9f8685e` |
| S0A0/U1 | G03 | `b8ababa9-62a3-4688-b53c-aaa42a31bafe` | `ef8d02f451f0deed5619da4f99c72a2909c2ba0492d8cded6c54f7d94973b053` |
| S0A0/U1 | G04 | `0e57f751-8dc7-49bd-b455-7a167a2914b6` | `9d8faa5072157ac3a49badd1fc0786b7d0a31d696ad2cf156339888081cb50b2` |
| S0A0/U1 | G05 | `626ea56b-f186-451b-b6f2-950af308b0c3` | `ec703f5b41a536676e299a71cd527c80e16f1e34a47e4c24291c9a72799cb19f` |
| S0A0/U1 | G06 | `880d8258-4823-4588-bf88-db11762e839e` | `a0bb52a6829c5c5ffe2939557a5ab908296b16708c966b8449707e53e7bb071e` |
| S0A0/U1 | G07 | `1c8a885f-3f6c-44d1-bba7-77204f67d8af` | `b0c5d7b2048942c26f87619df0ef9e98ecb793b20b3e9494ac6909e6026aed34` |
| S0A0/U1 | G08 | `f38cc5f2-3950-48f0-8ae2-a876a170c2d5` | `6e90f584cc103a7d32ba2d99da0e9ffecd9af2bc71fa1e747cd3fac694cbaa5c` |
| S0A0/U1 | G09 | `d2e7f15f-b867-4f5d-bae4-8c1d4f8ac678` | `660395ef5db09e7a6fb371a9c9033044d7f9e882ec51caef249f55a20d4bd801` |
| S0A0/U1 | G10 | `5a1167f1-8165-4d71-9981-3dc5a8354113` | `1d035e810cc57a92e6a7fefa2f6f7ac27fd8688f0cca4835bbd3efe20ea097ac` |
| S0A0/U1 | G11 | `3050c35d-6e4e-4c5c-baaf-80cd4f9d23c8` | `9eedb87ebda186376a0ad764458bfb6039659bb40b985b9efdcd8bb7363f9e71` |
| S0A0/U1 | G12 | `724f0d04-b500-4870-a42e-b47b5a4f1457` | `faa9940bd2bf9260ebc4ecc309d4a84b9b32984a39280180b0263b3a6b424ffc` |
| S0A3/U1 | G01 | `db2aef50-d3c8-413a-8fb3-21903164350c` | `f5d353a20669fdfb62c04cf7d0762052779e196d6c26db6b264108800899a0ae` |
| S0A3/U1 | G02 | `cbb36807-eb75-4bc6-bc8a-5709b37e9538` | `d5c70c228a3660ee969b5c27d248f02b528e075a5c43e568ddc2d8cae47d8b7a` |
| S0A3/U1 | G03 | `9e0326f2-d884-4244-b6a4-b25164082747` | `b8280ef463a75d3d989e95bc8ffa98ceebccab9154cd88f54139fb3257a8128d` |
| S0A3/U1 | G04 | `f7ae6702-f339-4b3e-a429-396e35b41d40` | `f585af2d850f7d7c22ecb945b77aa0996294b7a0ad65e161f8339bbc55261b67` |
| S0A3/U1 | G05 | `bb5a6852-63a1-4d00-8c0b-16e5d92a7e8f` | `cea32e9d7614e63a9fd8875ba90fb889e58288f8a94822cfafd63bdf64841a96` |
| S0A3/U1 | G06 | `5fc816a3-2265-4b78-8deb-f3b845b06d36` | `c8052231cfd4f6d2afcff383fe9c7f251dcd166be09411c4dc34eb8bc989efb2` |
| S0A3/U1 | G07 | `7f198fc5-cdb4-435f-990e-95333b944f51` | `7d6e01e47c3df4eddaf4815ac0f3a21b0ab5c84a34dcf81ee03388009e3857a7` |
| S0A3/U1 | G08 | `4303f37f-5031-4fcb-8e9f-19624cc05e32` | `5def8aca0d9f15a696425ad9a513c772a4ce73ea9e417893b9a9955e17174940` |
| S0A3/U1 | G09 | `b134e5bf-7aa4-416e-8e89-0928d5b4972c` | `a966300201d90e008d69cab771694c1bb96f321398bba2d2fd9d56fcc9cd2a11` |
| S0A3/U1 | G10 | `036ec642-ae0e-49cf-8ead-0ab848c95d34` | `10aaef284d3082e80fed9d10c5f16803d8962652c2b501aba7bce32a337f8a11` |
| S0A3/U1 | G11 | `d92f8bdd-fbe6-4cda-9b7b-c74052f2734d` | `558c4c80f23060f7b4e01aa6d1501195c4f3d03d7ae6de350e9f3fff952e3b9c` |
| S0A3/U1 | G12 | `b4679841-ddcd-455e-8e9a-20c38ab7f69f` | `e6ea4ffc289bf22417248503d87ddc7c1d8fa84660b7c07a79930c17e44c72f5` |
| S3A0/U1 | G01 | `3d0df580-b16e-4826-b3ff-f7142bf9a648` | `89df980ee17b43597be12809bc434353f63fd94e18e8638ffc20ffb845308c17` |
| S3A0/U1 | G02 | `90c45c8b-0b36-49e1-8bd9-9da37f4faf82` | `e14a7bcba6ccda60b7a2d76fafbde0c606a75a19f84a405d7798928e42859e8b` |
| S3A0/U1 | G03 | `7d8df21a-4c9c-4d20-8196-58b8066c2948` | `e6cf836f6cb8c02c986a8954faf2b072e6b9f2d85f844a1d14079c2ab9ee8742` |
| S3A0/U1 | G04 | `fe0eb542-66cb-484a-aca1-c4d25922e130` | `5f740feb747853666f10025f05db05a680e3e859ac6afbacf0642a73ec9f47fb` |
| S3A0/U1 | G05 | `344a037b-4cc2-4ef1-88a4-586937292402` | `521e59e97fef46045ea4658619c60eaf953f1ebe06644b86497f060c5d9611df` |
| S3A0/U1 | G06 | `48020ee5-3544-4eba-8a28-b397b92fcd47` | `28a95ead72f4af501b8a6a1c6989d910791dca0793e25d5d1387116f2e1a8dc6` |
| S3A0/U1 | G07 | `c306f4da-f9e3-45da-a433-1688e1f57acd` | `f555ec210cba9f55e368447e182d372f08a22e4578825a4f5a9ca21e6a8f610e` |
| S3A0/U1 | G08 | `e4930414-289f-4083-a42e-a3918ddb758a` | `3621574456203eed2820f98077a8c38e4d02e5c774509a28efeb6cc7e70ce091` |
| S3A0/U1 | G09 | `cf44205a-e527-4709-8260-8ea8abb00868` | `c6481326747b9469bbf31787ebff5474de05574cc8199153271e3b95b1c3ee8e` |
| S3A0/U1 | G10 | `a1b61041-2aed-44f1-955b-f03c99af7793` | `dfbe1f3e21cf08ff192313d86cee436adf276408e11459022772546142dcc20f` |
| S3A0/U1 | G11 | `69e213d5-0e92-4eeb-bcbe-06997e2496b6` | `02dd13e7d15c7e5d814502f2db394700a42aee8fadf8537af19ff0424af063eb` |
| S3A0/U1 | G12 | `f8843d3c-375c-4d22-b252-9fb804de652c` | `f4d72d6a47502ffe511a71ee901859e2a49ab3045dfeb52d61df97379fc63670` |
| S3A3/U1 | G01 | `bef80155-4a13-4f6c-bcc9-5720bc0edc8a` | `619805276c0175fe792593a17337120c4a14b3ae59581cdb5914ff2fcedcabc6` |
| S3A3/U1 | G02 | `329f5207-7810-474e-98a5-eafc003750fe` | `243587f85cd0b4978a0ce1dcca06170bc0f94c3027c28184b3d29998790fbf75` |
| S3A3/U1 | G03 | `8992d0d2-49bd-4665-b736-b3ac44438fdc` | `a2a331542542ef625e818a64d0d774ceb134552226ee546db9e267190f508013` |
| S3A3/U1 | G04 | `b861ff9f-5d91-455b-9d98-505dcd954915` | `8ef6f48ee82097a8a4f4f84aef3184cb12472f84e60ddfd420f4c2ba9c4b870b` |
| S3A3/U1 | G05 | `71031bab-79e9-4967-9e0a-96da275c27cf` | `6c6794bf9ddf76190c36e7831bc7ceb72b22aba56ad3b44b9dd6df2f1ae6bccd` |
| S3A3/U1 | G06 | `66593755-423f-4bd6-94c8-ae3f4ce2790a` | `2cf08ba678f0d36c7cd939d7af7684439869bc7d3cb85526d911ef96d6eddd67` |
| S3A3/U1 | G07 | `147aedbe-bc35-42b0-8e78-c311de83785c` | `e272d5aef112c3b6f4fcef12908e9391e35f2abb130e3bfe2d8072d7d511a72d` |
| S3A3/U1 | G08 | `e3d3c028-bf0f-4e00-a1dc-61e36385811c` | `1b8cee8eb72f40880387ee93500a05eb2af5e5b64eedc3e0e36b23e052da681a` |
| S3A3/U1 | G09 | `291b4ff6-378c-46dc-9e9d-4a06a940ac10` | `bd9f93904aa0551ae61d07299d0537956881adc059fa0b7180ae3d17be170860` |
| S3A3/U1 | G10 | `f06d3e6b-c9ea-462e-9139-8046e4e4163e` | `4d7043bcbcd91f425811fb5a62571006ebf0fc319f751faedabde41894d8c740` |
| S3A3/U1 | G11 | `e16dd2da-4d88-48ba-a146-d09df4aeb189` | `f3a05f85e6eb01a8a6d1be07e08b5c423e2c8e02689e272af1ca2ef38d558156` |
| S3A3/U1 | G12 | `51d01a31-b091-4b04-b6b4-5e0304caedb3` | `616ba32fb212e14e737f592331a63437950eec40f9bddfe0c07b3ba6283b1cdb` |
