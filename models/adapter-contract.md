# Model adapter contract v0.1

`createModel(config)` returns an adapter with asynchronous `generate(context)` accepting the complete serialized context string. Return `{output, metrics}` where output is raw generated text and metrics includes available inputTokens, outputTokens, durationMs; retain provider-specific metrics separately. Missing metrics remain absent, not zero. Record provider, endpoint, model identity/digest, quantization, effective template, inference settings and provider version. Adapter errors are explicit; no hidden retries or action repair.

Initial provider: Ollama HTTP /api/generate, non-streaming. Set model.raw explicitly (false uses native template; true bypasses it). Default false for legacy manifests. Record template, system and parameters reported by Ollama; exact rendered provider prompt is not independently captured. No hidden prompt augmentation or automatic tool calling. Historical local candidates are retained for future work. Initial research uses remote inference under the [model provenance policy](../research/model-provenance.md).

## Context accounting (EUCLID-009)

Optional adapter method `contextBudget(context)` reports UTF-8 bytes, estimated input tokens, output reserve (`num_predict`, default 256), native-template allowance (128), capacity and policy. The default conservative policy estimates one token per byte. `development-estimate` uses ceil(bytes/2), explicitly for exploratory runs only. Neither estimate independently verifies provider tokenization or template overhead. No exact tokenizer endpoint or truncation guarantee has been established for the installed runtime. Full input is always transmitted if admitted; provider-reported counts are retained after inference but cannot prove absence of truncation. Do not use the estimated policy for formal evidence. Context rejection carries code CONTEXT_LIMIT and is classified separately by the runner. No retries or history compression.

## Cloud development extension

For the HTTPS `ollama.com` origin only, use bearer authentication from
`OLLAMA_API_KEY`. Never serialize credentials. Cloud provenance records the
requested model, endpoint, options and available catalog metadata, marked
`provenanceVerified: false`. Local provenance requirements remain unchanged.
Cloud catalog metadata does not establish an immutable model artifact or
actual effective inference configuration. Current controller runs remain development-only pending formal validity implementation; cloud execution alone is no longer a methodological exclusion.
