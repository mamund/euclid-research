# Offline evidence analyzer (increment 0.1)

Run with Node.js 22 from the repository root:

```bash
node analysis/analyze.js review/s0a0 review/four-corners review/u1 --historical-u0 --out analysis-output
node --test test/evidence-analysis.test.js
```

Input directories must contain only the intended corpus. The explicit historical flag permits traces without URI mode to be treated as U0; use only for verified historical U0 evidence. Output directory must not exist. No package script or dependencies are required.

This increment implements ingestion, raw digests, sequence and selected lifecycle checks, duplicate detection, observed address provenance, preliminary method/input-name checks, run accounting and basic grouped totals. It is not the complete v0.4 specification. In particular, constraint/media-type checks, full operation matching, mapping audit, pinned goal join, transport/incomplete-run handling, full cache summaries, matched comparisons, Pareto analysis, Markdown report and comprehensive acceptance tests remain outstanding. Candidate input-name checks are preliminary and must not be used as full contract adherence. Cache counts are recorded without assuming billing or uncached-token semantics. Output contains request URIs; keep it as local research evidence.

Validated on the 96 existing corner traces with the explicit historical U0 rule: 96 accepted, zero ingestion issues, 72 successes, 24 failures. All token totals and HTTP counts reconcile with prior corner reports. Address provenance is a different metric from the earlier method/path/query-name compatibility audit. Seven focused unit tests pass. No live inference or API calls were made.
