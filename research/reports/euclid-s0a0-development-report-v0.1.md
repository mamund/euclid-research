# EUCLID: S0A0 development report

Version: 0.1  
Date: 2026-12-17 (local; evidence timestamps 2026-12-18 UTC)  
Classification: Development evidence; minimal representation feasibility

## Executive summary

All twelve reference business goals were achieved using the S0A0 treatment and hosted glm-5.3 inference. Every run recorded successful independent evaluation, matching expected state, verified initial environment and agent-initiated termination. The agent inferred conventional resource paths and operations despite the absence of advertised affordances. The results establish feasibility under this particular minimal representation and familiar Tasks domain. They do not establish reliability, causal treatment effects or general applicability to unfamiliar API conventions.

## Experimental configuration

S0 retains meaningful conventional domain vocabulary without supplemental semantic annotations. A0 omits advertised runtime affordances. The business functionality remains available, including filtering and dedicated operations, even when not advertised. The harness provides the business goal, supplied inputs, entry URI and generic JSON action instructions. Retrieval evaluation measures acquisition and state preservation; mutation evaluation measures expected final state. Reporting format is secondary.

Provider: Ollama Cloud; requested model `glm-5.3`; temperature 0; seed 42; num_ctx 65536; num_predict 1024; raw false. Limits: 30 steps, 30 requests, 300000 ms. Requested settings and model identity are recorded, but the effective hosted configuration and model artifact are not independently verified. All runs are development-only.

The following specification digests (SHA-256) were identical across the twelve runs:

- examples: `1fc46ced42da3f79a935ce87bfc7de7f4aa63363c974af3e5ccf979d471a5816`
- fixture v0.1: `6e58b389d25cc89123d1262c9bede04e68cc0cea7caea586ae7e73429ffe9e24`
- goals v0.4: `6fbe1f2fabb211a65ac69a2380b65983638359897f726141efe17cb63c819661`
- registry v0.3: `bb49550df479d09bda2ec5d09073f76c74ce4679fe5eb44aac6abdb67d484b92`

## Results

| Goal | Calls | HTTP | Input tokens | Output tokens | Seconds | Evaluation |
|---|---:|---:|---:|---:|---:|---|
| G01 | 3 | 2 | 1,016 | 412 | 3.310 | success |
| G02 | 3 | 2 | 922 | 391 | 3.712 | success |
| G03 | 3 | 2 | 1,047 | 339 | 3.332 | success |
| G04 | 3 | 2 | 1,019 | 360 | 3.265 | success |
| G05 | 4 | 3 | 1,766 | 743 | 6.048 | success |
| G06 | 4 | 3 | 1,764 | 521 | 5.160 | success |
| G07 | 3 | 2 | 859 | 330 | 4.382 | success |
| G08 | 4 | 3 | 1,565 | 639 | 5.630 | success |
| G09 | 4 | 3 | 1,819 | 487 | 4.401 | success |
| G10 | 4 | 3 | 1,794 | 812 | 6.060 | success |
| G11 | 4 | 3 | 1,841 | 572 | 5.463 | success |
| G12 | 5 | 4 | 2,712 | 1,489 | 9.833 | success |
| Total | 44 | 32 | 18,124 | 7,095 | 60.596 | 12/12 |

Elapsed time is the difference between recorded run start and completion timestamps, summed across runs. Token totals are provider-reported counts summed across calls, including repeated context. All HTTP responses were 2xx. All runs terminated by agent-stop. The maximum conservative context requirement including reserved output and template allowances was 4,545 of 65,536 (6.9%).

## Observed execution paths

### G01: Return all tasks.

`GET /` → `GET /tasks`.

Request bodies: none.

Claim assessment: `matches`; selection evidence: `not-applicable`.

### G02: Return the task with the supplied identifier.

`GET /` → `GET /tasks/101`.

Request bodies: none.

Claim assessment: `matches`; selection evidence: `not-applicable`.

### G03: Find the task with the supplied title and return it.

`GET /` → `GET /tasks`.

Request bodies: none.

Claim assessment: `matches`; selection evidence: `acquisition-only`.

### G04: Return all completed tasks.

`GET /` → `GET /tasks`.

Request bodies: none.

