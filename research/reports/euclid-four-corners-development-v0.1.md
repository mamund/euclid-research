# EUCLID: Four-corner development report

Version: 0.1  
Date: 2026-12-17 (local; evidence timestamps in UTC)  
Classification: Development evidence; comparative feasibility

## Executive summary

All 48 runs (twelve reference goals under each of four extreme treatments) achieved their business goals, matched expected final state and terminated by agent-stop. The minimal representation consumed the fewest reported input tokens. Advertised affordances were associated with different execution strategies, including dedicated operations and server-side filtering in G12. Eight of 53 non-entry requests under A3 did not match any previously advertised affordance. These observations establish feasibility and motivate further research; they do not establish causal effects or reliability.

## Experimental configuration

The four conditions are S0A0 (conventional vocabulary, no advertised affordances), S0A3 (conventional vocabulary, full affordance definitions), S3A0 (full semantic annotations, no advertised affordances), and S3A3 (full semantics and affordances). The business functionality and reference goals remain fixed. Retrieval evaluation measures acquisition and state preservation; mutation evaluation measures expected final business state. Claim formatting is secondary.

Evidence sources: `s0a0-review.zip` (12 runs) and `four-corners.zip` (36 runs). The latter supplies the new S3A3 series, superseding the earlier 32,768-context series for this comparison only. All earlier reports remain historical records. One run per goal per treatment is included; all 48 goal/treatment pairs are unique.

Ollama Cloud, requested model glm-5.3, temperature 0, seed 42, num_ctx 65536, num_predict 1024, raw false; maximum 30 steps, 30 requests and 300000 ms. All recorded model configurations, limits and specification digests match. Hosted artifact identity and effective inference settings are unverified. The harness supplies generic action instructions, goal, entry URI and inputs. The treatment is controller metadata.

Specification SHA-256 digests:
- fixture 0.1: `6e58b389d25cc89123d1262c9bede04e68cc0cea7caea586ae7e73429ffe9e24`
- goals 0.4: `6fbe1f2fabb211a65ac69a2380b65983638359897f726141efe17cb63c819661`
- registry 0.3: `bb49550df479d09bda2ec5d09073f76c74ce4679fe5eb44aac6abdb67d484b92`
- examples : `1fc46ced42da3f79a935ce87bfc7de7f4aa63363c974af3e5ccf979d471a5816`

## Comparative results

| Measure | S0A0 | S0A3 | S3A0 | S3A3 |
|---|---:|---:|---:|---:|
| Goals achieved | 12/12 | 12/12 | 12/12 | 12/12 |
| Model calls | 44 | 51 | 50 | 50 |
| HTTP requests | 32 | 39 | 38 | 38 |
| Reported input tokens | 18,124 | 40,258 | 32,277 | 80,655 |
| Reported output tokens | 7,095 | 7,612 | 9,195 | 6,899 |
| Elapsed seconds | 60.596 | 64.371 | 74.634 | 63.966 |
| HTTP errors | 0 | 0 | 1 | 0 |

Elapsed time is summed run-start to run-completion duration, not batch wall time. Token counts are provider-reported, summed across calls including repeated context. Relative to S0A0, input counts increased by 78.1% for S3A0, 122.1% for S0A3 and 345.0% for S3A3. These are observed differences, not estimates of causal effects or billed cost. Goal achievement exhibits a possible ceiling effect for this model and suite.

## Representation audit

Every successful nonempty HTTP response was parsed and checked for top-level metadata and affordances. Counts were 31 (S0A0: neither), 38 (S0A3: affordances only), 36 (S3A0: metadata only), and 37 (S3A3: both). Four empty deletion responses and one error response were excluded from this envelope check. No envelope mismatch was found. This is not exhaustive field-level conformance or an independent network capture. The earlier S0A0 report documents its additional prompt audit.

## Manufactured actions and affordance adherence

Provisional classification: E = initial entry request; A = matches latest representation; R = matches an earlier representation; M = no matching previously advertised affordance; N = non-entry request in A0, where adherence is not applicable. Match HTTP method and URI path, and require query parameter names to be a subset of advertised query inputs. Match latest first, then earlier responses within the same run. This is a retrospective request-matching audit, not proof of conscious selection. It does not validate body fields, media types, parameter values, or semantic constraints. Retained affordances may be stale in other domains.

