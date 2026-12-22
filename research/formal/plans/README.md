# Formal execution plan

Plan v0.1 contains 1,512 slots, randomized within phase/repetition blocks with scheduling seed 20261222 (Python Random shuffle). F1 contains 1,152 GLM slots; F2 contains 360 additional model slots. Inference settings are copied from F0. The manifest fingerprints the plan and apparatus. The execution command records the clean Git commit at authorization.

Offline: `npm test` and `npm run formal -- --verify`.

After explicit investigator authorization, commit the patch and run `npm run formal -- F1 --authorize`. Keep the printed batch directory. Review F1 before running `npm run formal -- F2 --authorize <batch-id>` with the same commit. Do not run multiple controllers concurrently. Keep the entire batch private. On interruption or invalid/ambiguous attempt, stop for manual review; do not edit the ledger or start another batch to replace it. No automatic replacements. Time and logical token ceilings are checked between runs; one run may overshoot. Missing token accounting pauses execution. Provider timeouts are ambiguous and require review; local context and step limits remain valid outcomes.

The cohort registry is generated from completed eligible attempts and binds trace digests to prospective slots. Analyze UUID-named traces only (not attempts.jsonl), with `--cohort-registry` pointing to the generated registry. Formal results require independent review and reconciliation of the ledger. Provider billing and effective settings remain unverified.
