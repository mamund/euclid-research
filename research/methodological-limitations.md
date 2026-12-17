# Methodological limitations register

2026-12-17 | Updated for remote inference; historical observations retained.

| Issue | Evidence or risk | Required mitigation |
|---|---|---|
| Model provenance | Hosted release may have unverified artifact and runtime | Apply [model provenance policy](model-provenance.md); licensing is not an eligibility gate |
| Between-run isolation | S1/S2 initial cache hits 186 of 200 tokens; runner fresh history does not imply fresh provider state | Assess available reset controls and cache counters; disclose unavailable evidence and apply predeclared isolation rules |
| Context verification | Byte estimates and 128-token template allowance are unverified; earlier runs stopped at local guard | Validate exact rendered prompt/tokenizer and truncation behavior; preserve full history |
| Provider conditioning | Native template/system recorded, exact rendered input not independently captured | Record available conditioning and version evidence; disclose unavailable digest or template |
| Timing | Cache, loading, CPU scheduling and thermal state vary | Standardize observable conditions; interleave trials and report inference and wall time separately |
| Reproducibility | Temperature zero and seed 42 do not guarantee deterministic execution | Repeat and randomize order; record requested seeds, versions and available runtime metadata |
| Treatment verification | Controller verifies selected level and fixture, not independent representation fingerprint | Independently compare expected canonical representations, including nested controls, against actual responses |
| Manifest selection | Second intended S0 was actually S3 | Explicit levels, immutable trial manifests, startup progress and evidence verification |
| Goal scope | EXP-004 answer appears in collection; conventional URI guessed | Add goals requiring multiple discovered controls and opaque URI variants as separate treatments |
| Evaluation scope | EXP-004 checks correct ID, observed successful path and unchanged state, not entry adherence or groundedness | Keep outcome evaluator independent; add offline process metrics |
| Sample | Five runs, one model/goal, uneven replication | Predeclare sample size and analysis; separate development and confirmatory evidence |
| Metadata scope | S0–S2 vary multiple element types together | Factor resource/link/action/field metadata separately if warranted |
| Safety semantics | Read-only goal cannot establish safe/unsafe behavior benefit | Include bounded write goals and evaluate inappropriate state changes |
| Error handling | Strict JSON rejection and no repair may dominate outcomes | Keep baseline fixed; evaluate repair only as explicit separate treatment |

Cache reuse is an isolation concern and a timing confound; it does not by itself prove semantic contamination. Reported cached counts are provider metrics, not an independent proof of isolation. No formal trial is qualified until the applicable integrity gates are verified.
