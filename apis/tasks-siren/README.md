# Tasks Siren

From repository root: `node apis/tasks-siren/server.js`. Binds to 127.0.0.1:8080 (override PORT). Restart to restore the baseline fixture. No persistent storage or reset endpoint. For controller integration, import `loadFixture` and `createTasksServer`; the returned snapshot function reads cloned state directly, outside HTTP.

`curl -i http://127.0.0.1:8080/` discovers the collection. GET /tasks and GET /tasks/{id} read resources; POST /tasks accepts application/json with required nonempty title and optional description. Successful creation returns 201 and Location. Other operations are unsupported. Siren responses use relative URI references; the harness already resolves them. The two-record fixture and deterministic numeric-string IDs are development choices. No authentication or production deployment intended.

## Semantic enrichment (EUCLID-011)

Set `SEMANTIC_LEVEL=S3 node apis/tasks-siren/server.js` for standalone use, or set `environment.semanticLevel` in an experiment manifest. Allowed values: `legacy`, `S0`, `S1`, `S2`, `S3`. Omission preserves the previous representation (`legacy`), which already contains some titles and a root description. It is not S0. The level is fixed at server creation.

S0 emits structural controls; S1 adds titles; S2 adds titles and descriptions; S3 additionally labels affordance descriptions safe or unsafe. S2 uses “Use this affordance to ...”; S3 uses “Use this safe affordance to ...” or “Use this unsafe affordance to ...”. Resource and input-field descriptions are identical between S2 and S3. Siren description members are an experimental extension. Task properties remain domain data; no per-property metadata or error enrichment is introduced. Embedded task entities have resource metadata; their self links carry safe affordance metadata. No new operations are introduced.
