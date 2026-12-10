# Generic execution harness

Node.js 22+, ES modules, zero npm dependencies. The runner accepts only the harness configuration, exact prompt, model adapter and recorder. It does not establish experimental conditions or evaluate outcomes.

From repository root, run `npm test`. No Ollama installation is needed for these tests.

Development-only invocation (requires a running target API and Ollama):

```sh
node harness/development.js experiments/EXP-001.json qwen2.5:3b
```

Use your installed model tag from `ollama list`. The initial target API and independent evaluator arrive in EUCLID-004. The development command records evidence but does not verify/reset the environment or evaluate outcomes; never use its output as formal research evidence.

Implementation defaults: 1 MiB decoded response body cap; same-origin requests only; no automatic redirects; raw Ollama prompt mode. Explicit num_ctx is required; a conservative UTF-8 byte budget with a 256-token margin rejects potentially oversized prompts. This is not exact tokenizer verification; model-specific formatting, output budget and truncation verification remain pending. Use disposable local APIs, no secrets. HTTP headers are normalized by fetch. The runner enforces the execution timeout using an abort signal; adapters must honor it.
