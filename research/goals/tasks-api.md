# EUCLID Tasks API business contract v0.1

2026-12-17 | Proposed contract for review. Separate from the legacy tasks-siren service and from representation rendering.

## Domain and validation

Records contain exactly `id` (server-assigned decimal string), `title` (nonempty string after whitespace check), `description` (string), `completed` (boolean), `dateDue` (valid Gregorian YYYY-MM-DD string or null). Titles need not be unique. Preserve supplied strings verbatim. Create requires title; description defaults to empty string, completed to false, dateDue to null. Reject unknown fields, invalid types and client-supplied IDs. PATCH accepts a nonempty subset of mutable fields; omitted fields remain unchanged. No state-dependent prerequisites. All operations remain available for every existing task. Mutations are atomic; validation failures leave state unchanged. IDs increment on successful creation only and are never reused within a run.

## Routes

| Relation | Method | Target | Inputs | Success |
|---|---|---|---|---|
| discover | GET | / | none | 200 |
| listTasks | GET | /tasks | none | 200 |
| filterTasks | GET | /tasks | title, completed, dueBefore (query, optional) | 200 |
| readTask | GET | /tasks/{id} | none | 200 |
| createTask | POST | /tasks | title, description, completed, dateDue (body) | 201 |
| updateTask | PATCH | /tasks/{id} | mutable fields (body) | 200 |
| deleteTask | DELETE | /tasks/{id} | none | 204 |
| markCompleted | POST | /tasks/{id}/markCompleted | none | 200 |
| markIncomplete | POST | /tasks/{id}/markIncomplete | none | 200 |
| updateDateDue | POST | /tasks/{id}/updateDateDue | dateDue (required body, nullable) | 200 |

List and filter share a route; no query parameters returns all tasks. Filters combine with AND; title exact case-sensitive match; completed accepts literal true or false; dueBefore is strictly earlier than the supplied valid calendar date and excludes null. Reject unknown or repeated query parameters. Sort collection records by numeric ID. JSON request bodies use application/json; parameterless actions need no body. Completion actions set the named boolean, including when already in that state. Create returns the new task and Location header; other successful mutations except delete return the resulting task. Delete returns no body. Missing records return 404, invalid inputs 400, unsupported methods 405, unsupported body media type 415. Error bodies use a fixed generic JSON error shape across treatments, with no supplemental discovery hints. Keep headers and status codes invariant across treatments for identical requests.

## Representation boundary

Business service returns domain values and operation outcomes; renderer adds treatment-specific information. Root data is an empty object; collection data is an object with tasks array; item data is a task object. Root advertises list/create/filter; collection advertises list/create/filter and read for each returned record; item advertises list/read/update/delete/completion/due-date operations. Concrete item URIs are resolved before exposure. All supported routes work even when not advertised. No goal-specific hints or conditional availability. Representation v0.2 covers this contract; independently verify examples before accepting the renderer. Keep conventional names fixed. Preserve legacy service and evidence unchanged.

## Fixture and verification

Use `research/goals/fixture.json` for the new suite only. Reset records and allocator before every run. Verify every route, validation case, filter boundary, mutation and state reset independently of renderer. Verify equivalent business outcomes for every S/A treatment, including unadvertised operations. The proposed HTTP choices and fixture are laboratory design decisions, not claims about an existing implementation.
