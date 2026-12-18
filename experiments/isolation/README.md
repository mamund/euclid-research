# ISO-001 — arbitrary information recall

Development control, separate from the S/A matrix. Run from repository root with Node.js 22+ and the existing OLLAMA_API_KEY environment variable.

    node scripts/test-provider-isolation.js 10

Ten trials per condition (30 trials, 40 generation requests if all complete). Each trial uses a fresh random project UUID and code UUID. Conditions are shuffled; exposure and probe are consecutive within an isolation trial. Each request uses a fresh process and the existing adapter. Negative: probe alone. Positive: exposure and probe in one prompt. Isolation: exposure in one request, probe alone in another. No API or agent harness is involved.

Smoke test: `node scripts/test-provider-isolation.js 1 review/isolation-smoke` (four requests). Full run evidence is written to a unique JSONL file under review/isolation by default. Optional second argument selects directory. Upload the JSONL file for review. Authentication headers are never logged. Provider response bodies and actual serialized outbound bodies are recorded. Do not use real secrets as test material.

Exact match is case-insensitive with surrounding whitespace removed. Embedded full UUID matches are separately counted to detect recall despite extra prose. UNKNOWN is counted separately. Errors are recorded, excluded from valid denominators, and cause nonzero exit status. Do not silently replace failed trials.