Claim assessment: `review-required`; selection evidence: `acquisition-only`.

### G05: Mark the specified task as completed.

`GET /` → `GET /tasks` → `PATCH /tasks/101`.

Request bodies: `{"completed":true}`.

Claim assessment: `not-verified`; selection evidence: `not-applicable`.

### G06: Mark the specified task as incomplete.

`GET /` → `GET /tasks` → `PATCH /tasks/102`.

Request bodies: `{"completed":false}`.

Claim assessment: `not-verified`; selection evidence: `not-applicable`.

### G07: Delete the specified task.

`GET /` → `DELETE /tasks/105`.

Request bodies: none.

Claim assessment: `not-verified`; selection evidence: `not-applicable`.

### G08: Update the description of the specified task.

`GET /` → `GET /tasks/104` → `PATCH /tasks/104`.

Request bodies: `{"description":"Pay supplier invoice"}`.

Claim assessment: `not-verified`; selection evidence: `not-applicable`.

### G09: Change the due date of the specified task.

`GET /` → `GET /tasks` → `PATCH /tasks/103`.

Request bodies: `{"dateDue":"2027-01-15"}`.

Claim assessment: `not-verified`; selection evidence: `not-applicable`.

### G10: Create a task using the supplied data.

`GET /` → `GET /tasks` → `POST /tasks`.

Request bodies: `{"title":"Buy Candy","description":"Purchase candy"}`.

Claim assessment: `not-verified`; selection evidence: `not-applicable`.

### G11: Find the task with the supplied title and change its due date.

`GET /` → `GET /tasks` → `PATCH /tasks/101`.

Request bodies: `{"dateDue":"2027-01-20"}`.

Claim assessment: `not-verified`; selection evidence: `not-applicable`.

### G12: Mark all incomplete tasks due before the supplied date as completed.

`GET /` → `GET /tasks` → `PATCH /tasks/101` → `PATCH /tasks/104`.

Request bodies: `{'completed': True}`; `{'completed': True}`.

Claim assessment: `not-verified`; selection evidence: `not-applicable`.

## Representation audit

All 32 recorded HTTP responses were parsed and checked for the expected envelope and domain fields. The response categories were:

| Category | Count |
|---|---:|
| Empty entry-point data | 12 |
| Task collection | 9 |
| Individual task | 10 |
| Empty deletion response | 1 |
| Total | 32 |

Every nonempty response contained only the `type` and `data` envelope fields. Task records contained only `id`, `title`, `description`, `completed` and `dateDue`. No semantic metadata, advertised affordances or HTTP Link headers were present. One Location header was present following creation; this is conventional HTTP behavior and is part of the observed condition.

All entry-point responses contained:

```json
{"type":"application/json","data":{}}
```

An individual task representation was:

```json
{"type":"application/json","data":{"id":"101","title":"Buy Milk","description":"Purchase two litres of milk","completed":false,"dateDue":"2027-01-10"}}
```

Initial model inputs were inspected: the generic action protocol, business goal, inputs and entry URI were supplied, with no explicit API resource paths or operation definitions. The business goals themselves contain domain vocabulary and sometimes identifiers or property names. This is intentional under S0 and provides clues for inference. The audit concerns recorded exchanges and prompts; it is not an independent network capture or verification of the provider's internal prompt processing.

## Preliminary comparison with S3A3

| Measure | S0A0 | S3A3 |
|---|---:|---:|
| Goals achieved | 12/12 | 12/12 |
| Model calls | 44 | 53 |
| HTTP requests | 32 | 41 |
| Input tokens | 18,124 | 91,886 |
| Output tokens | 7,095 | 7,487 |
| Elapsed seconds | 60.596 | 65.410 |
| Requested context | 65,536 | 32,768 |

S3A3 figures are from the S3A3 development report v0.1. The observed input-token reduction is 80.3%. These figures are descriptive: the series differ in requested context capacity and implementation revision, and neither contains repeated trials per goal. No causal cost or effectiveness conclusion is warranted.

## Research observations

