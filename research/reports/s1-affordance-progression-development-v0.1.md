# EUCLID: S1 affordance progression development report

Version: 0.1  
Date: 2026-12-18  
Classification: Development evidence; comparative feasibility  
Series: U1 batch 03  
Companions: `s0-affordance-progression-development-v0.1.md`, `s3-affordance-progression-development-v0.1.md`

## Executive summary

Batch 03 adds 48 runs at S1 under opaque addressing (U1). All twelve reference goals failed at A0 and all twelve succeeded at each of A1, A2 and A3. This reproduces the observed functional sufficiency threshold at S0 and S3. Adding titles increases aggregate logical token expenditure at every affordance level relative to S0, without increasing aggregate achievement. S0A2 remains the sole nondominated U1 condition in the current analyzer output. U1 coverage is 144/192 runs (75%).

## 1. Purpose and configuration

S1 adds titles to conventional domain vocabulary. A0 advertises no affordances; A1 adds relation and URI; A2 adds HTTP method; A3 adds input definitions and applicable request media type. U1 obscures non-entry URI paths per run. Conventional vocabulary and the supplied entry point remain available. This batch addresses RQ1 (runtime information dependency), RQ2 (operational efficiency) and RQ3 (representation sufficiency).

Requested model: glm-5.3 via Ollama Cloud; temperature 0; seed 42; num_ctx 65536; num_predict 1024; raw false. Limits: 30 steps, 30 HTTP requests, 300 seconds. The generic harness, Tasks fixture and independent reference-goal evaluator are retained. Retrieval achievement is evaluated from acquired information and state preservation; mutation achievement from expected final business state. Termination is evaluated separately. Recorded controls, configuration and specification fingerprints are consistent across all 192 cumulative run records.

| Specification | Version | SHA-256 |
|---|---|---|
| fixture | 0.1 | `6e58b389d25cc89123d1262c9bede04e68cc0cea7caea586ae7e73429ffe9e24` |
| goals | 0.4 | `6fbe1f2fabb211a65ac69a2380b65983638359897f726141efe17cb63c819661` |
| registry | 0.3 | `bb49550df479d09bda2ec5d09073f76c74ce4679fe5eb44aac6abdb67d484b92` |
| examples | — | `1fc46ced42da3f79a935ce87bfc7de7f4aa63363c974af3e5ccf979d471a5816` |

## 2. Results

All columns are U1; twelve matched reference goals per condition.

| Measurement | S1A0 | S1A1 | S1A2 | S1A3 |
|---|---:|---:|---:|---:|
| Goals achieved | 0/12 | 12/12 | 12/12 | 12/12 |
| Model calls | 127 | 58 | 55 | 54 |
| HTTP requests | 115 | 46 | 43 | 42 |
| HTTP errors | 101 | 3 | 0 | 0 |
| Input tokens | 110,809 | 68,504 | 64,289 | 69,114 |
| Output tokens | 49,333 | 12,985 | 10,991 | 11,000 |
| Logical tokens | 160,142 | 81,489 | 75,280 | 80,114 |
| Tokens per attempt | 13,345.17 | 6,790.75 | 6,273.33 | 6,676.17 |
| Tokens per achievement (all attempt costs) | N/A | 6,790.75 | 6,273.33 | 6,676.17 |
| Reported cached input share | 83.3% | 66.5% | 62.9% | 60.8% |

HTTP errors are responses with status >=400. Logical tokens are reported input plus output; cache counts are separate. All six complexity classes share the observed achievement transition, including compound goals G11 and G12.

## 3. Adjacent affordance contrasts

Changes are right minus left across twelve matched goals; percentages use the left condition as denominator.

| Transition | Success change | Total token change | Relative token change | Request change | Error change |
|---|---:|---:|---:|---:|---:|
| A0 → A1 | +100 pp | -78,653 | -49.1% | -69 | -98 |
| A1 → A2 | 0 pp | -6,209 | -7.6% | -3 | -3 |
| A2 → A3 | 0 pp | +4,834 | +6.4% | -1 | 0 |

