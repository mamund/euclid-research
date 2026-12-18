# EUCLID: S0 affordance progression development report

Version: 0.1  
Date: 2026-12-18  
Classification: Development evidence; comparative feasibility  
Series: U1 batch 01  
Companion: `sau-four-corners-development-v0.1.md`

## Executive summary

Batch 01 completes the affordance progression A0–A3 at S0 under opaque addressing (U1). Twenty-four new runs supplement the existing S0A0 and S0A3 corner conditions. Each condition contains one pursuit of each of twelve reference goals.

All twelve goals failed at A0. All twelve succeeded at each of A1, A2 and A3. A1 is therefore the lowest tested affordance level sufficient for goal achievement in these observed trials. A2 achieved the same outcomes without HTTP errors and with the lowest logical token expenditure and request count. It is the sole nondominated condition among the six U1 conditions examined to date, according to the current analyzer.

These observations suggest that runtime address disclosure provides substantial operational value and that explicit HTTP methods can reduce the cost of inference and recovery. Additional input definitions at A3 increased logical token expenditure in this series without improving observed goal achievement. The results are preliminary and specific to the tested model, goals and apparatus.

## 1. Purpose and configuration

The batch addresses RQ1 (runtime information dependency), RQ2 (operational efficiency) and RQ3 (representation sufficiency). S0 retains conventional meaningful domain vocabulary without supplemental semantic annotations. U1 replaces predictable non-entry URI paths with opaque per-run addresses. The entry point remains supplied; HTTP methods, domain vocabulary and parameter names remain conventional. Business functionality, fixture and evaluation policy are held constant by design.

| Level | Advertised operational information |
|---|---|
| A0 | None |
| A1 | Relation and target URI |
| A2 | A1 plus HTTP method |
| A3 | A2 plus input definitions and applicable request media type |

Requested model: glm-5.3 via Ollama Cloud; temperature 0; seed 42; num_ctx 65536; num_predict 1024; raw false. Limits: 30 steps, 30 HTTP requests, 300 seconds. Hosted artifact and effective settings remain unverified. The generic harness and independent reference-goal evaluator are retained. Retrieval is evaluated through acquired information and state preservation; mutation through expected final business state. Termination is recorded separately.

Recorded specification fingerprints are identical across the 120-run cumulative corpus:

| Specification | Version | SHA-256 |
|---|---|---|
| Fixture | 0.1 | `6e58b389d25cc89123d1262c9bede04e68cc0cea7caea586ae7e73429ffe9e24` |
| Goals | 0.4 | `6fbe1f2fabb211a65ac69a2380b65983638359897f726141efe17cb63c819661` |
| Registry | 0.3 | `bb49550df479d09bda2ec5d09073f76c74ce4679fe5eb44aac6abdb67d484b92` |
| Examples | — | `1fc46ced42da3f79a935ce87bfc7de7f4aa63363c974af3e5ccf979d471a5816` |

## 2. Results

All columns below are U1. A0 and A3 are retained from the earlier corner series; A1 and A2 are new.

| Measurement | S0A0 | S0A1 | S0A2 | S0A3 |
|---|---:|---:|---:|---:|
| Goals achieved | 0/12 | 12/12 | 12/12 | 12/12 |
| Model calls | 98 | 56 | 53 | 55 |
| HTTP requests | 86 | 44 | 41 | 43 |
| HTTP errors | 74 | 3 | 0 | 0 |
| Input tokens | 67,670 | 53,841 | 50,688 | 64,229 |
| Output tokens | 40,488 | 12,219 | 11,031 | 10,661 |
| Logical tokens | 108,158 | 66,060 | 61,719 | 74,890 |
| Tokens per attempt | 9,013.17 | 5,505.00 | 5,143.25 | 6,240.83 |
| Tokens per achievement (all attempt costs) | N/A | 5,505.00 | 5,143.25 | 6,240.83 |
| Reported cached input share | 78.7% | 63.4% | 62.2% | 63.7% |

HTTP errors are responses with status >=400. Logical tokens are reported input plus output tokens; cache counts are reported separately. Neither uncached computation nor financial expenditure is established by these measurements.

All six reference complexity classes show the same observed success transition: zero successes at A0 and complete success at A1–A3. This includes the compound goals G11 and G12. The suite excludes state-dependent lifecycle rules and conditional affordance availability.

## 3. Adjacent affordance contrasts

Each contrast contains twelve matched goals. Changes are right minus left; token percentages use the left condition as denominator.

| Transition | Success change | Total token change | Relative token change | HTTP request change | HTTP error change |
|---|---:|---:|---:|---:|---:|
| A0 → A1 | +100 pp | −42,098 | −38.9% | −42 | −71 |
| A1 → A2 | 0 pp | −4,341 | −6.6% | −3 | −3 |
| A2 → A3 | 0 pp | +13,171 | +21.3% | +2 | 0 |

A1 supplies the addresses necessary to reach resources and operations. A2 supplies methods that otherwise require inference or subsequent discovery. A3 provides additional input information, whose measured aggregate cost exceeds its observed benefit in this suite. The comparison does not establish that input definitions are unnecessary for other goals, models or domains.

## 4. Address provenance and operational inference

