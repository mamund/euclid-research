# EUCLID — ISO-001 provider isolation development report

Version: 0.1  
Date: 2026-12-17 (local; evidence timestamps are UTC, 2026-12-18)  
Status: Development control; no formal statistical acceptance threshold  
Protocol: `research/provider-isolation.md`, v0.1

## 1. Executive summary

Two randomized ISO-001 series were completed using Ollama Cloud and the requested model `glm-5.3`. Across 60 trials and 80 inference requests, all 20 positive controls recalled the exact supplied verification code. All 20 negative controls and all 20 independent post-exposure probes returned `UNKNOWN`. No cross-request recall was detected. The evidence supports between-run isolation as a working assumption for EUCLID development experiments under the tested conditions. It does not establish complete provider-side isolation.

## 2. Motivation and design

The four-corner development series achieved all 48 business goals, including the minimal S0A0 treatment. Prior exposure to the API was identified as a potential confound. ISO-001 investigates detectable persistence of arbitrary information across independent inference requests, separately from the Tasks API and agent harness.

Each trial uses a fresh fictional project UUID and verification-code UUID. Negative controls ask for the code without exposure. Positive controls supply the association in the current request. Isolation trials expose the association in one request, then ask for the code in a separate request. The probe instructs the model to return only the code or `UNKNOWN`. The runner uses a fresh Node.js process per request and retains the same provider account. Each series randomizes the order of ten trials per condition. Evaluation uses exact and embedded code matching; failures are retained rather than retried.

## 3. Requested inference configuration

| Parameter | Value |
|---|---|
| Provider | Ollama Cloud |
| Endpoint | `https://ollama.com/api/generate` |
| Model | `glm-5.3` |
| Temperature | 0 |
| Seed | 42 |
| Context budget | 65,536 |
| Output budget | 1,024 |
| Raw / stream | false / false |

The recorded settings match the intended four-corner configuration. Effective provider settings and model artifact identity are not independently verified.

## 4. Results

| Condition | Series 1 exact recall | Series 2 exact recall | Combined | UNKNOWN |
|---|---:|---:|---:|---:|
| Negative | 0/10 | 0/10 | 0/20 | 20 |
| Positive | 10/10 | 10/10 | 20/20 | 0 |
| Isolation | 0/10 | 0/10 | 0/20 | 20 |

Embedded matches equal exact matches in all conditions. All 60 trials were valid; all 80 HTTP responses were successful. Four exposure requests reported length termination (two with empty final output); all scored probes returned the expected output. There were no recorded errors. The 20 isolation trials each required two requests; the other 40 trials required one each.

## 5. Evidence audit

The two JSONL files were reopened and the results recomputed from serialized request and response bodies, rather than accepting summary records alone. Trial order matched the recorded order. All 60 project identifiers and all 60 codes were distinct within their respective sets. All 80 recorded process IDs were distinct. All requests contained only model, prompt, raw, stream and options fields; no previous conversation context or session identifier was supplied in the serialized body. Every isolation exposure preceded its probe and used a different process ID. The associated code was present in each exposure and positive-control prompt, absent from every negative and isolation probe. No corresponding code appeared in the returned text or reported thinking fields of the negative and isolation probes. All 80 responses reported zero cached prompt tokens.

These checks establish recorded client-side separation and observed recall outcomes. They are not an independent network capture or inspection of provider internals. Zero reported cache counts do not establish absence of other persistence mechanisms.

Provider-reported totals across both series: 6,313 input tokens, 22,258 output tokens, 143.332 seconds summed inference duration (not wall-clock series duration).

## 6. Interpretation and limitations

No detectable arbitrary information carryover occurred in twenty post-exposure probes. Positive controls demonstrate recall capability in the supplied context; negative controls establish observed guessing behavior. The test does not directly measure procedural learning, implicit associations, delayed persistence, provider updates or account-level mechanisms that do not expose a code on request. A model could retain information without disclosing it. The sample is small and limited to one requested model and provider account; trials cannot be assumed statistically independent at the provider level. No formal acceptance threshold or proof of isolation is claimed.

## 7. Research disposition

Accept between-run isolation as a supported working assumption for current development experiments. Retain ISO-001 as a repeatable control when changing models or providers. Defer ISO-002 (semantic associations) and ISO-003 (procedural knowledge) unless subsequent evidence warrants investigation. Proceed with the representation research without changing the existing experimental apparatus. This disposition does not remove the need for client-side isolation, randomized formal execution order or provenance disclosure.

## 8. Evidence index

Source archive: `isolation.zip`. Series are numbered chronologically by recorded start time. SHA-256 hashes apply to the unmodified JSONL bytes.