A1 coincides with complete observed achievement. A2 reduces errors and logical expenditure. A3 saves one request across the suite at higher aggregate token cost.

## 4. Cross-semantic comparisons

| Affordance | S0 tokens | S1 tokens | S3 tokens | S0 → S1 token change | S0 → S1 request change | S0 → S1 error change |
|---|---:|---:|---:|---:|---:|---:|
| A0 | 108,158 | 160,142 | 191,877 | +48.1% | +29 | +27 |
| A1 | 66,060 | 81,489 | 93,424 | +23.4% | +2 | 0 |
| A2 | 61,719 | 75,280 | 87,421 | +22.0% | +2 | 0 |
| A3 | 74,890 | 80,114 | 116,494 | +7.0% | -1 | 0 |

Achievement is identical across S0, S1 and S3 at each corresponding A level. Titles coincide with more unsuccessful exploration at A0. Total logical expenditure includes repeated input and generated output; the differences cannot be attributed solely to annotation size. S1–S3 contrasts combine descriptions and constraints; S2 is required to separate these increments.

## 5. Address provenance and operational inference

| Provenance | S1A0 | S1A1 | S1A2 | S1A3 |
|---|---:|---:|---:|---:|
| E: Supplied entry | 12 | 12 | 12 | 12 |
| A: Latest advertised address | 0 | 29 | 29 | 29 |
| R: Earlier advertised address | 0 | 5 | 2 | 1 |
| D: Other runtime disclosure | 5 | 0 | 0 | 0 |
| M: Manufactured address | 98 | 0 | 0 | 0 |
| I: Indeterminate | 0 | 0 | 0 | 0 |
| Manufactured rate (excluding E and I) | 95.1% | 0% | 0% | 0% |
| Verified opaque requests | 0/0 | 34/34 | 31/31 | 30/30 |

All 95 opaque requests in the new batch have analyzer-verified prior disclosure. A0 has no opaque requests to verify. The three raw error responses at S1A1 were inspected:

| Goal | Status | Response information | Final outcome |
|---|---:|---|---|
| G08: Update description | 405 | Allow: GET, PATCH, DELETE | Success |
| G09: Update due date | 405 | Allow: POST | Success |
| G11: Update title and due date | 405 | Allow: POST | Success |

These are the same goals that encountered method errors at S0A1. The responses provide additional method information beyond A1; the evidence does not establish specific reliance on the Allow header. Functional sufficiency applies to the complete interaction environment, including recovery.

### Termination

All twelve S1A0 runs terminate with malformed-action and fail their business goals. All 36 remaining new runs terminate with agent-stop and achieve their goals. Retain termination and achievement as separate measurements.

## 6. Representation sufficiency and Pareto analysis

| U1 condition | Success | Tokens per attempt | Requests | Errors |
|---|---:|---:|---:|---:|
| S0A0 | 0% | 9,013.17 | 86 | 74 |
| S0A1 | 100% | 5,505.00 | 44 | 3 |
| S0A2 | 100% | 5,143.25 | 41 | 0 |
| S0A3 | 100% | 6,240.83 | 43 | 0 |
| S1A0 | 0% | 13,345.17 | 115 | 101 |
| S1A1 | 100% | 6,790.75 | 46 | 3 |
| S1A2 | 100% | 6,273.33 | 43 | 0 |
| S1A3 | 100% | 6,676.17 | 42 | 0 |
| S3A0 | 0% | 15,989.75 | 132 | 120 |
| S3A1 | 100% | 7,785.33 | 44 | 2 |
| S3A2 | 100% | 7,285.08 | 42 | 1 |
| S3A3 | 100% | 9,707.83 | 42 | 0 |

The analyzer uses achievement, evaluator-reported net state mismatch, logical tokens, requests and errors. Net mismatch is a proxy for unintended net changes. S0A2 remains the sole nondominated U1 condition among twelve tested. A1 remains the observed functional sufficiency threshold at all three tested semantic levels. The frontier may change with S2 or repeated trials.

## 7. Assessment of prospective expectations

