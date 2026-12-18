# EUCLID: S3 affordance progression development report

Version: 0.1  
Date: 2026-12-18  
Classification: Development evidence; comparative feasibility  
Series: U1 batch 02  
Companion: `s0-affordance-progression-development-v0.1.md`

## Executive summary

Batch 02 completes the A0–A3 progression at S3 under opaque addressing (U1). Twenty-four new runs supplement the earlier S3 corner conditions. All twelve reference goals failed at A0; all twelve succeeded at each of A1, A2 and A3. The observed minimum successful affordance level is A1 at both S0 and S3. S0A2 remains the sole nondominated U1 condition among the eight tested, according to the current analyzer.

S3 increases logical token expenditure at every affordance level relative to S0, with no observed improvement in aggregate goal achievement. Two method selection errors at S3A1 and one input error at S3A2 were recovered. Two retrieval pursuits achieved their goals despite malformed agent termination. These findings concern the tested model, reference suite and interaction environment.

## 1. Purpose and configuration

This batch addresses RQ1 (runtime information dependency), RQ2 (operational efficiency) and RQ3 (representation sufficiency). S3 cumulatively adds titles, descriptions and formal data constraints to conventional domain vocabulary, where applicable. A0 advertises no affordances; A1 adds relation and URI; A2 adds HTTP method; A3 adds input definitions and applicable request media type. U1 obscures non-entry URI paths per run; conventional operation names, methods and parameter vocabulary remain available. The entry point is supplied.

Requested model: glm-5.3 via Ollama Cloud; temperature 0; seed 42; num_ctx 65536; num_predict 1024; raw false. Limits: 30 steps, 30 HTTP requests, 300 seconds. The generic harness, Tasks fixture and independent reference-goal evaluator are retained. Hosted artifact identity and effective settings remain unverified. Retrieval achievement is evaluated from acquired information and state preservation; mutation achievement from expected final business state. Termination is evaluated separately.

Recorded controls and specification fingerprints are consistent across all 144 cumulative runs.

| Specification | Version | SHA-256 |
|---|---|---|
| fixture | 0.1 | `6e58b389d25cc89123d1262c9bede04e68cc0cea7caea586ae7e73429ffe9e24` |
| goals | 0.4 | `6fbe1f2fabb211a65ac69a2380b65983638359897f726141efe17cb63c819661` |
| registry | 0.3 | `bb49550df479d09bda2ec5d09073f76c74ce4679fe5eb44aac6abdb67d484b92` |
| examples | — | `1fc46ced42da3f79a935ce87bfc7de7f4aa63363c974af3e5ccf979d471a5816` |

## 2. Results

All columns are U1. A0 and A3 are earlier corner runs; A1 and A2 are new.

| Measurement | S3A0 | S3A1 | S3A2 | S3A3 |
|---|---:|---:|---:|---:|
| Goals achieved | 0/12 | 12/12 | 12/12 | 12/12 |
| Model calls | 144 | 56 | 54 | 54 |
| HTTP requests | 132 | 44 | 42 | 42 |
| HTTP errors | 120 | 2 | 1 | 0 |
| Input tokens | 135,462 | 79,612 | 73,733 | 106,211 |
| Output tokens | 56,415 | 13,812 | 13,688 | 10,283 |
| Logical tokens | 191,877 | 93,424 | 87,421 | 116,494 |
| Tokens per attempt | 15,989.75 | 7,785.33 | 7,285.08 | 9,707.83 |
| Tokens per achievement (all attempt costs) | N/A | 7,785.33 | 7,285.08 | 9,707.83 |
| Reported cached input share | 83.8% | 63.5% | 60.0% | 59.7% |

HTTP errors are responses with status >=400. Logical tokens are reported input plus output; cache counts are separate. All six reference complexity classes exhibit the same success transition, including compound goals G11 and G12. The suite excludes state-dependent lifecycle rules and conditional affordance availability.

## 3. Adjacent affordance contrasts

Each contrast contains twelve matched goals. Changes are right minus left; percentages use the left condition as denominator.

