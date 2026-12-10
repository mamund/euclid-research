# Tasks Siren

From repository root: `node apis/tasks-siren/server.js`. Binds to 127.0.0.1:8080 (override PORT). Restart to restore the baseline fixture. No persistent storage or reset endpoint. For controller integration, import `loadFixture` and `createTasksServer`; the returned snapshot function reads cloned state directly, outside HTTP.

`curl -i http://127.0.0.1:8080/` discovers the collection. GET /tasks and GET /tasks/{id} read resources; POST /tasks accepts application/json with required nonempty title and optional description. Successful creation returns 201 and Location. Other operations are unsupported. Siren responses use relative URI references; the harness already resolves them. The two-record fixture and deterministic numeric-string IDs are development choices. No authentication or production deployment intended.
