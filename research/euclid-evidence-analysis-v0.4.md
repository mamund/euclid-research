# EUCLID evidence analysis specification

Version: 0.4 | Date: 2026-12-18 | Status: Approved analytical policy; implementation validation pending

Proposed repository location: `research/evidence-analysis.md`

## 1. Purpose and boundaries

Define an offline, deterministic NodeJS analyzer for recorded experimental evidence. It consumes JSONL traces and versioned reference specifications, preserves the independent evaluator's outcome, and emits request-level, run-level and aggregate observations. No inference, API calls, model conditioning, evaluator changes or evidence mutation are permitted. Analysis rules are versioned separately from the harness.

## 2. Input contract and integrity

Accept files or recursively enumerated directories of JSONL files. Archives may be extracted by the operator. Use an explicit corpus manifest for published analyses, identifying run IDs, source digests and inclusion criteria. Sort deterministically; hash raw bytes with SHA-256. Deduplicate identical run IDs and bytes; reject conflicting duplicates. Validate event sequence, run identity, parseability and required lifecycle events. Preserve incomplete runs in an issue ledger; never silently discard or count them as successes. Distinguish missing, zero, not applicable and indeterminate.

The following event fields were observed in sample traces from the existing U0 and U1 archives. Full schema coverage remains an implementation validation task.

| Event | Recorded fields used |
|---|---|
| run.started | data.manifest (environment, goalId, harness, evaluator), specification |
| environment.verified | data.treatment, specification digests, before; U1 uriMode and uriMapping |
| model.provenance | provider, name, options, provenanceVerified |
| model.request | data.input, configuration |
| model.context | inputBytes, estimatedInputTokens, capacity, reservedOutputTokens |
| model.response | data.output, metrics.inputTokens/outputTokens/durationMs, providerMetrics.done_reason, prompt_eval_cached_count |
| action.parsed | action, method, uri, headers, body or stop claim |
| http.request | method, uri, headers, body |
| http.response | status, uri, headers, body (serialized text) |
| run.terminated | reason, claim, steps, requests |
| evaluation.completed | status, stateMatches, claimAssessment, selectionEvidence where applicable, before/after where present |
| environment.uriMapping | final U1 mapping, including dynamically created resources |
| run.completed | evaluation, validity, reason, steps, requests |

Join request/response pairs by event order within a run; flag unmatched events and transport failures. Cross-check counters rather than trusting filenames. Historical traces without uriMode may be classified U0 only using an explicit corpus/version rule; record that derivation. Join complexity from the pinned goal registry. Never use private mapping or registry information as evidence that the agent saw an affordance.

## 3. Request classification

### 3.1 Address provenance

Assign one mutually exclusive code to each request using only information available before that request:

| Code | Meaning |
|---|---|
| E | Initial request to supplied entry URI |
| A | Target address matches an affordance in the most recent HTTP response available to the agent |
| R | Target address matches an affordance in an earlier available response |
| D | Target address disclosed through another runtime channel, e.g. Location, or supplied entry URI revisited |
| M | No prior disclosed address matches, with complete observable history |
| I | Indeterminate due to incomplete history, unsupported representation or ambiguous matching |

D and I extend the earlier E/A/R/M proposal to avoid treating legitimate non-affordance disclosure or missing evidence as manufacture. Preserve all candidate source event sequences, relation names and disclosure channels; prefer A over R over D for the primary code. Record the source of first disclosure separately. A0 can contain D or M; affordance adherence itself is not applicable at A0.

Resolve relative hrefs against response URI, compare scheme/host/port/path using standard URL parsing, preserve path case and trailing slash. Compare query separately; do not equate distinct encoded paths or silently strip query values from fixed links. For current EUCLID bare hrefs, compare base address and assess query construction independently. Do not infer URI templates from ordinary paths. Confirm response availability in the subsequent model input using the actual harness serialization; if this cannot be established, mark exposure unverified. Do not count an address echoed only after the request as prior disclosure.

### 3.2 Interface construction

For every candidate affordance record method and input assessment separately. Evaluate each candidate as a whole; never combine a method from one candidate with inputs from another to fabricate a match.

| Dimension | Values |
|---|---|
| Method | matches explicit method; conflicts; unspecified; indeterminate |
| Input names/location | conforms; conflicts; unspecified; indeterminate; not applicable |
| Input constraints | conforms; conflicts; unspecified; indeterminate; not applicable |
| Media type | conforms; conflicts; unspecified; indeterminate; not applicable |

