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
