# EUCLID consolidated formal research report v0.1

Date: 2026-12-22. Draft for investigator review.

## Scope and methods
Protocol v0.3; 1,512 eligible observations, 42 complete model-condition cells, 12 goals and three repetitions per cell. F0 and development excluded. Recomputed using the existing analyzer with UUID-named trace files and the completed cohort registry; zero ingestion issues. Goal means weight each goal equally. No inferential tests or population estimates.
## RQ1: Runtime information dependency
All 144 GLM U1 A0 observations failed; all 108 matched three-model S0A0/U1 observations failed. A1 restored 33/36, 33/36 and 31/36 achievements respectively. Conventional URI performance at S0A0 was 35/36, 36/36 and 23/36. H1 and H4 receive strong descriptive support. Address provenance is observable behavior, not internal knowledge.
## RQ2: Operational efficiency
H2 receives qualified support: the largest achievement gain under U1 occurs at A0 to A1; A1 to A2 at S0 has mixed effects across models. H3 receives support within the conventional vocabulary and fixed Tasks domain: GLM U1 S0 to S3 increases token totals at A1, A2 and A3 by 41.7%, 37.5% and 74.2%, respectively. All costs include failures. Practical thresholds: 5 percentage points achievement, 10% tokens/requests, 20% elapsed; no equivalence claims. Full contrasts accompany this report.
### Five-objective Pareto sets
Objectives: maximize success; minimize unintended net changes, logical tokens, HTTP requests and HTTP errors. Compare within model and URI mode. Nondominance does not imply sufficiency.
| Model | URI | Nondominated conditions |
|---|---|---|
| glm-5.3 | U0 | S0A0/U0, S0A2/U0, S0A3/U0, S1A0/U0, S3A0/U0 |
| glm-5.3 | U1 | S0A1/U1, S0A2/U1, S0A3/U1, S1A2/U1, S1A3/U1, S2A3/U1 |
| nemotron-3-super | U0 | S0A0/U0 |
| nemotron-3-super | U1 | S0A2/U1, S3A3/U1 |
| gemma4:31b | U0 | S0A0/U0 |
| gemma4:31b | U1 | S0A1/U1, S0A2/U1, S3A3/U1 |
The development result of a sole S0A2 U1 frontier does not replicate: the formal GLM U1 frontier has six conditions. S0A2 remains a sufficient, nondominated low-information option.
## RQ3: Representation sufficiency
Criterion: at least 35/36 achievements and zero unintended net changes. See complete cell table below.
## RQ4: Model-dependent performance
H5 supported descriptively; H6 mixed. Matched achievement totals GLM 139/180, Nemotron 138/180, Gemma 107/180. S3A3 narrows the model achievement gap relative to S0A2 but not relative to S0A1. Strict action parsing is part of the apparatus; model differences cannot be attributed solely to API comprehension.
## Complete condition results
| Model | Condition | Success /36 | Affected runs | Tokens | Requests | Errors | Elapsed s | Mixed goals | Sufficient |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| gemma4:31b | S0A0/U0 | 23 | 0 | 54262 | 79 | 0 | 50.2 | 2 | No |
| gemma4:31b | S0A0/U1 | 0 | 0 | 1509366 | 685 | 633 | 301.1 | 0 | No |
| gemma4:31b | S0A1/U1 | 31 | 2 | 156849 | 117 | 7 | 70.5 | 3 | No |
| gemma4:31b | S0A2/U1 | 23 | 1 | 149732 | 108 | 3 | 67.6 | 5 | No |
| gemma4:31b | S3A3/U1 | 30 | 0 | 318386 | 121 | 5 | 74.5 | 2 | No |
| glm-5.3 | S0A0/U0 | 35 | 0 | 79136 | 100 | 4 | 170.2 | 1 | Yes |
| glm-5.3 | S0A0/U1 | 0 | 0 | 329294 | 262 | 226 | 726.6 | 0 | No |
| glm-5.3 | S0A1/U0 | 35 | 0 | 129054 | 121 | 4 | 199.9 | 1 | Yes |
| glm-5.3 | S0A1/U1 | 33 | 0 | 187156 | 126 | 7 | 221.8 | 3 | No |
| glm-5.3 | S0A2/U0 | 36 | 0 | 129672 | 120 | 0 | 183.5 | 0 | Yes |
| glm-5.3 | S0A2/U1 | 35 | 0 | 189109 | 123 | 0 | 214.8 | 1 | Yes |
| glm-5.3 | S0A3/U0 | 36 | 0 | 134884 | 112 | 0 | 168.5 | 0 | Yes |
| glm-5.3 | S0A3/U1 | 36 | 0 | 202976 | 123 | 1 | 198.9 | 0 | Yes |
| glm-5.3 | S1A0/U0 | 33 | 0 | 92336 | 103 | 1 | 185.3 | 3 | No |
| glm-5.3 | S1A0/U1 | 0 | 0 | 450432 | 325 | 288 | 874.6 | 0 | No |
| glm-5.3 | S1A1/U0 | 34 | 1 | 139527 | 118 | 2 | 195.4 | 2 | No |
| glm-5.3 | S1A1/U1 | 33 | 0 | 226919 | 134 | 14 | 248.6 | 3 | No |
| glm-5.3 | S1A2/U0 | 36 | 0 | 145056 | 119 | 0 | 181.3 | 0 | Yes |
| glm-5.3 | S1A2/U1 | 35 | 0 | 202938 | 123 | 0 | 199.7 | 1 | Yes |
| glm-5.3 | S1A3/U0 | 36 | 0 | 168110 | 116 | 0 | 171.4 | 0 | Yes |
| glm-5.3 | S1A3/U1 | 35 | 0 | 228343 | 122 | 2 | 207.3 | 1 | Yes |
| glm-5.3 | S2A0/U0 | 34 | 0 | 112566 | 115 | 7 | 192.2 | 2 | No |
| glm-5.3 | S2A0/U1 | 0 | 0 | 414833 | 308 | 271 | 796.8 | 0 | No |
| glm-5.3 | S2A1/U0 | 36 | 0 | 184611 | 127 | 7 | 203.7 | 0 | Yes |
| glm-5.3 | S2A1/U1 | 35 | 1 | 249260 | 129 | 6 | 237.7 | 1 | No |
| glm-5.3 | S2A2/U0 | 36 | 0 | 182097 | 121 | 2 | 189.5 | 0 | Yes |
| glm-5.3 | S2A2/U1 | 36 | 0 | 245684 | 126 | 3 | 216.7 | 0 | Yes |
| glm-5.3 | S2A3/U0 | 36 | 0 | 209024 | 114 | 0 | 171.9 | 0 | Yes |
| glm-5.3 | S2A3/U1 | 36 | 0 | 291141 | 124 | 0 | 201.2 | 0 | Yes |
| glm-5.3 | S3A0/U0 | 36 | 0 | 109256 | 107 | 2 | 187.1 | 0 | Yes |
| glm-5.3 | S3A0/U1 | 0 | 0 | 438528 | 321 | 283 | 826.5 | 0 | No |
| glm-5.3 | S3A1/U0 | 36 | 0 | 199039 | 127 | 7 | 207.1 | 0 | Yes |
| glm-5.3 | S3A1/U1 | 35 | 0 | 265162 | 133 | 10 | 244.5 | 1 | Yes |
| glm-5.3 | S3A2/U0 | 36 | 0 | 187032 | 119 | 1 | 190.2 | 0 | Yes |
| glm-5.3 | S3A2/U1 | 36 | 0 | 260043 | 126 | 3 | 225.1 | 0 | Yes |
| glm-5.3 | S3A3/U0 | 35 | 0 | 258349 | 114 | 0 | 175.0 | 1 | Yes |
| glm-5.3 | S3A3/U1 | 36 | 0 | 353485 | 125 | 0 | 204.4 | 0 | Yes |
| nemotron-3-super | S0A0/U0 | 36 | 0 | 115006 | 113 | 15 | 258.9 | 0 | Yes |
| nemotron-3-super | S0A0/U1 | 0 | 0 | 1431590 | 679 | 639 | 2175.5 | 0 | No |
| nemotron-3-super | S0A1/U1 | 33 | 0 | 240374 | 130 | 20 | 344.2 | 2 | No |
| nemotron-3-super | S0A2/U1 | 34 | 0 | 229352 | 128 | 15 | 365.6 | 2 | No |
| nemotron-3-super | S3A3/U1 | 35 | 0 | 363998 | 121 | 12 | 381.7 | 1 | Yes |
## Interpretation and limitations
The operational design principle is to advertise information where inference is unreliable or expensive. Test sufficiency for intended consumers before adding supplemental semantics. The study is bounded by the Tasks domain, fixed goals, three repetitions, named hosted models, sequential phases and strict action contract. Effective provider settings, immutable artifacts and billing are unverified. Three invalid model URIs were adjudicated under the F1 continuation amendment; raw evidence preserved. Net effects exclude transient changes. No new hosted runs or apparatus changes. The first analyzer invocation mistakenly included shared JSONL ledgers; it rejected those inputs. Re-running with only UUID trace filenames produced zero issues.
## Supporting tables
Cell totals, goal means, goal-level contrasts and aggregate contrasts are provided as CSV; Pareto objectives and dominance relationships as JSON. Contrasts use right minus left, with relative expenditure changes based on left. Cross-model comparisons use matched conditions; GLM within-model comparisons vary one axis, including nonadjacent levels. Secondary measures retain existing analyzer definitions. Raw traces and run identifiers are excluded from these tables. Review before public release.
