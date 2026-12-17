# Tasks API — business baseline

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

The HTTP interface currently emits only the S0A0 envelope. The business store is independent of HTTP and representation metadata. Other treatments, goal evaluators and controller integration are future work. Existing experiment manifests still target the legacy service. Do not use this baseline as formal experimental evidence yet.

Implementation choices: request bodies are capped at 64 KiB (413); parameterless mutation requests reject nonempty bodies (400); query parameters outside collection retrieval are rejected (400). Error messages are generic. This is a local laboratory service, not a production multi-user API.
