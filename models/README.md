# Models and inference

Eligibility assessments, artifact checksums, tokenizer versions, inference settings and model adapters. Use the existing Qwen installation via the Ollama HTTP API for development. OLMo is the intended formal baseline candidate; no candidate is approved for formal research. Configure provider, endpoint, model identifier and inference options independently. Record exact digest, quantization, inference service version and effective prompt/template. Validate model-specific serialization before trials. Record training transparency and license evidence. Keep large artifacts outside Git.

Status: planning only.

## Ollama Cloud development runs

Use Node.js 22 or later. Supply `OLLAMA_API_KEY` through the environment;
never place it in a manifest. The adapter sends it only to the HTTPS
`ollama.com` origin and rejects redirects. Local execution remains unchanged.

```bash
read -rs -p 'Ollama API key: ' OLLAMA_API_KEY; echo
export OLLAMA_API_KEY
npm run experiment -- experiments/EXP-005-cloud.json --progress
unset OLLAMA_API_KEY
```

The new manifest is a development-only copy of EXP-005-olmo with a cloud
endpoint and provisional model `gpt-oss:120b`. Edit its model name to match
an available cloud model. No model eligibility is asserted. The adapter
queries `/api/tags` before inference; cloud metadata is recorded as
unverified, with unavailable fields omitted. A failed catalog request stops
the run. Inference still uses `/api/generate`; no automatic retries, prompt
changes or context-budget relaxation are introduced. HTTP errors (including
401, 429 and 5xx) remain explicit; existing timeout signals apply.
