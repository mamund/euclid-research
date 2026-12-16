# Models and inference

Eligibility assessments, artifact checksums, tokenizer versions, inference settings and model adapters. Use the existing Qwen installation via the Ollama HTTP API for development. OLMo is the intended formal baseline candidate; no candidate is approved for formal research. Configure provider, endpoint, model identifier and inference options independently. Record exact digest, quantization, inference service version and effective prompt/template. Validate model-specific serialization before trials. Record training transparency and license evidence. Keep large artifacts outside Git.

Status: planning only.

## Ollama Cloud development runs

### Prerequisites

- Node.js 22 or later.
- An Ollama account and valid API key. Create or manage keys at <https://ollama.com/settings/keys>.
- Access to the cloud model specified in the experiment manifest.

No local Ollama server or dedicated GPU is required for cloud inference.

### Configure authentication

EUCLID reads `OLLAMA_API_KEY` from the environment. The adapter sends it only to the HTTPS `ollama.com` origin and rejects redirects.

Linux and macOS (Bash; start `bash` first if using another shell):

```bash
read -rs -p 'Ollama API key: ' OLLAMA_API_KEY
echo
export OLLAMA_API_KEY
```

Paste the key at the prompt and press Enter. Input is hidden and the key is not entered as a shell command. The export makes it available to Node.js processes launched from this shell.

Windows (PowerShell 7.1 or later):

```powershell
$env:OLLAMA_API_KEY = Read-Host "Ollama API key" -MaskInput
```

Repeat the setup when opening a new terminal session.

### Verify configuration

Bash:

```bash
test -n "$OLLAMA_API_KEY" && echo "API key is set"
```

PowerShell:

```powershell
if ($env:OLLAMA_API_KEY) { "API key is set" }
```

These checks confirm that the variable is populated without displaying its value. They do not validate the key with Ollama.

### Run a cloud experiment

From the repository root, ensure port 8080 is free (the controller starts its own Tasks API), then run:

```bash
npm test
npm run experiment -- experiments/EXP-005-cloud.json --progress
```

Inspect the independent evaluation and evidence path in the final summary. A successful run verifies remote connectivity and execution. Evidence is written under `evidence/local/development/`.

### Remove credentials

Bash:

```bash
unset OLLAMA_API_KEY
```

PowerShell:

```powershell
Remove-Item Env:OLLAMA_API_KEY
```

### Security considerations

- Never put API keys in manifests, commit them to Git, or include them in shared evidence or diagnostic output.
- Child processes inherit exported environment variables; use a trusted shell environment.
- Remote inference transmits prompts and relevant API responses to the provider. Use controlled, non-sensitive fixtures.
- Cloud usage may be subject to account limits and charges.

### Research considerations

The new manifest is a development-only copy of EXP-005-olmo with a cloud
endpoint and provisional model `gpt-oss:120b`. Edit its model name to match
an available cloud model. No model eligibility is asserted. The adapter
queries `/api/tags` before inference; cloud metadata is recorded as
unverified, with unavailable fields omitted. A failed catalog request stops
the run. Inference still uses `/api/generate`; no automatic retries, prompt
changes or context-budget relaxation are introduced. HTTP errors (including
401, 429 and 5xx) remain explicit; existing timeout signals apply.

Cloud runs remain development-only because immutable model provenance and effective inference parameters cannot be independently verified. Local Ollama execution does not require an API key and remains supported.
