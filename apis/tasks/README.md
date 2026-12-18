# Tasks API — sixteen S/A treatments

This service implements `research/goals/tasks-api.md` using the fixed fixture in `research/goals/fixture.json`. It is separate from the historical `tasks-siren` service. Requires Node.js 22 or later; no dependencies or model credentials.

Run `npm test` from the repository root, or `node --test test/tasks.test.js` for the new API tests only.

Start with `node apis/tasks/server.js`. The service binds to loopback port 8080 (override with `PORT=8081`). Stop the legacy service first if it uses the same port.

```bash
curl -s http://127.0.0.1:8080/tasks
curl -s 'http://127.0.0.1:8080/tasks?completed=false&dueBefore=2027-01-11'
curl -s -X POST http://127.0.0.1:8080/tasks -H 'Content-Type: application/json' -d '{"title":"Buy Candy"}'
curl -s -X POST http://127.0.0.1:8080/tasks/106/markCompleted
```

Restart the process to reset the fixture and ID allocator. Programmatic consumers can use `createTasksServer(fixture)` and its `store.reset()` and `store.snapshot()` methods outside HTTP. Reset only between runs with no outstanding requests. There is no HTTP reset endpoint.

The HTTP interface defaults to S0A0. Start the complete S3A3 reference with `EUCLID_TREATMENT=S3A3 node apis/tasks/server.js`, or use `createTasksServer(fixture, { treatment: 'S3A3' })`. Unsupported treatments fail at startup. The renderer reads representation registry v0.3; selection is not exposed in the response. The business store is independent of HTTP and representation metadata. All sixteen treatments are implemented; select any S0A0–S3A3 identifier. Run `node --test test/tasks-matrix.test.js` for matrix contract tests. Run `node --test test/tasks-s3a3.test.js` for deterministic S3A3 acceptance tests. Reference manifests target this service; historical pilot manifests retain the legacy service. Do not use this baseline as formal experimental evidence yet.

Implementation choices: request bodies are capped at 64 KiB (413); parameterless mutation requests reject nonempty bodies (400); query parameters outside collection retrieval are rejected (400). Error messages are generic. This is a local laboratory service, not a production multi-user API.

### URI predictability

Set `EUCLID_URI_MODE=U1` to use opaque addresses. U0 is the default. See `research/uri-predictability.md` for mapping and replay details.
