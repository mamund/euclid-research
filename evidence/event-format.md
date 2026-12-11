# Evidence events v0.1

One JSON object per line, UTF-8. Each event has runId, sequence (starting at 1), timestamp (UTC ISO 8601), type and data object. Controller and runner share an ordered recorder. Preserve raw outputs, complete observed HTTP bodies and exact effective model inputs. Record request before attempting it. No credentials or real personal data in fixtures.

| Type | Data |
|---|---|
| run.started | Resolved manifest, prompt bytes/text and digest, input serialization and digest, model/provider provenance |
| environment.verified | Expected and actual baseline fingerprint, verification status |
| model.request | Exact effective input and inference configuration |
| model.response | Raw output and metrics |
| action.parsed | Validated action |
| http.request | Resolved request and body |
| http.response | Status, URI, headers and text body |
| run.error | Phase, error details |
| run.terminated | Runner reason and agent claim if present |
| evaluation.completed | Independent verdict and supporting evidence |
| run.completed | Summary and validity status |

Record failure and incomplete runs as well as successes. Controller must abort on failed initial verification. Fingerprint algorithm and retention policy remain pending. Evidence is external to model context except the action/observation history defined in harness/contracts.md.

## Controller implementation

`model.provenance` records provider identity separately from `run.started`. `environment.verified` records the pinned fixture-file digest, actual file digest, and SHA-256 hashes of JSON.stringify of the parsed fixture and initial snapshot. `evaluation.completed` includes before and after snapshots. Development logs are written to `evidence/local/development/` and are ignored by Git.

EUCLID-009 adds `model.context` before inference, containing adapter budget estimates and admission status. `model.request` includes inputBytes; `model.response.context` includes reported token counts when available. A rejected budget produces `run.error` with context details and `run.terminated` reason `context-limit`. Estimates are explicitly unverified.

EUCLID-011 records the effective `environment.semanticLevel` in the resolved manifest and `environment.verified.semanticLevel`. Verification includes matching the server's configured level; it does not independently hash the emitted representations.
