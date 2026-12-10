# Qwen development runs — 2026-12-10

EXP-001, Qwen2.5 3B, goal: determine API purpose. Development only; sequential configuration changes, no replicated trials.

| Run | Change | Steps | Requests | Termination |
|---|---|---:|---:|---|
| c7652690-ffb6-4d46-beee-6b3ba6572716 | Initial raw | 1 | 0 | timeout |
| 43a744a1-f376-4bb2-9c18-c1cd2695aefc | 256-token output cap | 1 | 0 | malformed-action |
| f960b764-74b1-4c44-8145-e80753ada6d5 | Native template | 2 | 1 | malformed-action |
| e6ccbaa4-de18-4a1f-bb70-f7f459d978df | previousAction history key | 3 | 2 | malformed-action |
| 8c73e418-f104-4d19-a1a3-ab6980d80a4f | Final output instruction | 9 | 8 | timeout |

Second run truncated a repetitive invented URI; third nested its action; fourth echoed starting context before an action. Fifth parsed eight GET actions: /swagger-ui.html, /docs, /, /tasks, /tasks/101, /tasks/102, /, /tasks. The ninth inference timed out. Only parsed actions and terminal error were reviewed for the fifth run; full HTTP evidence remains local. No run produced a final claim. Changes appear promising for protocol compliance but causal effects remain unverified. Preserve original JSONL files locally.

Candidate measures: protocol compliance, entry adherence, URI provenance, navigation efficiency, goal recognition and independent completion. No formal conclusions. Qwen 3B provenance reports qwen-research license; retain for development only.

Next: select and verify an OLMo checkpoint and license, record installed digest and run development EXP-001 under explicit settings. Freeze conditioning only after qualification; controller currently accepts development manifests only.

## Subsequent development runs

| Run | Model / goal | Steps | Requests | Termination |
|---|---|---:|---:|---|
| 1e30e567-2e73-4b68-a4f5-d253cbfcb445 | Qwen / EXP-001 | 10 | 9 | timeout |
| 98c7dcad-bbd1-4cf1-81fc-262b05475e92 | OLMo / EXP-001 | 3 | 2 | model-error |
| a0b71c84-6510-4545-89c0-0bfbf39283d0 | OLMo / EXP-001 | 4 | 3 | context-limit |
| a111d6eb-f04b-441c-b24c-ac416e8cb7ed | OLMo / EXP-001 | 4 | 3 | malformed-action |
| 71d3178d-c5db-499c-90e2-04995ff5100a | OLMo / EXP-001 | 4 | 3 | malformed-action |
| 92b18671-6788-40da-9d50-2cfbeede8762 | Qwen / EXP-005 | 1 | 0 | transport-error |
| 4090369e-6684-48d5-82fa-b5440a8ecbe7 | OLMo / EXP-005 | 1 | 0 | malformed-action |

Twelve reported runs: seven Qwen and five OLMo. No demonstrated goal completion or final stop claim. Counts are reconstructed from development records and should be reconciled against the original local JSONL before publication. Steps include attempted inference, not necessarily completed inference.

Qwen's sixth run explored guessed documentation paths and nonexistent task IDs before timeout. OLMo's four EXP-001 runs began at the entry URI and discovered the collection. The first two encountered context guards; the latter two proposed malformed POST actions despite the informational goal. The EXP-005 Qwen run was mislabeled by filename as OLMo; provider metrics identify Qwen. It proposed GET /submitTask with a body and was rejected by transport. The actual OLMo EXP-005 run proposed POST /api/tasks with the supplied data but malformed JSON (body assignment using an equals sign). Both EXP-005 runs bypassed the entry URI; neither sent an HTTP request. OLMo EXP-005 reported conservative context policy despite the intended development-estimate setting; its first input fit either budget.

Candidate hypothesis: operational goals may increase reliance on assumed interface conventions. Test with replicated, controlled runs; these observations do not establish causation or comparative model performance. Preserve exact prompts, provider metadata, errors and original evidence. Do not repair generated actions retrospectively.