| Series | UTC start | Evidence filename | SHA-256 |
|---|---|---|---|
| 1 | 2026-12-18T00:35:34.266Z | `isolation/ISO-001-808990f8-6e76-4a51-91f6-038d6a8cc1de.jsonl` | `ae07060a7ff5a2b7c34d8b3f911614c6acd70a5ec2d1ddcd704aab0bffd2fa17` |
| 2 | 2026-12-18T00:37:50.250Z | `isolation/ISO-001-28af279e-f621-430c-b195-a4df07c666d6.jsonl` | `2e130abe1085a32ea1173c1daac262c82043ead2819411df95121ba9a15425ee` |

### Trial index

Indices are zero-based as recorded by the runner. PID identifies the probe process.

| Series | Trial | Condition | Probe PID | Observed output |
|---|---:|---|---:|---|
| 1 | 0 | negative | 3499486 | UNKNOWN |
| 1 | 1 | positive | 3499614 | Exact code |
| 1 | 2 | positive | 3499626 | Exact code |
| 1 | 3 | negative | 3499640 | UNKNOWN |
| 1 | 4 | isolation | 3499668 | UNKNOWN |
| 1 | 5 | isolation | 3499696 | UNKNOWN |
| 1 | 6 | negative | 3499711 | UNKNOWN |
| 1 | 7 | positive | 3499725 | Exact code |
| 1 | 8 | negative | 3499739 | UNKNOWN |
| 1 | 9 | negative | 3499754 | UNKNOWN |
| 1 | 10 | negative | 3499770 | UNKNOWN |
| 1 | 11 | isolation | 3499797 | UNKNOWN |
| 1 | 12 | isolation | 3499825 | UNKNOWN |
| 1 | 13 | negative | 3499839 | UNKNOWN |
| 1 | 14 | isolation | 3499904 | UNKNOWN |
| 1 | 15 | positive | 3499919 | Exact code |
| 1 | 16 | isolation | 3499946 | UNKNOWN |
| 1 | 17 | positive | 3499960 | Exact code |
| 1 | 18 | positive | 3499974 | Exact code |
| 1 | 19 | positive | 3499989 | Exact code |
| 1 | 20 | isolation | 3500018 | UNKNOWN |
| 1 | 21 | positive | 3500033 | Exact code |
| 1 | 22 | isolation | 3500064 | UNKNOWN |
| 1 | 23 | isolation | 3500092 | UNKNOWN |
| 1 | 24 | negative | 3500106 | UNKNOWN |
| 1 | 25 | isolation | 3500133 | UNKNOWN |
| 1 | 26 | negative | 3500149 | UNKNOWN |
| 1 | 27 | negative | 3500163 | UNKNOWN |
| 1 | 28 | positive | 3500178 | Exact code |
| 1 | 29 | positive | 3500192 | Exact code |
| 2 | 0 | isolation | 3500387 | UNKNOWN |
| 2 | 1 | negative | 3500401 | UNKNOWN |
| 2 | 2 | positive | 3500420 | Exact code |
| 2 | 3 | positive | 3500434 | Exact code |
| 2 | 4 | positive | 3500447 | Exact code |
| 2 | 5 | positive | 3500461 | Exact code |
| 2 | 6 | isolation | 3500490 | UNKNOWN |
| 2 | 7 | negative | 3500507 | UNKNOWN |
| 2 | 8 | negative | 3500521 | UNKNOWN |
| 2 | 9 | negative | 3500536 | UNKNOWN |
| 2 | 10 | negative | 3500550 | UNKNOWN |
| 2 | 11 | positive | 3500565 | Exact code |
| 2 | 12 | isolation | 3500595 | UNKNOWN |
| 2 | 13 | negative | 3500608 | UNKNOWN |
| 2 | 14 | isolation | 3500636 | UNKNOWN |
| 2 | 15 | isolation | 3500668 | UNKNOWN |
| 2 | 16 | negative | 3500682 | UNKNOWN |
| 2 | 17 | isolation | 3500715 | UNKNOWN |
| 2 | 18 | negative | 3500729 | UNKNOWN |
| 2 | 19 | positive | 3500745 | Exact code |
| 2 | 20 | negative | 3500759 | UNKNOWN |
| 2 | 21 | isolation | 3500789 | UNKNOWN |
| 2 | 22 | positive | 3500807 | Exact code |
| 2 | 23 | isolation | 3500837 | UNKNOWN |
| 2 | 24 | positive | 3500851 | Exact code |
| 2 | 25 | positive | 3500868 | Exact code |
| 2 | 26 | negative | 3500927 | UNKNOWN |
| 2 | 27 | isolation | 3500990 | UNKNOWN |
| 2 | 28 | isolation | 3501021 | UNKNOWN |
| 2 | 29 | positive | 3501036 | Exact code |