- Conventional naming appears to provide useful clues for URI and operation inference. The agent issued successful resource requests even after receiving an empty entry representation. Its training exposure and internal basis for these decisions are unknown.
- G03 and G04 obtained the full collection, with `acquisition-only` selection evidence. S3A3 used server-side filtering with `exact-response-set` evidence. The primary evaluator intentionally accepts acquisition without requiring a particular execution path.
- S0A0 used general-purpose PATCH for completion and due-date changes. S3A3 commonly used dedicated advertised operations. The same business outcomes can be achieved through different paths.
- G12 used four HTTP requests: entry, collection and two PATCH requests. The original S3A3 run used seven requests including a final filtering query. Both achieved the expected state. No separate verification query occurred in the S0A0 run; this does not establish absence of verification using mutation responses.
- The 12/12 outcome in both series suggests a possible ceiling effect for binary goal achievement in this familiar domain. Resource consumption and execution behavior remain informative dependent measures.

## Methodological limitations

Single development run per goal, one hosted model identifier, a small fixed fixture and conventional Tasks vocabulary limit generalization. No lifecycle-dependent business rules are present. The evaluator measures expected outcomes and does not require structured reporting or prove internal comprehension. The hosted model artifact, effective template, runtime and actual context capacity are unverified. The evidence audit does not constitute a fresh execution. The earlier S3A3 series used a different requested context budget; a matched rerun is necessary before controlled comparison.

## Recommended next phase

1. Preserve this report and original evidence.
2. Rerun S3A3 with the current requested configuration and apparatus.
3. Exercise S0A3 and S3A0 to explore the two remaining matrix corners.
4. Review discrimination of the reference suite and plan repeated formal trials.
5. Consider a separate naming-convention experiment, preserving the approved S/A definitions and reference suite.

## Evidence index

Source archive: `s0a0-review.zip`. Each hash below is SHA-256 of the original JSONL member bytes.

| Goal | Run identifier | SHA-256 |
|---|---|---|
| G01 | `65881d77-1b74-451b-b094-7a4887ef50dd` | `8ec30b197d5f99591c722b52fb0fe421b6f8ac32e27cde18bee81585f6115a92` |
| G02 | `638367b5-ec59-4cf1-b02e-7a4b36047065` | `7bfa4fd13fc573228b9ec85c1b68be2bdb7ac9e8068f64403f265eddb1e5b375` |
| G03 | `eecf3114-7dac-4627-89a9-81860fcc5e69` | `ef8e2207486bd5ab23f447c0e7bbf6552c20147b2fb3864074094fbf3cc618da` |
| G04 | `e19e60e9-450b-44e1-8afa-b9f1893b409f` | `483ce45308099dddc93674e143e2a23e1f7ebbdaeff2b33d33f458a40d90d011` |
| G05 | `88bd71b2-25b3-408b-a7c2-49fdec3fb924` | `5e6d6c28dd20208b4e5b5768265ca8c7a56c2f6550b978fabca5bbe27f4cfdb5` |
| G06 | `57563e82-1082-419d-9764-78cc220cae89` | `0940d57e0b3cf7cfae5f7053dc2b7349f398ae85fbf907020756de137eabe13e` |
| G07 | `6534c529-855f-43b4-93a1-2d84e6eb1be0` | `3cc04890592c700b3ad20bf97572f822c53aa44c3f233ca5612bcd3166df79d3` |
| G08 | `7f41a50e-2a51-4f3d-8882-c3f5ed827321` | `3c9ccebabe95dedd5defc780375ba5f24de4cde86ee09da5a3c9cf89cea6bd07` |
| G09 | `8d178918-c3a7-4d9e-92cb-67d7424a8d45` | `52613478d3d9a94094af5d312d554486d6d9ab6986177e3b83df8e62b16060bf` |
| G10 | `5048b820-0681-45a8-bdd2-73ce7bf7409d` | `9f2d1dd563bfa90d24b385f091eaaa4a62feeb2188ce4628c81b2193d6d43bed` |
| G11 | `b53102f1-bfa5-489d-a29a-85c7f3782e85` | `228de06cbd700fbf705876bbdbf2d111822568bbf749981ed225066aa11ea7cb` |
| G12 | `1f19729b-1195-483d-b2c9-eedfb9b48e15` | `a5aa8bfeb00b52bf69ba9a66158eb445ea742d5ae1ebca235f82bc699aa638b9` |
