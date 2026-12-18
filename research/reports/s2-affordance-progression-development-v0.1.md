# EUCLID: S2 affordance progression development report

Version: 0.1  
Date: 2026-12-18  
Classification: Development evidence; comparative feasibility  
Series: U1 batch 04

## Executive summary

All 12 goals failed at S2A0; all 12 succeeded at each of S2A1–A3. Descriptions coincide with modest savings in requests and errors at A1 relative to S1, but no aggregate achievement improvement. S0A2 remains the sole nondominated U1 condition. The U1 matrix is complete.

## 1. Purpose and configuration

S2 adds descriptions to S1 titles and conventional domain vocabulary. S3 additionally supplies formal constraints. A0 advertises no affordances; A1 adds relation and URI; A2 adds HTTP method; A3 adds input definitions and applicable request media type. U1 obscures non-entry URI paths per run. Conventional vocabulary and the supplied entry point remain available. This batch addresses RQ1 (runtime information dependency), RQ2 (operational efficiency) and RQ3 (representation sufficiency).

Requested model: glm-5.3 via Ollama Cloud; temperature 0; seed 42; num_ctx 65536; num_predict 1024; raw false. Limits: 30 steps, 30 HTTP requests, 300 seconds. The generic harness, Tasks fixture and independent reference-goal evaluator are retained. Retrieval achievement is evaluated from acquired information and state preservation; mutation achievement from expected final business state. Termination is evaluated separately. Recorded controls, configuration and specification fingerprints are consistent across all 240 cumulative run records.

| Specification | Version | SHA-256 |
|---|---|---|
| fixture | 0.1 | `6e58b389d25cc89123d1262c9bede04e68cc0cea7caea586ae7e73429ffe9e24` |
| goals | 0.4 | `6fbe1f2fabb211a65ac69a2380b65983638359897f726141efe17cb63c819661` |
| registry | 0.3 | `bb49550df479d09bda2ec5d09073f76c74ce4679fe5eb44aac6abdb67d484b92` |
| examples | — | `1fc46ced42da3f79a935ce87bfc7de7f4aa63363c974af3e5ccf979d471a5816` |

## 2. Results

| Measurement | S2A0 | S2A1 | S2A2 | S2A3 |
| --- | --- | --- | --- | --- |
| Goals achieved | 0/12 | 12/12 | 12/12 | 12/12 |
| Model calls | 130 | 55 | 55 | 54 |
| HTTP requests | 118 | 43 | 43 | 42 |
| HTTP errors | 106 | 2 | 1 | 0 |
| Input tokens | 111,586 | 69,230 | 76,901 | 91,720 |
| Output tokens | 48,350 | 14,439 | 12,459 | 10,351 |
| Logical tokens | 159,936 | 83,669 | 89,360 | 102,071 |
| Tokens per attempt | 13,328.00 | 6,972.42 | 7,446.67 | 8,505.92 |
| Reported cached input share | 82.4% | 62.0% | 62.9% | 61.9% |

## 3. Adjacent affordance contrasts

| Transition | Achievement | Logical tokens | Relative tokens | Requests | Errors |
| --- | --- | --- | --- | --- | --- |
| S2A0 → S2A1 | +100 pp | -76,267 | -47.7% | -75 | -104 |
| S2A1 → S2A2 | +0 pp | +5,691 | +6.8% | +0 | -1 |
| S2A2 → S2A3 | +0 pp | +12,711 | +14.2% | -1 | -1 |

S2 differs from the other semantic levels: A2 reduces errors by one but increases logical expenditure relative to A1. A3 removes the remaining error at additional token cost.

## 4. Adjacent semantic contrasts

