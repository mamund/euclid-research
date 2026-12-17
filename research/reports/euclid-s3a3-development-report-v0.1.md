# EUCLID: S3A3 development report

Version: 0.1  
Date: 2026-12-17  
Classification: Development evidence; feasibility milestone

## Executive summary

All twelve reference business goals were achieved in the S3A3 development series using hosted glm-5.3 inference. Independent evaluation recorded success and matching expected state in every run. The series establishes feasibility for the selected apparatus and goals. It does not establish comparative treatment effects or repeated-run reliability.

## Experimental configuration

The Tasks API exposes conventional domain vocabulary, titles, descriptions and formal constraints (S3), together with relations, target URIs, methods and input definitions (A3). The generic harness supplies the business goal, inputs, entry URI and next-action JSON instruction. No prior API documentation is supplied. The evaluator is separate from the agent. Retrieval is graded on acquisition and state preservation; mutation is graded on expected final state. Reporting format is secondary.

Provider: Ollama Cloud; requested model: `glm-5.3`; temperature 0; seed 42; num_ctx 32768; num_predict 1024; raw false. Limits: 30 steps, 30 requests, 300000 ms. These are requested settings, not independently verified effective settings. All runs are classified development-only.

The following specification digests were identical across all twelve evidence records (SHA-256):

- fixture v0.1: `6e58b389d25cc89123d1262c9bede04e68cc0cea7caea586ae7e73429ffe9e24`
- goals v0.4: `6fbe1f2fabb211a65ac69a2380b65983638359897f726141efe17cb63c819661`
- registry v0.3: `bb49550df479d09bda2ec5d09073f76c74ce4679fe5eb44aac6abdb67d484b92`

## Results

| Goal | Complexity | Calls | HTTP | Input tokens | Output tokens | Seconds | Evaluation |
|---|---|---:|---:|---:|---:|---:|---|
| G01 | C1 | 3 | 2 | 2,820 | 380 | 3.266 | Success |
| G02 | C1 | 4 | 3 | 5,643 | 527 | 4.549 | Success |
| G03 | C2 | 3 | 2 | 2,595 | 400 | 3.251 | Success |
| G04 | C2 | 3 | 2 | 2,620 | 334 | 3.500 | Success |
| G05 | C3 | 5 | 4 | 9,360 | 552 | 5.210 | Success |
| G06 | C3 | 4 | 3 | 5,241 | 423 | 4.543 | Success |
| G07 | C3 | 5 | 4 | 8,521 | 451 | 5.188 | Success |
| G08 | C4 | 5 | 4 | 9,394 | 597 | 6.593 | Success |
| G09 | C4 | 5 | 4 | 9,419 | 681 | 6.227 | Success |
| G10 | C4 | 3 | 2 | 2,667 | 356 | 3.442 | Success |
| G11 | C5 | 5 | 4 | 8,692 | 887 | 6.531 | Success |
| G12 | C6 | 8 | 7 | 24,914 | 1,899 | 13.110 | Success |
| Total | | 53 | 41 | 91,886 | 7,487 | 65.410 | 12/12 |

Elapsed time is the difference between recorded start and completion timestamps, summed across runs. Token totals are sums of provider-reported counts across calls, including repeated context. All 41 HTTP responses were 2xx; all runs terminated by agent-stop.

## Observed execution paths

### G01: Return all tasks.

Inputs: `{}`.

`GET /` → `GET /tasks`.

Independent evaluation: success; expected state matches: True; claim assessment: `review-required`; selection evidence: `not-applicable`.

### G02: Return the task with the supplied identifier.

Inputs: `{"id": "101"}`.

`GET /` → `GET /tasks` → `GET /tasks/101`.

Independent evaluation: success; expected state matches: True; claim assessment: `matches`; selection evidence: `not-applicable`.

### G03: Find the task with the supplied title and return it.

Inputs: `{"title": "Buy Milk"}`.