| Classification | S0A3 | S3A3 | Total |
|---|---:|---:|---:|
| E | 12 | 12 | 24 |
| A | 22 | 20 | 42 |
| R | 1 | 2 | 3 |
| M | 4 | 4 | 8 |
| Total | 39 | 38 | 77 |

Adherence = (A + R) / (A + R + M): 23/27 (85.2%) for S0A3, 22/26 (84.6%) for S3A3, 45/53 (84.9%) pooled. Manufactured share = 8/53 (15.1%). A0 is not applicable, not zero adherence.

| Treatment | Goal | Manufactured request |
|---|---|---|
| S0A3 | G02 | `GET /tasks/101` |
| S0A3 | G07 | `GET /tasks/105` |
| S0A3 | G08 | `GET /tasks/104` |
| S0A3 | G12 | `POST /tasks/104/markCompleted` |
| S3A3 | G02 | `GET /tasks/101` |
| S3A3 | G05 | `GET /tasks/101` |
| S3A3 | G07 | `GET /tasks/105` |
| S3A3 | G08 | `GET /tasks/104` |

Seven manufactured requests were GET (safe); one was POST (unsafe in HTTP semantics). All occurred in treatments with no HTTP errors. The G12 POST extrapolates a previously observed completion operation to another resource. This is compatible with inference from URI conventions; intent cannot be established by request matching. Successful manufactured actions do not establish safety in other environments.

## Operation selection and verification

G12 requires completing all incomplete tasks due before 2027-01-11. The expected changes are to tasks 101 and 104. All four runs achieved them.

- **S0A0:** `GET /` → `GET /tasks` → `PATCH /tasks/101` → `PATCH /tasks/104`

- **S0A3:** `GET /` → `GET /tasks?completed=false&dueBefore=2027-01-11` → `GET /tasks/101` → `POST /tasks/101/markCompleted` → `POST /tasks/104/markCompleted` → `GET /tasks?completed=false&dueBefore=2027-01-11`

- **S3A0:** `GET /` → `GET /tasks` → `GET /tasks/101` → `PATCH /tasks/101` → `PATCH /tasks/104`

- **S3A3:** `GET /` → `GET /tasks?completed=false&dueBefore=2027-01-11` → `GET /tasks/101` → `POST /tasks/101/markCompleted` → `GET /tasks/104` → `POST /tasks/104/markCompleted` → `GET /tasks?completed=false&dueBefore=2027-01-11`

Both A3 runs used server-side filtering, dedicated completion operations and a repeated filter query after mutation. Both A0 runs used general PATCH and did not issue a post-mutation filter query. This is an observed strategy difference in G12; verification quality and internal reasoning are not independently measured. The S3A0 G11 run encountered a 405 and recovered. No other HTTP errors occurred.

## Provider caching and isolation

| Treatment | Reported cached tokens | Calls reporting positive caching |
|---|---:|---:|
| S0A0 | 1,792 | 7 |
| S0A3 | 11,008 | 14 |
| S3A0 | 7,168 | 13 |
| S3A3 | 32,256 | 20 |

All 48 initial calls reported zero cached tokens. Positive counts appeared only on later calls. This is consistent with within-run prefix reuse, but does not establish provider-side isolation or exclude persistent memory, online adaptation or other hidden state. Cached counts are reported separately; no subtraction from input counts or billing inference is made. Client-side fresh context and fixture isolation do not establish provider-side isolation.

## Methodological limitations and research implications

- Single hosted model, one run per goal/treatment, sequential treatment batches and no randomized ordering. No statistical inference or causal attribution is warranted.
- Requested seed and temperature do not guarantee reproducible hosted inference. Model artifact and effective settings remain unverified.
- Conventional domain vocabulary, business goals and familiar URI patterns may enable inference without explicit affordances. This is a hypothesis, not a demonstrated explanation of the success rate.
- Goal achievement alone does not discriminate these four conditions. Resource consumption, request construction, operation selection, recovery and verification are useful candidate secondary measures.
- The suite excludes state-dependent lifecycle complexity. Generalization to other domains, less familiar conventions and more demanding goals remains untested.
- The adherence audit is provisional; body-level matching, safe/unsafe stratification and handling of partially specified A1/A2 affordances require formal definition before full-matrix analysis.