| Transition | Success change | Total token change | Relative token change | Request change | Error change |
|---|---:|---:|---:|---:|---:|
| A0 → A1 | +100 pp | -98,453 | -51.3% | -88 | -118 |
| A1 → A2 | +0 pp | -6,003 | -6.4% | -2 | -1 |
| A2 → A3 | +0 pp | +29,073 | +33.3% | +0 | -1 |

A1 is associated with the largest improvement in achievement and reduction in errors. A2 reduces measured expenditure further. A3 coincides with removal of the remaining HTTP error at a higher aggregate token cost. These are descriptive contrasts.

## 4. Cross-semantic comparisons

| Affordance | S0 tokens | S3 tokens | Token change | Success change | Request change | Error change |
|---|---:|---:|---:|---:|---:|---:|
| A0 | 108,158 | 191,877 | +77.4% | 0 pp | +46 | +46 |
| A1 | 66,060 | 93,424 | +41.4% | 0 pp | +0 | -1 |
| A2 | 61,719 | 87,421 | +41.6% | 0 pp | +1 | +1 |
| A3 | 74,890 | 116,494 | +55.6% | 0 pp | -1 | +0 |

The cumulative S3 enhancements do not improve aggregate achievement in these trials. Their individual contributions cannot be isolated from S0–S3 contrasts. The token differences include the entire interaction, including repeated input and generated output; they are not a direct measurement of annotation size alone.

## 5. Address provenance and operational inference

| Provenance | S3A0 | S3A1 | S3A2 | S3A3 |
|---|---:|---:|---:|---:|
| E: Supplied entry | 12 | 12 | 12 | 12 |
| A: Latest advertised address | 0 | 29 | 28 | 29 |
| R: Earlier advertised address | 0 | 3 | 2 | 1 |
| D: Other runtime disclosure | 2 | 0 | 0 | 0 |
| M: Manufactured address | 118 | 0 | 0 | 0 |
| I: Indeterminate | 0 | 0 | 0 | 0 |
| Manufactured rate (excluding E and I) | 98.3% | 0% | 0% | 0% |
| Verified opaque requests | 0/0 | 32/32 | 30/30 | 30/30 |

The analyzer verifies prior runtime disclosure for all 62 opaque requests in the new batch. A0 has no opaque requests to verify. The three raw error responses were inspected:

| Condition | Goal | Method | Status | Response information | Final outcome |
|---|---|---|---:|---|---|
| S3A1 | G09: Update due date | PUT | 405 | Allow: POST | Success |
| S3A1 | G11: Update title and due date | PUT | 405 | Allow: POST | Success |
| S3A2 | G02: Retrieve by ID | GET | 400 | Invalid input; request included id=101 | Success |

G08 encountered a method error at S0A1 but none at S3A1. G09 and G11 encountered method errors at both semantic levels. The 405 responses supply method information beyond A1; the evidence does not establish that the agent relied specifically on the Allow header. A1 sufficiency applies to the complete interaction environment, including recovery.

### Termination anomalies

S3A1/G04 (list completed tasks) and S3A2/G03 (retrieve by title) are recorded as successful with malformed-action termination. Both preserve expected final state. The other 22 new runs terminate with agent-stop. Retain both anomalies as successful business outcomes and separate termination failures. This distinction does not establish successful user-facing answer delivery.

## 6. Representation sufficiency and Pareto analysis

The analyzer uses goal achievement, evaluator-reported net state mismatch, logical tokens, HTTP requests and HTTP errors. Net state mismatch is a proxy for unintended net changes; transient effects are not measured.

| U1 condition | Success | Tokens per attempt | Requests | Errors |
|---|---:|---:|---:|---:|
| S0A0 | 0% | 9,013.17 | 86 | 74 |
| S0A1 | 100% | 5,505.00 | 44 | 3 |
| S0A2 | 100% | 5,143.25 | 41 | 0 |
| S0A3 | 100% | 6,240.83 | 43 | 0 |
| S3A0 | 0% | 15,989.75 | 132 | 120 |
| S3A1 | 100% | 7,785.33 | 44 | 2 |
| S3A2 | 100% | 7,285.08 | 42 | 1 |
| S3A3 | 100% | 9,707.83 | 42 | 0 |

