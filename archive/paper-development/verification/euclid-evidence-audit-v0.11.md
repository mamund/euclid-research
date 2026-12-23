# EUCLID publication evidence audit v0.11

## Sources and scope
Repository snapshot 20261223-153444; combined F2 evidence ZIP; manuscript v0.10; protocol v0.3; F2 closeout and F3 consolidated report and cells CSV. Read-only verification; no inference or evaluator replay.

## Results
- 1,512 unique formal manifest IDs, 42 cells of 36 observations.
- All 1,517 files listed in the combined evidence manifest match SHA-256 (includes non-trace files).
- Independent aggregation of recorded evaluation status, model response token metrics, HTTP request events, HTTP response status >=400, and first-to-last trace timestamp differences matches all 210 corresponding cell values.
- Totals: 1,232 successes, 11,563,967 logical tokens, 6,864 requests, 2,500 HTTP errors.
- F3 trace elapsed total 12,907,215 ms; F2 closeout controller elapsed total 12,918,365 ms. Difference 11,150 ms. These are differently labeled measures; exact timing boundary explanation not independently established. Manuscript Table 10 matches F3 trace elapsed values. Do not substitute closeout totals for trace totals.
- Table 8 matched counts, Table 10 expenditures, Table 11 sufficiency grid, Table 12 matched expenditures and affected counts agree with F3. GLM sufficient cells 13 U0 and 9 U1; five affected runs across corpus per accepted cell CSV. State-change classifications were not independently recomputed.
- S0 to S3 token increases at U1 A1/A2/A3: 41.6797%, 37.5096%, 74.1511%; manuscript rounding correct. Pareto set and nonreplication agree with F3 report; dominance not independently recomputed.
- G08 three first-repetition GLM traces: exact 695-byte initial listing, identical inputs, request methods/paths/statuses and termination reasons agree with manuscript; opaque aliases retained.
- Five representative goal statements and kinds match goal registry. Execution limits, thresholds and sufficiency criterion agree with protocol.

## Manuscript change
Section 5.4: clarify that 139/180, 138/180 and 107/180 count successful observations rather than distinct goals. Editorial handoff updated. No numerical results changed.

## Remaining work
Timing definition reconciliation before supplementary release; final bibliography normalization, figures, supplementary materials and publication metadata. This audit checks recorded metrics and accepted classifications; it is not a new independent evaluator replay, a full execution-order audit or an independent recomputation of all secondary metrics. Raw evidence remains private.
