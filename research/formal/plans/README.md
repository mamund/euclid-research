# Formal execution plan

Plan v0.1 contains 1,512 slots, randomized within phase/repetition blocks with scheduling seed 20261222 (Python Random shuffle). F1 contains 1,152 GLM slots; F2 contains 360 additional model slots. Inference settings are copied from F0. The manifest fingerprints the plan and apparatus. The execution command records the clean Git commit at authorization.

Offline: `npm test` and `npm run formal -- --verify`.

After explicit investigator authorization, commit the patch and run `npm run formal -- F1 --authorize`. Keep the printed batch directory. Review F1 before running `npm run formal -- F2 --authorize <batch-id>` with the same commit. Do not run multiple controllers concurrently. Keep the entire batch private. On interruption or invalid/ambiguous attempt, stop for manual review; do not edit the ledger or start another batch to replace it. No automatic replacements. Time and logical token ceilings are checked between runs; one run may overshoot. Missing token accounting pauses execution. Provider timeouts are ambiguous and require review; local context and step limits remain valid outcomes.

The cohort registry is generated from completed eligible attempts and binds trace digests to prospective slots. Analyze UUID-named traces only (not attempts.jsonl), with `--cohort-registry` pointing to the generated registry. Formal results require independent review and reconciliation of the ledger. Provider billing and effective settings remain unverified.

## F1 continuation amendment (2026-12-22)

At slot 135, a parsed request contained an invalid URL and was rejected before dispatch. The original trace and ledger remain immutable. The offline rule `predispatch-invalid-model-uri-v0.1` recognizes only a reproducible invalid URL with adjacent action/error/termination events and completed evaluation. Such observations retain their business outcome and are eligible; the original validity is retained in analysis. Other transport errors still suspend. No request repair, retry, model-facing change, or replacement is introduced.

The apparatus manifest at the existing path is now version 0.2; the original is preserved separately. The prospective plan and model-facing apparatus are unchanged. Continuation records the new commit and manifest in `continuations.jsonl`. The controller verifies the existing ledger order and trace digests and rebuilds the cohort registry before continuing. Cumulative token and time accounting includes the adjudicated observation. The original authorization is retained. The amendment is an operational correction made after formal execution began and must be disclosed in the final report. Review any other ambiguous interruption separately.

After local tests, verification, commit and explicit investigator approval, resume the existing batch with `npm run formal -- F1 --authorize cefd4f20-621e-47a2-841c-507f94dc1ff0`. Do not omit the batch ID. Expected next slot: order 136, F1-glm-5.3-S1A0-U0-G08-R1. Keep a backup of the batch before continuing.
