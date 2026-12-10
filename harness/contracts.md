# Harness contracts v0.1

The controller supplies only config.schema.json fields. No treatment metadata enters the runner or model context. The controller verifies initial state and independently evaluates the result after termination.

## Context

Use exact prompt text followed by a newline and compact JSON.stringify of {goal, entryUri, inputs}, in that order. Subsequent turns append newline-delimited compact JSON records containing the validated action under `previousAction` and the observation under `observation`, in chronological order. Rebuild the full context each invocation; no cross-run history, automatic summarization or hidden instructions. Append config.outputInstruction once after history (default: Return only your next JSON action.; empty string disables). Record exact input sent to the adapter; provider templating is separate. Limits are enforced by the runner, not added to the prompt. Abort on context overflow rather than silently truncating.

## Actions and observations

Validate one complete JSON object against action.schema.json. Reject malformed or extra content without repair or retry. The request URI may be relative to the latest response URI (initially entryUri); resolve and record it before execution. Allow only HTTP(S) on the authorized test origin; disable automatic redirects. Reject invalid methods, headers and bodies at transport boundary; GET/HEAD require null body. A string body is sent as text, other non-null JSON values are serialized as JSON; do not infer application headers. Null means no body.

Return observations with type http.response, status, uri, headers and body (text). Preserve non-2xx responses. Transport errors use type http.error, uri and message; no invented status. Record errors and terminate on transport failure for baseline. Use disposable local environments; enforce time and response-size limits, with overflow recorded as failure rather than silent truncation. Exact size cap to be selected before execution.

Each model invocation counts as a step; each attempted HTTP request counts against maxRequests. Stop on agent stop, malformed action, exhausted budget, timeout or execution failure. The wall-clock timeout covers the execution loop. Distinguish runner termination from agent claim and evaluator outcome. No automatic retries, planning, semantic interpretation or evaluation in the runner.

EUCLID-009: context accounting is delegated to the adapter. The development-estimate policy is an exploratory exception to the intended strict truncation protection: it does not establish that the provider retained the complete input. Formal runs require independently validated tokenization and truncation behavior. The runner still transmits complete history and never compresses it.