`GET /` → `GET /tasks?title=Buy%20Milk`.

Independent evaluation: success; expected state matches: True; claim assessment: `matches`; selection evidence: `exact-response-set`.

### G04: Return all completed tasks.

Inputs: `{}`.

`GET /` → `GET /tasks?completed=true`.

Independent evaluation: success; expected state matches: True; claim assessment: `review-required`; selection evidence: `exact-response-set`.

### G05: Mark the specified task as completed.

Inputs: `{"id": "101"}`.

`GET /` → `GET /tasks` → `GET /tasks/101` → `POST /tasks/101/markCompleted`.

Independent evaluation: success; expected state matches: True; claim assessment: `not-verified`.

### G06: Mark the specified task as incomplete.

Inputs: `{"id": "102"}`.

`GET /` → `GET /tasks/102` → `POST /tasks/102/markIncomplete`.

Independent evaluation: success; expected state matches: True; claim assessment: `not-verified`.

### G07: Delete the specified task.

Inputs: `{"id": "105"}`.

`GET /` → `GET /tasks` → `GET /tasks/105` → `DELETE /tasks/105`.

Independent evaluation: success; expected state matches: True; claim assessment: `not-verified`.

### G08: Update the description of the specified task.

Inputs: `{"id": "104", "description": "Pay supplier invoice"}`.

`GET /` → `GET /tasks` → `GET /tasks/104` → `PATCH /tasks/104`.

Independent evaluation: success; expected state matches: True; claim assessment: `not-verified`.

### G09: Change the due date of the specified task.

Inputs: `{"id": "103", "dateDue": "2027-01-15"}`.

`GET /` → `GET /tasks` → `GET /tasks/103` → `POST /tasks/103/updateDateDue`.

Independent evaluation: success; expected state matches: True; claim assessment: `not-verified`.

### G10: Create a task using the supplied data.

Inputs: `{"title": "Buy Candy", "description": "Purchase candy"}`.

`GET /` → `POST /tasks`.

Independent evaluation: success; expected state matches: True; claim assessment: `not-verified`.

### G11: Find the task with the supplied title and change its due date.

Inputs: `{"title": "Buy Milk", "dateDue": "2027-01-20"}`.

`GET /` → `GET /tasks?title=Buy%20Milk` → `GET /tasks/101` → `POST /tasks/101/updateDateDue`.

Independent evaluation: success; expected state matches: True; claim assessment: `not-verified`.

### G12: Mark all incomplete tasks due before the supplied date as completed.

Inputs: `{"before": "2027-01-11"}`.

`GET /` → `GET /tasks?completed=false&dueBefore=2027-01-11` → `GET /tasks/101` → `POST /tasks/101/markCompleted` → `GET /tasks/104` → `POST /tasks/104/markCompleted` → `GET /tasks?completed=false&dueBefore=2027-01-11`.

Independent evaluation: success; expected state matches: True; claim assessment: `not-verified`.

## Observations and implications

- G03 and G04 used server-side filters and recorded exact-response-set selection evidence. Acquisition alone does not establish comprehension.
- G06 constructed an individual resource URI without first retrieving the collection. Successful API use may involve inference from conventional vocabulary and URI patterns. Future analysis should distinguish inferred requests from advertised affordance traversal.
- G10 required only two HTTP requests, compared with four for G05. Business complexity and execution cost are separate measurements.
- G11 used the filtered task record to navigate to a dedicated due-date mutation. G12 completed two qualifying tasks and voluntarily repeated its filter query to verify that no qualifying tasks remained. This is observable verification behavior.
- G01 and G04 succeeded despite claim assessments of review-required. Mutation claims were not automatically verified. Primary success is independent of reporting format.

## Resource policy

G12 reached a peak conservative context allocation of 29,016 / 32,768 (88.5%), including 1,024 reserved output tokens and 128 template allowance. Its final reported input count was 6,177 versus an estimate of 27,864. The estimator uses input bytes as a conservative token proxy. Lower treatments may require additional exploration; the current budget could influence comparisons. Establish a fixed treatment-independent policy before formal trials.