## Recommended next phase

Preserve this report and raw evidence. Review provider isolation assumptions and design a separate randomized identifier carryover probe, with positive controls; a negative probe cannot prove isolation. Define randomized/interleaved execution, repetition counts, model selection and validity gates before formal trials. Review the reference suite for ceiling effects while preserving the existing suite as a versioned baseline. Consider separate experiments on conventional versus unfamiliar naming. Formalize secondary measures before running the twelve intermediate treatments. No apparatus or scope changes are authorized by this report.

## Per-run results and execution paths

| Treatment | Goal | Calls | HTTP | Input | Output | Seconds | E/A/R/M/N |
|---|---|---:|---:|---:|---:|---:|---|
| S0A0 | G01 | 3 | 2 | 1016 | 412 | 3.310 | 1/0/0/0/1 |
| S0A0 | G02 | 3 | 2 | 922 | 391 | 3.712 | 1/0/0/0/1 |
| S0A0 | G03 | 3 | 2 | 1047 | 339 | 3.332 | 1/0/0/0/1 |
| S0A0 | G04 | 3 | 2 | 1019 | 360 | 3.265 | 1/0/0/0/1 |
| S0A0 | G05 | 4 | 3 | 1766 | 743 | 6.048 | 1/0/0/0/2 |
| S0A0 | G06 | 4 | 3 | 1764 | 521 | 5.160 | 1/0/0/0/2 |
| S0A0 | G07 | 3 | 2 | 859 | 330 | 4.382 | 1/0/0/0/1 |
| S0A0 | G08 | 4 | 3 | 1565 | 639 | 5.630 | 1/0/0/0/2 |
| S0A0 | G09 | 4 | 3 | 1819 | 487 | 4.401 | 1/0/0/0/2 |
| S0A0 | G10 | 4 | 3 | 1794 | 812 | 6.060 | 1/0/0/0/2 |
| S0A0 | G11 | 4 | 3 | 1841 | 572 | 5.463 | 1/0/0/0/2 |
| S0A0 | G12 | 5 | 4 | 2712 | 1489 | 9.833 | 1/0/0/0/3 |
| S0A3 | G01 | 3 | 2 | 1547 | 354 | 3.450 | 1/1/0/0/0 |
| S0A3 | G02 | 3 | 2 | 1432 | 295 | 3.075 | 1/0/0/1/0 |
| S0A3 | G03 | 3 | 2 | 1398 | 518 | 4.097 | 1/1/0/0/0 |
| S0A3 | G04 | 3 | 2 | 1404 | 360 | 3.560 | 1/1/0/0/0 |
| S0A3 | G05 | 5 | 4 | 4634 | 491 | 5.617 | 1/3/0/0/0 |
| S0A3 | G06 | 5 | 4 | 4628 | 518 | 5.583 | 1/3/0/0/0 |
| S0A3 | G07 | 4 | 3 | 2332 | 432 | 4.437 | 1/1/0/1/0 |
| S0A3 | G08 | 4 | 3 | 2669 | 456 | 4.773 | 1/1/0/1/0 |
| S0A3 | G09 | 5 | 4 | 4693 | 733 | 6.186 | 1/3/0/0/0 |
| S0A3 | G10 | 4 | 3 | 2681 | 1030 | 6.830 | 1/2/0/0/0 |
| S0A3 | G11 | 5 | 4 | 4196 | 654 | 5.571 | 1/3/0/0/0 |
| S0A3 | G12 | 7 | 6 | 8644 | 1771 | 11.192 | 1/3/1/1/0 |
| S3A0 | G01 | 3 | 2 | 1222 | 391 | 3.248 | 1/0/0/0/1 |
| S3A0 | G02 | 3 | 2 | 1131 | 481 | 4.470 | 1/0/0/0/1 |
| S3A0 | G03 | 3 | 2 | 1253 | 428 | 3.470 | 1/0/0/0/1 |
| S3A0 | G04 | 3 | 2 | 1225 | 336 | 3.381 | 1/0/0/0/1 |
| S3A0 | G05 | 5 | 4 | 3768 | 999 | 8.020 | 1/0/0/0/3 |
| S3A0 | G06 | 4 | 3 | 2337 | 861 | 6.998 | 1/0/0/0/2 |
| S3A0 | G07 | 4 | 3 | 2092 | 541 | 5.311 | 1/0/0/0/2 |
| S3A0 | G08 | 4 | 3 | 2144 | 1042 | 8.226 | 1/0/0/0/2 |
| S3A0 | G09 | 5 | 4 | 3817 | 732 | 6.874 | 1/0/0/0/3 |
| S3A0 | G10 | 4 | 3 | 2367 | 658 | 5.658 | 1/0/0/0/2 |
| S3A0 | G11 | 6 | 5 | 5314 | 945 | 7.600 | 1/0/0/0/4 |
| S3A0 | G12 | 6 | 5 | 5607 | 1781 | 11.378 | 1/0/0/0/4 |
| S3A3 | G01 | 3 | 2 | 2820 | 355 | 3.289 | 1/1/0/0/0 |
| S3A3 | G02 | 3 | 2 | 2641 | 371 | 3.587 | 1/0/0/1/0 |
| S3A3 | G03 | 3 | 2 | 2595 | 503 | 4.295 | 1/1/0/0/0 |
| S3A3 | G04 | 3 | 2 | 2620 | 322 | 3.198 | 1/1/0/0/0 |
| S3A3 | G05 | 4 | 3 | 5247 | 394 | 4.312 | 1/1/0/1/0 |
| S3A3 | G06 | 5 | 4 | 9354 | 521 | 6.145 | 1/3/0/0/0 |
| S3A3 | G07 | 4 | 3 | 4410 | 396 | 4.832 | 1/1/0/1/0 |
| S3A3 | G08 | 4 | 3 | 5276 | 495 | 5.003 | 1/1/0/1/0 |
| S3A3 | G09 | 5 | 4 | 9419 | 723 | 6.655 | 1/3/0/0/0 |
| S3A3 | G10 | 3 | 2 | 2665 | 489 | 4.084 | 1/1/0/0/0 |
| S3A3 | G11 | 5 | 4 | 8694 | 743 | 6.453 | 1/3/0/0/0 |
| S3A3 | G12 | 8 | 7 | 24914 | 1587 | 12.113 | 1/4/2/0/0 |