A1 omits methods and input definitions; A2 omits input definitions. Unspecified means the model supplied information absent from the affordance, not that it violated a contract. A3 empty inputs is explicit, distinct from absent inputs. Check query names, repeated keys, body property names, required fields and supported constraints where specified. Unsupported constraint vocabulary must be indeterminate. Preserve candidate ambiguity. An address match alone is not full operation adherence.

Report a separate operation-match classification (compatible with all advertised applicable fields, conflict, partial/unspecified, no advertised candidate, indeterminate). Preserve the historical method/path/query-name matching rule as a versioned compatibility metric to reconcile prior reports; do not equate it with the new address metric.

### 3.3 U1 address provenance

Audit initial model input for opaque addresses and mapping/seed disclosure. For each opaque target, record first prior disclosure event, channel and verified presence in model input. Check target against recorded mapping, including final mapping for created resources, only for independent verification. Flag unexplained addresses, mapping inconsistencies and missing evidence. A successful request to a previously disclosed unpredictable address supports runtime acquisition, not exclusive reliance or proof of internal reasoning.

## 4. Run measurements

| Category | Measurements |
|---|---|
| Outcome | Evaluator status, stateMatches, selectionEvidence, agent claim, termination, validity |
| State | Actual net changes, unexpected net changes relative to goal specification; transient effects unknown unless separately recorded |
| Requests | Total, E/A/R/D/M/I counts, interface assessments, method distribution, safe/unsafe by HTTP semantics, status classes, transport failures |
| Recovery | Subsequent successful requests after errors; exact repeated request signatures; no inferred intent |
| Model | Requests attempted, responses received, parsed actions, provider finish reasons, malformed actions, context limits |
| Tokens | Sum reported input and output tokens, cache count and coverage, conservative estimates separately |
| Representation | UTF-8 body bytes, data/metadata/affordance presence, affordance count, annotation and constraint counts, optional compact serialized component bytes |
| Time | run.completed minus run.started; sum model durations separately |
| Conditions | S/A/U, goal and complexity, model/provider/settings, specification digests, apparatus revision when recorded |

For component bytes, use a specified compact JSON serialization and report as derived sizes, not wire bytes or additive token attribution. Count semantic annotations at documented representation locations, not domain properties with coincidental names. Actual response sizes and cardinality are endogenous to the agent's path; report by response type as well as per run. Do not infer dollar cost from token counts without a versioned pricing model. Cached counts are provider-reported. Missing token values remain missing and coverage is reported.

### 4.1 Token and cache accounting

Leave provider caching behavior unchanged; do not introduce cache-busting prompt content. Logical token expenditure (reported total input plus output tokens) is the primary comparative cost proxy, not a measure of physical compute or billing. Record total input, cached input and output separately for each call. Derive uncached input as total input minus cached input only when the provider field semantics establish that cached input is included in total input and the counts are valid. Otherwise report uncached input as unknown. Never treat absent cache counts as zero. Flag negative counts or cached counts exceeding total input. Report cache coverage and cached-token fraction using only calls with valid paired counts. Distinguish initial-call and subsequent-call caching. Preserve provider-reported durations separately. Financial cost is secondary and requires a verified, versioned pricing or billing model; do not assume per-token pricing applies to a subscription.

Ollama Cloud cache policy is outside experimental control; no documented cache bypass has been established. Formal experiments should randomize treatment order and record cache metrics for every call. Elapsed time is secondary and must be interpreted alongside cache utilization and hosted inference variability.

A malformed action following done_reason length is recorded as both malformed termination and provider-reported output limit. Do not reinterpret this as a normal agent decision to stop. Goal success and termination remain independent.

## 5. Aggregation and comparisons

Group by S/A/U, model/configuration, goal/complexity, specification and apparatus revision, with explicit cohort selection. Report counts of included, incomplete, invalid, successful, failed and indeterminate runs. Preserve development-only status.

- Success rate = successful runs / evaluable runs; report missing evaluation count and total attempts alongside it.
- Manufactured-address rate = M / classifiable non-entry requests (A+R+D+M); report I separately. Affordance address match rate = (A+R)/(A+R+D+M) for A>0 only. Also report raw counts and historical compatibility metric.
- HTTP error rate = 4xx+5xx / HTTP responses; transport failures separate. Report 4xx and 5xx separately.
- Tokens per attempt = total reported tokens / attempts with complete token accounting. Report coverage and input/output separately.
- Successful-run cost = mean tokens among successful runs with complete accounting. Total pursuit cost per achieved goal = tokens across all attempts / number of successes, only when cohort token accounting is complete and successes >0. Use null when denominator is zero; never report zero cost for failure-only cohorts. Analogous request measures apply.
- Report sums, means, medians, ranges and sample counts; retain per-goal paired differences for matched conditions. No inferential claims from single development trials. Formal repetitions and uncertainty methods are separate protocol decisions.
- For SI04 report adjacent A-level deltas in success, costs and errors. For SI05 report adjacent S-level deltas. For SI06 report nondominated conditions with explicit objectives and missing-data exclusions; do not collapse into a weighted score by default. The approved objectives are maximizing goal achievement and minimizing unexpected net state changes, logical token expenditure, HTTP requests and HTTP errors. Compare matched cohorts with explicit denominators; report failure-only effective costs as undefined. Elapsed time is secondary. SI07 requires matched U0 cohorts and current apparatus controls.