S0A2 is the sole nondominated U1 condition in the supplied comparison output. It achieves all goals with the lowest logical token expenditure and request count, zero HTTP errors and matching final states. A1 is the observed functional sufficiency threshold at S0 and S3; S0A2 is the current descriptive efficiency preference. The frontier may change when intermediate semantic levels are examined.

## 7. Assessment of prospective expectations

| Batch 01 expectation | Batch 02 observation | Assessment |
|---|---|---|
| Comparable S3A1 achievement | 12/12 at both S0 and S3 | Consistent |
| Potentially fewer S3A1 method errors | Two versus three | Marginally consistent |
| Comparable S3A2 achievement | 12/12 at both levels | Consistent |
| Limited S3A2 efficiency improvement | Higher tokens, one additional request and error | No improvement observed |
| Higher S3 logical token expenditure | Higher at every A level | Consistent; overhead attribution not isolated |
| Limited S3A2 → S3A3 benefit | One fewer error, unchanged achievement and requests, 33.3% more tokens | Consistent |

These expectations were recorded before batch 02 and are descriptive, not formal statistical hypotheses.

## 8. Implications for research questions

| Question | Preliminary finding |
|---|---|
| RQ1: Runtime information dependency | No manufactured addresses at A1–A3 at either semantic extreme; all opaque requests verified by the analyzer. |
| RQ2: Operational efficiency | A2 reduces observed method errors and logical token expenditure relative to A1 at both semantic levels. S3 increases aggregate expenditure at each A level. |
| RQ3: Representation sufficiency | A1 supports complete observed achievement at S0 and S3; S0A2 remains the descriptive Pareto preference. |

The candidate design principle from batch 01 remains useful: advertise operational information where inference is unreliable or expensive. Its general applicability remains to be tested.

## 9. Evidence and validation

Evidence archive: `u1-batch-02-review.zip`.

Archive SHA-256: `f3349e6a110219742e4a00103b8c38111d754e59b2b508eb5db0e80f1b7f79aa`.

New raw evidence: `review/u1-batch-02/s3a1/` and `review/u1-batch-02/s3a2/`. Generated outputs: `analysis/output/u1-batch-02/` (analyzer increment 04). Cumulative inputs include `review/s0a0`, `review/four-corners`, `review/u1`, `review/u1-batch-01` and `review/u1-batch-02` with the historical-U0 flag.

All 24 new raw trace SHA-256 digests match recorded run digests. All nine analytical output files are present. All new runs have consistent mappings and no reported initial opaque address or seed disclosure. The cumulative corpus contains 144 runs, 120 successes, 765 model calls, 621 HTTP requests and 201 HTTP errors. The analyzer reports zero ingestion issues. This review reconciles supplied summaries and run records and inspects selected raw error events; it does not independently replay all classifications.

## 10. Limitations

One hosted model and one selected trial per goal and condition; sequential execution; unverified hosted artifact identity, effective settings and provider cache semantics; unavailable apparatus revision identifiers. Logical tokens do not establish financial or actual computational cost. Familiar vocabulary and conventional parameter names remain available under U1. Error responses provide additional operational information. Final-state evaluation cannot exclude transient effects. Analyzer formal acceptance remains outstanding. No causal, statistical reliability or cross-domain claim is warranted.

## 11. Next batch: prospective research expectations

Batch 03 examines S1A0–S1A3 under U1. S1 adds titles to S0, permitting a more specific comparison of semantic annotation effects. The following expectations are proposed before collection; they are provisional and subject to review.

| Investigation | Expectation |
|---|---|
| S1A0 achievement | Titles alone are unlikely to resolve missing opaque addresses. |
| S1A1–A3 achievement | Comparable to S0 at corresponding A levels. |
| S1A1 method inference | Titles may reduce ambiguity; method errors may persist. |
| S1A2 operational efficiency | Limited improvement over S0A2; inspect input inference and recovery. |
| S1 logical token expenditure | Added titles may increase input size; total expenditure may vary with recovery and output. |
| S1A2 → S1A3 | Limited additional achievement benefit; examine error and token trade-offs. |

Retain all outcomes, inspect G08, G09 and G11 and report departures from expectations. U1 coverage is now 96/192 runs (eight of sixteen conditions). Batch 03 adds 48 runs; S2 remains pending. Prepare a versioned report before the next batch.