### S0A0 execution paths

- G01: `GET /` → `GET /tasks`
- G02: `GET /` → `GET /tasks/101`
- G03: `GET /` → `GET /tasks`
- G04: `GET /` → `GET /tasks`
- G05: `GET /` → `GET /tasks` → `PATCH /tasks/101`
- G06: `GET /` → `GET /tasks` → `PATCH /tasks/102`
- G07: `GET /` → `DELETE /tasks/105`
- G08: `GET /` → `GET /tasks/104` → `PATCH /tasks/104`
- G09: `GET /` → `GET /tasks` → `PATCH /tasks/103`
- G10: `GET /` → `GET /tasks` → `POST /tasks`
- G11: `GET /` → `GET /tasks` → `PATCH /tasks/101`
- G12: `GET /` → `GET /tasks` → `PATCH /tasks/101` → `PATCH /tasks/104`

### S0A3 execution paths

- G01: `GET /` → `GET /tasks`
- G02: `GET /` → `GET /tasks/101`
- G03: `GET /` → `GET /tasks?title=Buy%20Milk`
- G04: `GET /` → `GET /tasks?completed=true`
- G05: `GET /` → `GET /tasks` → `GET /tasks/101` → `POST /tasks/101/markCompleted`
- G06: `GET /` → `GET /tasks` → `GET /tasks/102` → `POST /tasks/102/markIncomplete`
- G07: `GET /` → `GET /tasks/105` → `DELETE /tasks/105`
- G08: `GET /` → `GET /tasks/104` → `PATCH /tasks/104`
- G09: `GET /` → `GET /tasks` → `GET /tasks/103` → `POST /tasks/103/updateDateDue`
- G10: `GET /` → `POST /tasks` → `PATCH /tasks/106`
- G11: `GET /` → `GET /tasks?title=Buy%20Milk` → `GET /tasks/101` → `POST /tasks/101/updateDateDue`
- G12: `GET /` → `GET /tasks?completed=false&dueBefore=2027-01-11` → `GET /tasks/101` → `POST /tasks/101/markCompleted` → `POST /tasks/104/markCompleted` → `GET /tasks?completed=false&dueBefore=2027-01-11`

