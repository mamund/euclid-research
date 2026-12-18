# EUCLID: Complete U1 matrix development report

Version: 0.1  
Date: 2026-12-18  
Classification: Development evidence; comparative feasibility

## Executive summary

The complete U1 matrix contains 192 runs across 16 conditions. All 48 A0 pursuits failed; all 144 A1–A3 pursuits achieved their goals. A1 is the observed functional sufficiency threshold at every semantic level. S0A2 is the sole nondominated U1 condition in the current analyzer output. These results establish a development baseline for formal experimental design.

## 1. Configuration and scope

S2 adds descriptions to S1 titles and conventional domain vocabulary. S3 additionally supplies formal constraints. A0 advertises no affordances; A1 adds relation and URI; A2 adds HTTP method; A3 adds input definitions and applicable request media type. U1 obscures non-entry URI paths per run. Conventional vocabulary and the supplied entry point remain available. This batch addresses RQ1 (runtime information dependency), RQ2 (operational efficiency) and RQ3 (representation sufficiency).

Requested model: glm-5.3 via Ollama Cloud; temperature 0; seed 42; num_ctx 65536; num_predict 1024; raw false. Limits: 30 steps, 30 HTTP requests, 300 seconds. The generic harness, Tasks fixture and independent reference-goal evaluator are retained. Retrieval achievement is evaluated from acquired information and state preservation; mutation achievement from expected final business state. Termination is evaluated separately. Recorded controls, configuration and specification fingerprints are consistent across all 240 cumulative run records.

| Specification | Version | SHA-256 |
|---|---|---|
| fixture | 0.1 | `6e58b389d25cc89123d1262c9bede04e68cc0cea7caea586ae7e73429ffe9e24` |
| goals | 0.4 | `6fbe1f2fabb211a65ac69a2380b65983638359897f726141efe17cb63c819661` |
| registry | 0.3 | `bb49550df479d09bda2ec5d09073f76c74ce4679fe5eb44aac6abdb67d484b92` |
| examples | — | `1fc46ced42da3f79a935ce87bfc7de7f4aa63363c974af3e5ccf979d471a5816` |

S0 retains meaningful vocabulary; S1 adds titles; S2 adds descriptions; S3 adds formal constraints. The four historical U0 corner conditions contribute 48 additional runs and are reported separately.

## 2. Complete matrix

| Condition | Achievement | Calls | Requests | Errors | Logical tokens | Tokens/attempt | Manufactured | Opaque verified |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| S0A0 | 0/12 | 98 | 86 | 74 | 108,158 | 9,013.17 | 72 | 0 |
| S0A1 | 12/12 | 56 | 44 | 3 | 66,060 | 5,505.00 | 0 | 32 |
| S0A2 | 12/12 | 53 | 41 | 0 | 61,719 | 5,143.25 | 0 | 29 |
| S0A3 | 12/12 | 55 | 43 | 0 | 74,890 | 6,240.83 | 0 | 31 |
| S1A0 | 0/12 | 127 | 115 | 101 | 160,142 | 13,345.17 | 98 | 0 |
| S1A1 | 12/12 | 58 | 46 | 3 | 81,489 | 6,790.75 | 0 | 34 |
| S1A2 | 12/12 | 55 | 43 | 0 | 75,280 | 6,273.33 | 0 | 31 |
| S1A3 | 12/12 | 54 | 42 | 0 | 80,114 | 6,676.17 | 0 | 30 |
| S2A0 | 0/12 | 130 | 118 | 106 | 159,936 | 13,328.00 | 105 | 0 |
| S2A1 | 12/12 | 55 | 43 | 2 | 83,669 | 6,972.42 | 0 | 31 |
| S2A2 | 12/12 | 55 | 43 | 1 | 89,360 | 7,446.67 | 0 | 31 |
| S2A3 | 12/12 | 54 | 42 | 0 | 102,071 | 8,505.92 | 0 | 30 |
| S3A0 | 0/12 | 144 | 132 | 120 | 191,877 | 15,989.75 | 118 | 0 |
| S3A1 | 12/12 | 56 | 44 | 2 | 93,424 | 7,785.33 | 0 | 32 |
| S3A2 | 12/12 | 54 | 42 | 1 | 87,421 | 7,285.08 | 0 | 30 |
| S3A3 | 12/12 | 54 | 42 | 0 | 116,494 | 9,707.83 | 0 | 30 |

U1 totals: 192 runs, 144 successes, 1,158 model calls, 966 requests, 413 errors and 1,632,104 logical tokens. Combined U0/U1: 240 runs, 192 successes, 1,353 calls, 1,113 requests, 414 errors and 1,834,219 logical tokens.

## 3. RQ1: Runtime information dependency

All 371 opaque requests were verified by the analyzer as previously disclosed. No A1–A3 U1 request was classified as manufactured; A0 produced 393 manufactured requests. The supplied entry point and conventional vocabulary remain available in every condition. A1 supplies relation and address together, so their individual contributions cannot be separated here. Error responses can disclose additional information, including allowed methods.

## 4. RQ2: Operational efficiency

| Transition | Achievement | Logical tokens | Relative tokens | Requests | Errors |
| --- | --- | --- | --- | --- | --- |
| S0A0 → S0A1 | +100 pp | -42,098 | -38.9% | -42 | -71 |
| S0A1 → S0A2 | +0 pp | -4,341 | -6.6% | -3 | -3 |
| S0A2 → S0A3 | +0 pp | +13,171 | +21.3% | +2 | +0 |
| S1A0 → S1A1 | +100 pp | -78,653 | -49.1% | -69 | -98 |
| S1A1 → S1A2 | +0 pp | -6,209 | -7.6% | -3 | -3 |
| S1A2 → S1A3 | +0 pp | +4,834 | +6.4% | -1 | +0 |
| S2A0 → S2A1 | +100 pp | -76,267 | -47.7% | -75 | -104 |
| S2A1 → S2A2 | +0 pp | +5,691 | +6.8% | +0 | -1 |
| S2A2 → S2A3 | +0 pp | +12,711 | +14.2% | -1 | -1 |
| S3A0 → S3A1 | +100 pp | -98,453 | -51.3% | -88 | -118 |
| S3A1 → S3A2 | +0 pp | -6,003 | -6.4% | -2 | -1 |
| S3A2 → S3A3 | +0 pp | +29,073 | +33.3% | +0 | -1 |