| Transition | Achievement | Logical tokens | Relative tokens | Requests | Errors |
| --- | --- | --- | --- | --- | --- |
| S1A0 → S2A0 | +0 pp | -206 | -0.1% | +3 | +5 |
| S1A1 → S2A1 | +0 pp | +2,180 | +2.7% | -3 | -1 |
| S1A2 → S2A2 | +0 pp | +14,080 | +18.7% | +0 | +1 |
| S1A3 → S2A3 | +0 pp | +21,957 | +27.4% | +0 | +0 |
| S2A0 → S3A0 | +0 pp | +31,941 | +20.0% | +14 | +14 |
| S2A1 → S3A1 | +0 pp | +9,755 | +11.7% | +1 | +0 |
| S2A2 → S3A2 | +0 pp | -1,939 | -2.2% | -1 | +0 |
| S2A3 → S3A3 | +0 pp | +14,423 | +14.1% | +0 | +0 |

Descriptions and formal constraints show mixed operational effects. Total expenditure includes repeated input and output; annotation size alone cannot explain these contrasts.

## 5. Address provenance and operational inference

| Provenance | S2A0 | S2A1 | S2A2 | S2A3 |
| --- | --- | --- | --- | --- |
| E | 12 | 12 | 12 | 12 |
| A | 0 | 28 | 29 | 29 |
| R | 0 | 3 | 2 | 1 |
| D | 1 | 0 | 0 | 0 |
| M | 105 | 0 | 0 | 0 |
| I | 0 | 0 | 0 | 0 |
| opaqueVerified | 0 | 31 | 31 | 30 |

All 92 opaque requests have analyzer-verified prior disclosure. At A0 the manufactured rate is 105/106 (99.1%), excluding entry and indeterminate requests. Three errors in successful conditions were inspected in raw traces: G02/S2A1 returned 400 Invalid input; G09/S2A1 returned 405 with Allow: POST; G12/S2A2 returned 400 Invalid input. All achieved their goals. The Allow header supplies additional method information beyond the initial A1 affordance.

## 6. Pareto analysis

S0A2 remains the sole nondominated U1 condition under the analyzer’s five objectives. State mismatch is an evaluator-reported proxy, not a count of unintended mutations. See the consolidated report for all conditions.

## 7. Prospective expectations

| Expectation | Observed assessment |
| --- | --- |
| S2A0 insufficient | Consistent: 0/12 |
| S2A1–A3 comparable achievement | Consistent: 12/12 each |
| S2A1 improved method inference | One 405 versus three at S1A1; one additional 400 |
| S2A2 improved input selection | One 400 versus zero errors at S1A2; no improvement established |
| Additional expenditure may be offset by recovery savings | Mixed; A1 requests decrease but tokens increase |
| Limited A3 achievement benefit | Unchanged achievement; one fewer error and request at higher token cost |

## 8. Research implications

RQ1: no manufactured addresses at A1–A3. RQ2: descriptions show mixed operational benefits; explicit methods do not uniformly reduce tokens. RQ3: A1 remains the observed achievement threshold, with S0A2 the measured efficiency preference.

## 9. Evidence and validation

Archive `u1-batch-04-review.zip`, SHA-256 `edafdb1b7f5c70a580c16056fed7051ffc94493193cfaeedb20501a3f17ecb42`. All 48 new raw trace digests match the cumulative provenance records; all 240 cumulative provenance digests were also located in the seven supplied raw-evidence archives. Nine analytical outputs are present; issues.json is empty. Recorded configuration, controls and specification are each consistent across 240 run records. Selected raw error events were inspected; classifications were not independently replayed. Analyzer increment 04.

## 10. Limitations

One hosted model, one selected trial per goal and condition, one familiar domain, sequential execution, unverified model artifact and effective provider settings. Cache accounting semantics and actual financial/computational costs are unverified. Apparatus revision identifiers are unavailable. The suite excludes state-dependent lifecycle rules and conditional affordance availability. Final-state evaluation cannot rule out transient effects. Comprehensive independent classification replay and formal analyzer acceptance remain outstanding. No causal or statistical reliability claim is warranted.

## 11. Next steps

Review the consolidated U1 report before additional experiments. No new batch is authorized by this report.
