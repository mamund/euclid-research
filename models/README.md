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

### Optional persistent authentication (Bash)

For regular use on Linux or macOS with Bash, store the key outside the repository. The following commands create a private directory and file before opening the editor:

```bash
mkdir -p ~/.config/euclid
chmod 700 ~/.config/euclid
(umask 077; touch ~/.config/euclid/credentials)
chmod 600 ~/.config/euclid/credentials
nano ~/.config/euclid/credentials
```

Enter this single line in the file, replacing the placeholder with your actual key:

```bash
export OLLAMA_API_KEY='your-actual-key'
```

Paste only the key between the quotes. Do not include `echo`, `Bearer`, or any other command as part of the value. Save and close the editor.

Load the file in your current shell:

```bash
source ~/.config/euclid/credentials
```

For automatic loading in new interactive Bash terminals, add the following block once to `~/.bashrc` (after any early return that applies to your interactive shell):

```bash
# EUCLID Ollama Cloud credentials
if [ -f "$HOME/.config/euclid/credentials" ]; then
  source "$HOME/.config/euclid/credentials"
fi
```

Alternatively, omit the startup block and source the file manually when returning to EUCLID. Login shells may need to source `.bashrc` from their login startup file.

Open a new terminal and verify that Node.js inherits the key without printing it:

```bash
node -e 'console.log(process.env.OLLAMA_API_KEY ? "Key available" : "Key missing")'
```

The file stores the key in plaintext; permissions restrict ordinary access by other users but do not encrypt it. Automatic loading makes the key available to child processes of the shell, including programs unrelated to EUCLID. Use manual loading if you prefer narrower exposure. The key remains subject to provider expiration or revocation.

### Troubleshoot authentication

If EUCLID reports `OLLAMA_API_KEY required for Ollama Cloud`, check that the file exists and source it explicitly, then repeat the Node.js check above. If manual loading works but a new terminal does not, check the active shell and its startup configuration.

To verify authentication independently of EUCLID, use a cloud model available to your account (replace the example model if necessary):

```bash
curl -sS -w '\nHTTP status: %{http_code}\n' \
  https://ollama.com/api/generate \
  -H "Authorization: Bearer $OLLAMA_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"gpt-oss:120b","prompt":"Return 42.","stream":false}'
```

HTTP 200 with a generated response confirms inference access. HTTP 401 indicates rejected authentication; check the stored value privately for an incorrect key, accidental prefixes or extra characters. Edit the file, source it again, and repeat the test. A populated environment variable alone does not establish valid authentication. Avoid verbose shell tracing or sharing credentials or screenshots containing them. If a key is exposed, revoke it through Ollama and replace it in the credentials file.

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

To disable persistent authentication, also remove the startup block from `~/.bashrc` and delete the credentials file if it is no longer needed. Unsetting the variable alone does not remove the stored key.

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

Current runs remain development-only pending formal validity implementation. Remote inference alone is not a methodological exclusion; see the [model provenance policy](../research/model-provenance.md). Local Ollama execution does not require an API key and remains supported.
