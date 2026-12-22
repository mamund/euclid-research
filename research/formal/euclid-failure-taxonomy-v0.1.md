# Failure evidence and classification v0.1

This supplementary descriptive analysis preserves the strict harness and independent evaluator. It introduces no treatments or inference calls. The existing analyzer remains authoritative for formal eligibility, state measurement and primary comparisons.

| Observation | Rule |
|---|---|
| Invalid JSON | Malformed-action termination; last response fails JSON parsing |
| Markdown fence | Same, but a complete outer Markdown fence encloses parseable JSON |
| Invalid action identifier | Parsed JSON object has an action other than request or stop |
| Action contract | Other parseable JSON rejected by the harness |
| HTTP interaction | Recorded 4xx/5xx status, retained by exact status |
| Transport | Recorded http.error |
| Resource | Recorded step/request/context limit or timeout termination; provider length completion separately |
| Execution error | Model-error or transport-error termination; cause not inferred |
| Unclassified | Other non-normal termination or missing action output |

A run can have multiple observations. A transport event and its termination may both be counted; these are event counts, not distinct root causes. Each observation references its original event sequence when available. A later 2xx response is an observable recovery indicator, not proof that the original error was corrected. The existing behavior analyzer supplies corrective retry and recovery episode metrics. Business outcome and unintended net state changes remain separate fields from the independent evaluation and existing state analysis. Unknown state measurement is not zero. Provider completion reasons are reported evidence, not independent proof of internal resource use. No causal attribution to API representations is inferred from an individual error.

## Run offline

From the repository root, with Node 22:

```bash
node analysis/failures.js evidence/local/preflight/*/????????-*.jsonl > /tmp/euclid-f0-failures.json
node analysis/failures.js --historical-u0 $(find review/s0a0 review/four-corners review/u1 review/u1-batch-* -name '*.jsonl') > /tmp/euclid-development-failures.json
npm test
```

Supply explicit run files, not attempt ledgers. Use the historical flag only for known historical U0 traces. The companion reuses existing structural ingestion, deduplicates identical runs, reports rejected inputs and exits nonzero on rejection. Do not interpret partial reports with rejected inputs as complete. Reports group by recorded evidence classification, validity, model and treatment/URI mode. They are descriptive only: recorded formal classification does not establish formal eligibility. For formal analysis supply only the eligible corpus reconciled by the primary analyzer. Keep output local until publication review.

## Validation

Repository archive 8: 240 development and 18 preflight traces accepted with zero rejections in separate invocations. F0: six malformed actions (three fences, two invalid JSON, one invalid identifier); three HTTP errors; no recorded resource exhaustion. All 171 regression tests passed (four new). No live inference calls. Existing ingestion required a narrow correction: the U0 URI map intentionally omits its seed; U1 still requires a seed. No source traces were changed.