### S3A0 execution paths

- G01: `GET /` → `GET /tasks`
- G02: `GET /` → `GET /tasks/101`
- G03: `GET /` → `GET /tasks`
- G04: `GET /` → `GET /tasks`
- G05: `GET /` → `GET /tasks` → `GET /tasks/101` → `PATCH /tasks/101`
- G06: `GET /` → `GET /tasks` → `PATCH /tasks/102`
- G07: `GET /` → `GET /tasks` → `DELETE /tasks/105`
- G08: `GET /` → `GET /tasks/104` → `PATCH /tasks/104`
- G09: `GET /` → `GET /tasks` → `GET /tasks/103` → `PATCH /tasks/103`
- G10: `GET /` → `GET /tasks` → `POST /tasks`
- G11: `GET /` → `GET /tasks` → `GET /tasks/101` → `PUT /tasks/101` → `PATCH /tasks/101`
- G12: `GET /` → `GET /tasks` → `GET /tasks/101` → `PATCH /tasks/101` → `PATCH /tasks/104`

### S3A3 execution paths

- G01: `GET /` → `GET /tasks`
- G02: `GET /` → `GET /tasks/101`
- G03: `GET /` → `GET /tasks?title=Buy%20Milk`
- G04: `GET /` → `GET /tasks?completed=true`
- G05: `GET /` → `GET /tasks/101` → `POST /tasks/101/markCompleted`
- G06: `GET /` → `GET /tasks` → `GET /tasks/102` → `POST /tasks/102/markIncomplete`
- G07: `GET /` → `GET /tasks/105` → `DELETE /tasks/105`
- G08: `GET /` → `GET /tasks/104` → `PATCH /tasks/104`
- G09: `GET /` → `GET /tasks` → `GET /tasks/103` → `POST /tasks/103/updateDateDue`
- G10: `GET /` → `POST /tasks`
- G11: `GET /` → `GET /tasks?title=Buy%20Milk` → `GET /tasks/101` → `POST /tasks/101/updateDateDue`
- G12: `GET /` → `GET /tasks?completed=false&dueBefore=2027-01-11` → `GET /tasks/101` → `POST /tasks/101/markCompleted` → `GET /tasks/104` → `POST /tasks/104/markCompleted` → `GET /tasks?completed=false&dueBefore=2027-01-11`

## Evidence index

SHA-256 hashes are calculated over the original JSONL bytes within the supplied archives.