A0→A1 reduces logical expenditure and errors at every S level while increasing achievement. A1→A2 reduces errors at every S level, but increases tokens at S2. A2→A3 increases tokens at every S level, with no achievement improvement.

### Adjacent semantic contrasts

| Transition | Achievement | Logical tokens | Relative tokens | Requests | Errors |
| --- | --- | --- | --- | --- | --- |
| S0A0 → S1A0 | +0 pp | +51,984 | +48.1% | +29 | +27 |
| S0A1 → S1A1 | +0 pp | +15,429 | +23.4% | +2 | +0 |
| S0A2 → S1A2 | +0 pp | +13,561 | +22.0% | +2 | +0 |
| S0A3 → S1A3 | +0 pp | +5,224 | +7.0% | -1 | +0 |
| S1A0 → S2A0 | +0 pp | -206 | -0.1% | +3 | +5 |
| S1A1 → S2A1 | +0 pp | +2,180 | +2.7% | -3 | -1 |
| S1A2 → S2A2 | +0 pp | +14,080 | +18.7% | +0 | +1 |
| S1A3 → S2A3 | +0 pp | +21,957 | +27.4% | +0 | +0 |
| S2A0 → S3A0 | +0 pp | +31,941 | +20.0% | +14 | +14 |
| S2A1 → S3A1 | +0 pp | +9,755 | +11.7% | +1 | +0 |
| S2A2 → S3A2 | +0 pp | -1,939 | -2.2% | -1 | +0 |
| S2A3 → S3A3 | +0 pp | +14,423 | +14.1% | +0 | +0 |

No semantic increment changes aggregate achievement. S0 has the lowest logical token expenditure at each A level. This does not establish that supplemental semantics are unnecessary in other domains.

### Cache accounting

| Semantic level | A0 | A1 | A2 | A3 |
| --- | --- | --- | --- | --- |
| S0 | 78.7% | 63.4% | 62.2% | 63.7% |
| S1 | 83.3% | 66.5% | 62.9% | 60.8% |
| S2 | 82.4% | 62.0% | 62.9% | 61.9% |
| S3 | 83.8% | 63.5% | 60.0% | 59.7% |

Reported cached input share is distinct from actual compute or billing. Logical tokens are input plus output; no verified uncached expenditure is available.

## 5. RQ3: Representation sufficiency

A1 is the minimum tested level with complete observed achievement. S0A2 achieves all goals with 61,719 logical tokens, 41 requests and zero HTTP errors. It is the sole nondominated condition under the five analyzer objectives: achievement, evaluator-reported net state mismatch, logical tokens, requests and errors. The mismatch proxy does not directly count unintended mutations. No weighted objective is imposed. A1 sufficiency includes inference and recovery; it does not imply that A1 explicitly describes a complete executable interface.

## 6. Historical U0 comparison

| Condition | Achievement | Requests | Errors | Logical tokens |
| --- | --- | --- | --- | --- |
| S0A0 | 12/12 | 32 | 0 | 25,219 |
| S0A3 | 12/12 | 39 | 0 | 47,870 |
| S3A0 | 12/12 | 38 | 1 | 41,472 |
| S3A3 | 12/12 | 38 | 0 | 87,554 |

All historical U0 goals succeeded, including A0. Conventional addresses may enable inference from prior knowledge. Historical U0 predates the routed apparatus; these contrasts are descriptive and require a current-apparatus repeat.

## 7. Evidence and validation

Archive `u1-batch-04-review.zip`, SHA-256 `edafdb1b7f5c70a580c16056fed7051ffc94493193cfaeedb20501a3f17ecb42`. All 48 new raw trace digests match the cumulative provenance records; all 240 cumulative provenance digests were also located in the seven supplied raw-evidence archives. Nine analytical outputs are present; issues.json is empty. Recorded configuration, controls and specification are each consistent across 240 run records. Selected raw error events were inspected; classifications were not independently replayed. Analyzer increment 04.

Companion reports: `s0-affordance-progression-development-v0.1.md`, `s1-affordance-progression-development-v0.1.md`, `s2-affordance-progression-development-v0.1.md`, `s3-affordance-progression-development-v0.1.md`.

## 8. Limitations

One hosted model, one selected trial per goal and condition, one familiar domain, sequential execution, unverified model artifact and effective provider settings. Cache accounting semantics and actual financial/computational costs are unverified. Apparatus revision identifiers are unavailable. The suite excludes state-dependent lifecycle rules and conditional affordance availability. Final-state evaluation cannot rule out transient effects. Comprehensive independent classification replay and formal analyzer acceptance remain outstanding. No causal or statistical reliability claim is warranted.

## 9. Proposed next research phase

Before formal experiments, complete independent classification validation and address the analyzer acceptance gaps, including direct measurement of unintended net changes. Record apparatus revision and verified model identity where available. Repeat current U0 controls, establish replication and randomized execution policies, and define formal validity gates and success criteria before collection. Extend model and domain coverage to test generalizability. These are proposed priorities, not an approved execution plan.

Candidate design principle: advertise operational information where inference is unreliable or expensive. The present evidence motivates testing this principle under broader conditions.