### 5.1 Research question traceability

Use the primary questions and supporting investigation identifiers defined in `research/questions.md` v0.2. The consolidation changes reporting organization, not measurement definitions.

| Primary question | Supporting investigations | Required analytical outputs |
|---|---|---|
| RQ1: Runtime information dependency | SI02, SI07 (U0/U1 contrast) | Goal outcomes, address provenance, interface construction, manufactured counts/rates, matched A/U comparisons |
| RQ2: Operational efficiency | SI03, SI05, SI07 | Goal outcomes, net state effects, HTTP errors, requests, model calls, tokens, representation sizes, adjacent A/S contrasts under each U condition |
| RQ3: Representation sufficiency | SI04, SI06 | Adjacent A-level marginal changes, matched goal/model strata, nondominated conditions, success and safety requirements, cost measures |
| Cross-cutting measurement validation | SI01 | Classification coverage, hand-labelled trace agreement, indeterminate cases, disclosure audit and reconciliation with historical metrics |

Retain the supporting investigation identifiers in analytical summaries and use primary question identifiers to organize research reporting. Do not infer a payoff threshold or optimal condition until the relevant criteria and comparisons are established.

## 6. Outputs and reproducibility

Proposed CLI: `npm run analyze -- ./review/u1/ --out ./analysis/u1` (not implemented). Emit `runs.csv`, `requests.csv`, `responses.csv`, `summary.json`, `report.md`, `issues.json` and a provenance manifest with analyzer version, rule version, input digests and cohort selection. JSON retains candidate-level details; CSV uses stable columns and explicit nulls. Stable sorting, serialization and numeric rounding; no wall-clock generation timestamp in deterministic outputs. Never overwrite input evidence. Avoid reproducing raw prompts, secrets or mapping seeds in public summaries.

## 7. Acceptance tests

Use synthetic labelled traces for entry revisits, relative URLs, retained affordances, Location, A1 missing method, A2 missing inputs, A3 explicit empty inputs, shared URI/multiple methods, mismatched inputs, unknown constraints, opaque disclosure before/after request, duplicate evidence, incomplete traces, zero-success cohorts, missing token counts, absent versus zero cache counts, invalid cache counts, initial versus subsequent cache hits, and verified versus unknown cache accounting semantics. Verify deterministic byte-identical output for identical inputs and rules.

Validate against the 96 corner runs: 48 U0 successes, 24 U1 successes and 24 U1 failures; U1 A0 194 HTTP errors, U1 A3 85 successful HTTP requests; prior audit identified 61 opaque requests with prior disclosure. Reconcile prior token and request totals, document differences caused by new classification rules, and hand-audit representative traces across goals and treatments. These are prior report benchmarks, not newly computed analyzer results. Do not tune classification to force agreement.

## 8. Approved decisions and remaining validation

The six address provenance codes, independent address/method/input assessment, cost aggregation denominators and five Pareto objectives are approved. Retain the historical compatibility metric separately from the manufactured-address rate. The latter excludes disclosed addresses from its numerator, including non-affordance disclosures (D).

Full schema coverage, hand-labelled classification checks and reconciliation against the 96 development runs remain implementation acceptance tasks. Net state comparison cannot detect transient changes without additional evidence. The approved cache policy is recorded in section 4.1. Full causal cardinality analysis, provider billing semantics and formal statistical protocol are deferred. No analyzer or apparatus changes are made by this specification revision.

## Revision history

- v0.4: Recorded approval of the remaining analytical decisions. Clarified manufactured-address rate terminology; retained historical compatibility reporting. Implementation validation remains pending.

- v0.3: Recorded approved cache policy, logical token cost proxy, cache coverage and accounting rules, secondary timing and financial measures, and proposed Pareto objectives. Other analytical review decisions remain provisional.
- v0.2: Aligned references and measurement traceability with the three approved primary research questions and seven supporting investigations. Existing classification, aggregation and acceptance rules retained.
- v0.1: Initial draft.
