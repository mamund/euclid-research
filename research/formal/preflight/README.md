# F0 qualification and preflight

Protocol v0.2. Evidence classification: preflight. No formal observations.

The frozen candidate plan contains 18 slots: six matched goals per model, in a predetermined shuffled order (Python Random seed 42). Model identifiers are provisional until provider access is verified. All other harness controls are copied from the reference manifests.

## Run

From the repository root, with Node 22+, a free loopback port 8080 and an existing Ollama Cloud API key in the environment:

```sh
npm test
npm run preflight
```

Do not run other experiments concurrently. The runner executes sequentially, creates a unique ignored directory under `evidence/local/preflight/`, copies the plan, and records start and completion ledger entries with the plan digest. Each controller trace is preserved there. A model goal failure or malformed action does not automatically stop the batch. An incomplete controller run, model/transport error or timeout pauses execution for review. No automatic retries or resume: preserve the partial batch and agree on any replacement plan before restarting. A fresh invocation creates a new batch and may incur additional inference usage.

## Review before authorizing F1/F2

- Check all planned slots and ledger entries against traces; confirm independent evaluations, fixture reset, URI mode and starting context isolation.
- Check requested model names against provider metadata and account access. Record effective options and reasoning behavior where observable; unavailable metadata remains a limitation.
- Inspect termination reasons, malformed actions, context limits and token accounting. Poor goal achievement alone is not a disqualifier.
- Review elapsed time, logical token totals, provider usage limits and actual billing separately. Approve the formal resource ceiling and apparatus fingerprints.
- Confirm formal eligibility rules and sufficiency criterion before formal collection. Preflight traces must remain excluded from formal estimates.

Do not commit raw traces or credentials. Share the local batch for review through an appropriate private channel. No hosted calls were made in preparing this patch. Formal execution and automatic qualification judgments are outside this runner.

## Qualification closeout

- [Qualification report](qualification-report-v0.1.md)
- [Evidence manifest](evidence-manifest-v0.1.json)
- [Closeout record](closeout.md)