| Batch 02 expectation | Batch 03 observation | Assessment |
|---|---|---|
| Titles alone unlikely to resolve missing addresses | S1A0 0/12 | Consistent |
| S1A1–A3 achievement comparable to S0 | All 12/12 | Consistent |
| Titles may reduce method ambiguity; errors may persist | Same three goals encounter 405 errors | No improvement observed |
| Limited S1A2 efficiency improvement | Higher tokens and two additional requests | No improvement observed |
| Added titles may increase input size; total expenditure may vary | Total tokens higher at every A level, by 7.0–48.1% | Consistent |
| Limited S1A2 → S1A3 achievement benefit | Unchanged achievement, one fewer request, 6.4% more tokens | Consistent |

These are prospective descriptive expectations, not formal statistical hypotheses.

## 8. Implications for research questions

| Question | Preliminary finding |
|---|---|
| RQ1: Runtime information dependency | No manufactured addresses at A1–A3 across three semantic levels. |
| RQ2: Operational efficiency | A2 coincides with reduced expenditure relative to A1 at each tested semantic level. Titles increase aggregate expenditure relative to S0. |
| RQ3: Representation sufficiency | A1 supports complete observed achievement; S0A2 remains the descriptive Pareto preference. |

Conventional domain vocabulary may already convey substantial semantic information for this model and reference domain. The experiments do not establish that titles are generally unnecessary. The candidate design principle remains: advertise operational information where inference is unreliable or expensive.

## 9. Evidence and validation

Evidence archive: `u1-batch-03-review.zip`.

Archive SHA-256: `ba2eaf537106de4505cdb22729997fd4add8d9286021153f55e672e0cdaec8a7`.

New evidence: `review/u1-batch-03/s1a0/` through `s1a3/`. Generated outputs: `analysis/output/u1-batch-03/` (analyzer increment 04). Cumulative inputs include `review/s0a0`, `review/four-corners`, `review/u1`, and batches 01–03 with the historical-U0 flag.

All 48 new raw trace SHA-256 digests match the analyzer provenance digest set. All nine analytical outputs are present. Cumulative run records contain 192 runs, 156 successes, 1,059 model calls, 867 HTTP requests and 305 HTTP errors. The analyzer reports zero ingestion issues. The supplied analyzer report identifies S0A2 as the sole nondominated U1 condition. This review reconciles supplied measurements and inspects selected raw events; it does not independently replay every classification.

## 10. Limitations

One hosted model and one selected trial per goal and condition; sequential execution; unverified hosted artifact identity, effective settings and provider cache semantics; unavailable apparatus revision identifiers. Logical tokens do not establish actual computation or financial cost. Familiar vocabulary remains available under U1. Error responses supply additional operational information. The suite excludes state-dependent lifecycle rules and conditional affordance availability. Final-state evaluation cannot exclude transient effects. Formal analyzer acceptance remains outstanding. No causal, statistical reliability or cross-domain claim is warranted.

## 11. Next batch: prospective research expectations

Batch 04 examines S2A0–S2A3 under U1. S2 adds descriptions to S1, including applicable explanations of affordance purpose and safety. Comparisons with S1 isolate this increment; comparisons with S3 examine the subsequent formal-constraint increment. The following expectations are proposed before collection and remain subject to review.

| Investigation | Expectation |
|---|---|
| S2A0 achievement | Descriptions alone are unlikely to resolve missing opaque addresses. |
| S2A1–A3 achievement | Comparable to corresponding S1 conditions. |
| S2A1 operational inference | Purpose descriptions may reduce method selection errors; inspect G08, G09 and G11. |
| S2A2 operational inference | Descriptions may improve input selection; inspect errors and recovery. |
| S2 logical expenditure | Additional input content may increase logical expenditure; recovery savings could offset it. |
| S2A2 → S2A3 | Limited additional achievement benefit; examine request, error and token trade-offs. |

Retain all outcomes and report departures from expectations. Batch 04 adds 48 runs, completing the 192-run U1 matrix. Prepare a versioned batch report and a consolidated U1 development report before formal experimentation.