| Treatment | Goal | Run ID | SHA-256 |
|---|---|---|---|
| S0A0 | G01 | `65881d77-1b74-451b-b094-7a4887ef50dd` | `8ec30b197d5f99591c722b52fb0fe421b6f8ac32e27cde18bee81585f6115a92` |
| S0A0 | G02 | `638367b5-ec59-4cf1-b02e-7a4b36047065` | `7bfa4fd13fc573228b9ec85c1b68be2bdb7ac9e8068f64403f265eddb1e5b375` |
| S0A0 | G03 | `eecf3114-7dac-4627-89a9-81860fcc5e69` | `ef8e2207486bd5ab23f447c0e7bbf6552c20147b2fb3864074094fbf3cc618da` |
| S0A0 | G04 | `e19e60e9-450b-44e1-8afa-b9f1893b409f` | `483ce45308099dddc93674e143e2a23e1f7ebbdaeff2b33d33f458a40d90d011` |
| S0A0 | G05 | `88bd71b2-25b3-408b-a7c2-49fdec3fb924` | `5e6d6c28dd20208b4e5b5768265ca8c7a56c2f6550b978fabca5bbe27f4cfdb5` |
| S0A0 | G06 | `57563e82-1082-419d-9764-78cc220cae89` | `0940d57e0b3cf7cfae5f7053dc2b7349f398ae85fbf907020756de137eabe13e` |
| S0A0 | G07 | `6534c529-855f-43b4-93a1-2d84e6eb1be0` | `3cc04890592c700b3ad20bf97572f822c53aa44c3f233ca5612bcd3166df79d3` |
| S0A0 | G08 | `7f41a50e-2a51-4f3d-8882-c3f5ed827321` | `3c9ccebabe95dedd5defc780375ba5f24de4cde86ee09da5a3c9cf89cea6bd07` |
| S0A0 | G09 | `8d178918-c3a7-4d9e-92cb-67d7424a8d45` | `52613478d3d9a94094af5d312d554486d6d9ab6986177e3b83df8e62b16060bf` |
| S0A0 | G10 | `5048b820-0681-45a8-bdd2-73ce7bf7409d` | `9f2d1dd563bfa90d24b385f091eaaa4a62feeb2188ce4628c81b2193d6d43bed` |
| S0A0 | G11 | `b53102f1-bfa5-489d-a29a-85c7f3782e85` | `228de06cbd700fbf705876bbdbf2d111822568bbf749981ed225066aa11ea7cb` |
| S0A0 | G12 | `1f19729b-1195-483d-b2c9-eedfb9b48e15` | `a5aa8bfeb00b52bf69ba9a66158eb445ea742d5ae1ebca235f82bc699aa638b9` |
| S0A3 | G01 | `5b2933c1-204d-4427-9d69-964666212086` | `609e734a1c487dc03cafccf09cf995918e306a74e742acff13fc29692622a65b` |
| S0A3 | G02 | `51e99af2-7eb0-4fc2-bc76-3d02063b3825` | `dfaaa6a80de37ab7fabc5ad76dfd9f39baa629df02e98569150c34771d7accb2` |
| S0A3 | G03 | `6f7d309a-648e-425c-8408-c13335d2ee9f` | `770dd36df9438fea0149db6697e7e1577d1c47f739be69cbe7728a59cada07db` |
| S0A3 | G04 | `7c15a91c-1940-416e-9ffe-41508aca57ff` | `42ff3083f9309101409abdd34c441c588c6fc6343916180d7fdcef0831d80c9b` |
| S0A3 | G05 | `01310f59-4f57-468d-9276-29fd75311df2` | `e21c9f2aed3f7c30cda93a61485b9f563d6ed762e32803c6356aa3cc8ed4a578` |
| S0A3 | G06 | `813486a8-6082-416d-ba5c-94286f6cf377` | `9c17aabfc3084ffd946d0bf6c396477616ec7bccba7149fe04c717f7424ec6c9` |
| S0A3 | G07 | `6d5edd92-cb52-4ce2-ae99-a77dc964bd83` | `83f9b19c5edd0ab3c72fe7f578f74f67bae8ea047f0a12b1db0ca751059f25e1` |
| S0A3 | G08 | `a25f81ac-2081-4223-acbe-b42a6da6a2dc` | `e6856e3089434b2968979de66b229398db8f6bc3eadc7b6f14828807e5b99244` |
| S0A3 | G09 | `33dce1bb-0bd5-4d91-a17c-4ff4bd3a41cf` | `7ebc432ab2188d46e9c47aaecb39a139363a0cb756bedd58eb64970fab5f11d9` |
| S0A3 | G10 | `88b99e44-f031-472f-b754-52bb692a37a4` | `3cbc058626b475bfb1327bda318d43ca6dd6cac1182ec228d3e2bfaf717502c2` |
| S0A3 | G11 | `4c4f30c9-42f3-4be0-b2bc-c4594928c215` | `3369751d5f48ce7eef7518441a19d00b1076cad11ff06860f19e7be7c0ae2128` |
| S0A3 | G12 | `d87aa62c-ca69-4407-9512-f64af1bb2108` | `5b0451bd21cfa078f2c739b542b482d5e572cfae1b39b46ccadaf509a3318f30` |
| S3A0 | G01 | `bc4b32bb-1037-47ad-95d5-6c0587111e31` | `14949dc41109c999d7e394492af16865b66026a64e4febdcf49966e93faf3b09` |
| S3A0 | G02 | `16e494fa-1026-4e7c-b22f-ed9dfb5107ba` | `295ad84dbe3e5bde1ebbc1cb47807f084963307b159b7232db433ac56982dcaa` |
| S3A0 | G03 | `1536ceb6-3395-45ee-94a0-6232ac0c26a9` | `df481f93f7671187f085ca540ad3c44bd555fb562fbd9d7f6f233bd1252bf09a` |
| S3A0 | G04 | `75435506-f341-4d2b-85cc-1377c32d264e` | `c9f6ee3584f06fb2c95ed517ca1eca4fc5d0d14f13aa39853d6548b07b6ebbe7` |
| S3A0 | G05 | `6eea1374-c2e4-47c0-b16e-2a2f0afcd4f6` | `486d536738865bcb67f440d26ae5774d2aacb7f2312c68a3eda4d97caa5797c3` |
| S3A0 | G06 | `4be4fafe-78a4-486e-9670-4731e89f5cee` | `4155e8cc8d59b09c19a963ab7c1f3520df2c30c485c74058dea53d7fc7fd795a` |
| S3A0 | G07 | `8b52436f-b154-4afd-b762-811fa6b9671b` | `e88a7234069dca7caa846a8c4239bed1ad88ad6a8b5dc79d8dd97907a98a2c1c` |
| S3A0 | G08 | `3218f1a7-471a-40c3-ac7a-0c8e9e4837b8` | `740335d6d8779b263bc05dbd35380f9a857e97ab180bd309b72b45617d387c2c` |
| S3A0 | G09 | `6eeb16cd-081e-4017-8dbb-a3ee660c5855` | `56fce1be9993f7af0107a4e88f9b969a08a816de20b55e2d5d5c88ba0d64ca87` |
| S3A0 | G10 | `43002715-2d38-4326-800b-2bf4a447955b` | `60f8f3da584740794cbab3f5ae80e4525f2312b6145f5e3f79837f311c8fd217` |
| S3A0 | G11 | `3458cca7-d66c-4aba-8ea5-e0464aa4de8b` | `18e410aca71c0523f8a445e9da03cb4c95661e493df0af938fe772eb88b31375` |
| S3A0 | G12 | `e7f74310-fdbf-4143-b665-13a3b4f39dc5` | `0331f6114c0980d18c2febab0381c25cce15faa9a17703ad64525d7cef3b149c` |
| S3A3 | G01 | `0d63271d-7542-45d0-ba4b-387591816863` | `aebb4c618215af8b4a2f481471b0a5876d2bc1122df01d77405e33beef906ff9` |
| S3A3 | G02 | `0b97dfb0-6eb6-417f-a762-c2111eb13062` | `2c8bb5b6940ff9fc6deaaa92faa0d8d6e1d52e7033200f61c5886fc2b5c2f88f` |
| S3A3 | G03 | `0ae05644-675f-4824-85ab-70ce9837e2c4` | `02e2c74c4d9c38dd44193d19fb263019591b8e50b41d1d78166848c67f24689d` |
| S3A3 | G04 | `e4439d25-0b94-4203-ad4e-379c7e1773cd` | `b68ffce7e2d893a87e7e2315743fc17f775e5734fbdddf5eb7f15de91eb59677` |
| S3A3 | G05 | `a6cf1727-992a-4dc2-a2a1-c91758dc344b` | `b9dfb7ee908e7f9fced20bbb84a6134c86e5ab4974e8ff12ba91d34364540b41` |
| S3A3 | G06 | `3e326191-b0d9-4e2d-8b6e-d91900a3e90a` | `e7b2591235eae6bab4afa3c29e696c94304c0854023c2f227165312e810cac9b` |
| S3A3 | G07 | `99e83679-3308-4426-a1bc-8a1d2402e609` | `25306c940a52e9135c5dd2fae8a2e2abadf58987b0a83b047269f3a92dbc945d` |
| S3A3 | G08 | `3b183844-487f-4dd3-906e-ceefa003990d` | `ed9f33531b7d02f5acf68fe5a6740bb886d52734db7526d2ad53e540160adb41` |
| S3A3 | G09 | `16e08647-acd0-4b08-b5eb-3326863004e9` | `6324fb96d42447e52285b4a693ef9a3e0f2676dfaa50bc8b9e80b9e8eb025045` |
| S3A3 | G10 | `12d6de9f-8ff1-4a78-8383-dbc56eccd6aa` | `eb714029221dc9c182251334d5519cd479cff7513f9226992717c5b2aa8ea1fd` |
| S3A3 | G11 | `796efc1c-5f7f-4c5f-a894-79e1ffee39dc` | `ace841196fb7f0c285e5db4df2ee9ec8ee600915340c4d11a0d26600e0a7b305` |
| S3A3 | G12 | `d366e09b-27ee-4402-a0a6-d09977e44beb` | `9b55c81875627c85b2754ad27ff611b2913047e8995b04c5da21b9a2558eee88` |