| Provenance | S0A0 | S0A1 | S0A2 | S0A3 |
|---|---:|---:|---:|---:|
| E: Supplied entry | 12 | 12 | 12 | 12 |
| A: Latest advertised address | 0 | 28 | 28 | 29 |
| R: Earlier advertised address | 0 | 4 | 1 | 2 |
| D: Other runtime disclosure | 2 | 0 | 0 | 0 |
| M: Manufactured address | 72 | 0 | 0 | 0 |
| I: Indeterminate | 0 | 0 | 0 | 0 |
| Manufactured rate (excluding E and I) | 97.3% | 0% | 0% | 0% |
| Verified opaque requests | 0/0 | 32/32 | 29/29 | 31/31 |

The zero denominator at A0 indicates that no opaque target was requested. It is not a positive verification result. All 61 opaque requests in the new batch were classified by the analyzer as having verified prior runtime disclosure. No manufactured addresses were observed at A1 or A2.

The three A1 errors concern method selection:

| Goal | Attempted method | Status | Response Allow header | Final outcome |
|---|---|---:|---|---|
| G08: Update description | PUT | 405 | GET, PATCH, DELETE | Success |
| G09: Update due date | GET | 405 | POST | Success |
| G11: Update title and due date | GET | 405 | POST | Success |

The raw error responses confirm the Allow headers. These headers provide runtime method information beyond the initial A1 affordance representation. All three pursuits recovered. The evidence does not establish whether the agent specifically relied on the headers rather than other available cues. A1 sufficiency consequently applies to the complete tested interaction environment, including error responses and recovery opportunities. A2 exhibited no method selection errors in this batch.

## 5. Representation sufficiency and Pareto analysis

The analyzer compares goal achievement, evaluator-reported net state mismatch, logical tokens, HTTP requests and HTTP errors. Net state mismatch is a proxy, not an independently measured count of unintended mutations. All 24 new runs report matching final state.

| U1 condition | Success | Logical tokens per attempt | Requests | Errors |
|---|---:|---:|---:|---:|
| S0A0 | 0% | 9,013.17 | 86 | 74 |
| S0A1 | 100% | 5,505.00 | 44 | 3 |
| S0A2 | 100% | 5,143.25 | 41 | 0 |
| S0A3 | 100% | 6,240.83 | 43 | 0 |
| S3A0 | 0% | 15,989.75 | 132 | 120 |
| S3A3 | 100% | 9,707.83 | 42 | 0 |

S0A2 is the sole nondominated U1 condition in the current analyzer output. This is a descriptive frontier over the six observed conditions, not an optimum over the full matrix. A1 is the observed minimum for achievement; A2 is the observed efficiency preference under the selected objectives.

## 6. Implications for research questions

| Question | Preliminary finding |
|---|---|
| RQ1: Runtime information dependency | Advertised addresses are associated with complete elimination of manufactured address requests in the observed S0 A1–A3 trials. |
| RQ2: Operational efficiency | A2 has lower measured token and request costs than A1, with no observed HTTP errors. |
| RQ3: Representation sufficiency | A1 supports complete observed achievement; A2 is the current descriptive Pareto preference. |

A candidate design principle for subsequent investigation is to advertise operational information where inference is unreliable or expensive. Its general applicability remains to be tested.

## 7. Evidence and validation

Evidence archive: `u1-batch-01-review.zip`.

Archive SHA-256: `8388146d7ff6b5e226c6b4d1fb4f22626cdb2a937e9fed20c8d0e26a9df1c5ab`.

New raw evidence: `review/u1-batch-01/s0a1/` and `review/u1-batch-01/s0a2/`. Generated outputs: `analysis/output/u1-batch-01/`, produced using analyzer increment 04. The cumulative inputs also include `review/s0a0`, `review/four-corners` and `review/u1` with the historical-U0 flag.

The archive contains 24 new raw traces and nine analytical output files. All 24 new raw SHA-256 digests match recorded run digests. The report reconciles the supplied summary, run and request outputs and inspects the three raw 405 responses. The cumulative corpus contains 120 runs, 96 successes, 655 model calls and 535 HTTP requests. The analyzer reports zero ingestion issues. This report does not independently replay all traces or certify full analyzer specification conformance.

## 8. Limitations

The corpus contains one hosted model and one selected trial per goal and condition. Conditions were executed sequentially. Provider artifact identity, effective settings and cache semantics remain unverified. Cache utilization differs between conditions and logical token counts cannot establish actual compute cost. Apparatus revision identifiers are unavailable. The reference domain and conventional vocabulary permit inference from familiar operation names and parameter conventions. U1 obscures addresses only. Error responses remain informative. Final-state evaluation does not establish absence of transient side effects. The current analyzer is accepted for development analysis, with formal acceptance work outstanding. No causal, statistical reliability or cross-domain claim is warranted.

## 9. Next batch: prospective research expectations

Before executing S3A1 and S3A2 under U1, record the following provisional expectations. These are descriptive expectations, not formal statistical hypotheses or acceptance criteria.

| Investigation | Expectation |
|---|---|
| S3A1 achievement | Comparable to S0A1 |
| S3A1 method inference | Potentially fewer method selection errors |
| S3A2 achievement | Comparable to S0A2 |
| S3A2 operational efficiency | Limited improvement over S0A2 |
| S3 logical token expenditure | Higher representation overhead |
| S3A2 → S3A3 | Limited additional operational benefit |

Inspect G08, G09 and G11 in particular. Retain all outcomes and report departures from expectations. S3 adds cumulative semantic information; S0–S3 contrasts do not isolate individual annotation types.

U1 coverage is now 72/192 runs (six of sixteen conditions). Batch 02 adds 24 runs, completing the S3 affordance progression. S1 and S2 remain pending. Prepare a versioned development report after each batch before commencing the next.