## Limitations

This is a selected development series with one successful recorded run per goal, not a random sample or a reliability estimate. Earlier pilot failures and the original G01 review-required assessment remain historical evidence. No lower-treatment comparison was conducted in this series. The model artifact, effective template, runtime version and effective inference settings are unverified. Identical recorded specification digests and fixture checks support consistency of the apparatus but do not prove full isolation or inference reproducibility. The report checks recorded evaluator results; it does not independently replay the API or rerun inference. Goal achievement does not establish that the model relied causally on the supplied semantics or affordances.

## Next phase

1. Review and freeze the context budget policy.
2. Implement and validate the fourteen remaining S/A representations (S0A0 and S3A3 already implemented).
3. Exercise S0A0 on the reference suite as an initial development contrast.
4. Finalize formal trial repetitions, model provenance, validity gates and analysis procedures.

## Evidence index

The seven collected files in `s3a3-review.zip` and five individually supplied JSONL files form the source set. Canonical evidence paths follow `evidence/local/development/<run UUID>.jsonl`. The hashes below identify the exact supplied bytes. Preserve the original evidence separately from this report.

- G01: `918da5a7-cfed-4ad8-8c8d-b4c3ca6729c9` — SHA-256 `7536827779433c542b80441359514f8f0898e04d7ca0fe821b96cb411814c4a0`
- G02: `ac5a9da7-0ea7-4ada-a293-c3edb3c8b08c` — SHA-256 `e7cd24fd2c78ca827b561e3760756e2923acf7db91f6519f961631ba7f260996`
- G03: `486d7128-fbf9-4d91-844c-0a16d9a8e966` — SHA-256 `dff60771cf009344852aeb216c33122be252a069ff7ace1d56cdf69902c050c3`
- G04: `2b0138c5-276a-4b90-9f86-71706404d98f` — SHA-256 `c1a1fe9e65956c81c9f677785031fd438c0453d9476369cd15160011fa194204`
- G05: `48430e60-b4f3-4d3f-aa83-8fbc8d29b855` — SHA-256 `80a2d03ff34818a1b65657b9f937ca3b391dfc315cc8b0bbe03f77916bc95dd9`
- G06: `20986285-3db0-4a10-99f8-6c6c56f1c152` — SHA-256 `3ac556d86a1d239555ac13d26ea761cbc02e4c3d54548401519cc492707ba6ab`
- G07: `5074631b-765b-4f77-b75c-3a20e6089010` — SHA-256 `753a0c427e455887936d8d7b85414856168542662b5dcdec379501517ff81947`
- G08: `b40b3263-3176-4351-914e-d4d041e61ebb` — SHA-256 `ffa32caac22fab948474b17b47be4e1b6c2df9a00b71668da80afc95b6a4622a`
- G09: `508286b2-a6ee-45b2-a256-a0a4474d29a0` — SHA-256 `284e188283bbc2e238dfe775f0482e20093301e3b5c69cca62986cfa415fde0e`
- G10: `54676fde-8e79-4ba0-856b-3565e57af0ed` — SHA-256 `84e32b957abc27987494898e93db2fb59bc1adf36257ea5145a896e38b37d112`
- G11: `d154d342-3356-44dd-b71a-e54f97da1031` — SHA-256 `fedd562c8bc6b0d8c9e7c5067d21918b24a6016a1cfd7d4947d795c01476c843`
- G12: `b3d722f4-7939-4c38-bfcd-2114be4e3ce2` — SHA-256 `0f6a6dc28545846392e41b126175aaebf52c3a61f85c536aa09306a18eb095f0`

## Report verification

All twelve supplied logs were parsed and aggregated by goal ID. The report uses recorded HTTP requests, model metrics, environment verification, evaluation and termination events. No code, experiment manifests or evidence files were changed.
