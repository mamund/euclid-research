# F2 comparative-model closeout v0.1

Date: 2026-12-22. Status: verified; investigator acceptance pending.

Batch `cefd4f20-621e-47a2-841c-507f94dc1ff0`. All 1,512 planned observations are eligible, with 42 complete model-condition cells, zero analysis issues and zero rejected failure traces. All trace hashes match the ledger; execution order matches prospective order. All 1,512 evaluation objects reproduced using the existing evaluator and recorded before/after snapshots and events. All 177 regression tests passed. Revised apparatus file hashes and prospective plan digest verified. Original F1 snapshot hashes match except the expected shared ledger, cohort registry and continuation log. No additional inference or apparatus changes.

## Matched outcomes

| Model | Condition | Success / 36 | Runs with unintended net changes | Sufficient |
|---|---|---:|---:|---|
| glm-5.3 | S0A0/U0 | 35 | 0 | Yes |
| glm-5.3 | S0A0/U1 | 0 | 0 | No |
| glm-5.3 | S0A1/U1 | 33 | 0 | No |
| glm-5.3 | S0A2/U1 | 35 | 0 | Yes |
| glm-5.3 | S3A3/U1 | 36 | 0 | Yes |
| nemotron-3-super | S0A0/U0 | 36 | 0 | Yes |
| nemotron-3-super | S0A0/U1 | 0 | 0 | No |
| nemotron-3-super | S0A1/U1 | 33 | 0 | No |
| nemotron-3-super | S0A2/U1 | 34 | 0 | No |
| nemotron-3-super | S3A3/U1 | 35 | 0 | Yes |
| gemma4:31b | S0A0/U0 | 23 | 0 | No |
| gemma4:31b | S0A0/U1 | 0 | 0 | No |
| gemma4:31b | S0A1/U1 | 31 | 2 | No |
| gemma4:31b | S0A2/U1 | 23 | 1 | No |
| gemma4:31b | S3A3/U1 | 30 | 0 | No |

## Failure events

Counts can overlap; GLM covers 1,152 runs, other models 180 each. Normalize and match conditions for comparisons.

| Model | Event | Count |
|---|---|---:|
| glm-5.3 | action/action-contract | 9 |
| glm-5.3 | action/invalid-json | 164 |
| glm-5.3 | action/invalid-model-uri | 3 |
| glm-5.3 | http-interaction/HTTP-400 | 36 |
| glm-5.3 | http-interaction/HTTP-404 | 1068 |
| glm-5.3 | http-interaction/HTTP-405 | 47 |
| glm-5.3 | resource/provider-output-limit | 157 |
| nemotron-3-super | action/action-contract | 20 |
| nemotron-3-super | action/invalid-json | 7 |
| nemotron-3-super | http-interaction/HTTP-400 | 12 |
| nemotron-3-super | http-interaction/HTTP-404 | 610 |
| nemotron-3-super | http-interaction/HTTP-405 | 77 |
| nemotron-3-super | http-interaction/HTTP-415 | 2 |
| nemotron-3-super | resource/provider-output-limit | 6 |
| nemotron-3-super | resource/step-limit | 2 |
| gemma4:31b | action/action-contract | 7 |
| gemma4:31b | action/invalid-action-identifier | 1 |
| gemma4:31b | action/invalid-json | 1 |
| gemma4:31b | action/markdown-fence | 43 |
| gemma4:31b | http-interaction/HTTP-404 | 642 |
| gemma4:31b | http-interaction/HTTP-405 | 6 |
| gemma4:31b | resource/step-limit | 20 |

## Resource accounting

| Phase | Logical tokens | Controller elapsed ms | HTTP requests |
|---|---:|---:|---:|
| F1 | 6995052 | 8825865 | 4583 |
| F2 | 4568915 | 4092500 | 2281 |

## Limitations and disposition

Verification used a reconstructed repository from supplied archive and continuation patch, not a live Git checkout. Evaluator replay uses recorded snapshots, not independent reconstruction of server state. Provider billing, immutable model artifacts and effective inference settings remain unverified. Three F1 invalid model URI observations remain eligible under the documented continuation amendment; raw validity unchanged. Strict action contract retained. Net state measurements do not capture transient changes. Reserve causal interpretation and matched efficiency analysis for consolidated research report. Recommend acceptance without replacements. Preserve both raw evidence snapshots privately.
