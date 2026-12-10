# Model adapter contract v0.1

`createModel(config)` returns an adapter with asynchronous `generate(context)` accepting the complete serialized context string. Return `{output, metrics}` where output is raw generated text and metrics includes available inputTokens, outputTokens, durationMs; retain provider-specific metrics separately. Missing metrics remain absent, not zero. Record provider, endpoint, model identity/digest, quantization, effective template, inference settings and provider version. Adapter errors are explicit; no hidden retries or action repair.

Initial provider: Ollama HTTP /api/generate, non-streaming. Raw mode is the proposed starting point; verify model-specific formatting and record effective template before runs. No hidden prompt augmentation or automatic tool calling. Qwen for development; OLMo candidate for formal baseline. Exact installed model tag remains to be confirmed.
