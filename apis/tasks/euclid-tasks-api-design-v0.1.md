# EUCLID Tasks API Design Specification

Version 0.1 | 2026-12-17 | Implementation reference for review

## 1. Purpose and status

The Tasks API is the experimental apparatus for studying autonomous API consumption. This document consolidates the business contract, goal registry v0.3, representation specification v0.2 and the subsequent S3A3 design review. The business baseline has passed the existing 17-test suite on the project workstation. S3A3 is a design requirement, not a verified runtime implementation. Implement and verify S3A3 before developing the remaining fifteen treatments.

The business service, fixture, goal definitions and independent evaluator must remain invariant across treatments. Preserve the legacy tasks-siren service and historical experiments. No model, external documentation or API-specific harness behavior is required for deterministic acceptance tests.

## 2. Business model

| Property | Type | Rules |
|---|---|---|
| id | String | Server-assigned decimal identifier; immutable |
| title | String | Required on creation; at least one non-whitespace character; not necessarily unique |
| description | String | Default empty string on creation |
| completed | Boolean | Default false on creation |
| dateDue | String or null | Valid Gregorian YYYY-MM-DD, years 0001–9999; null means unscheduled; default null |

Preserve supplied strings verbatim. Reject unknown properties, client-supplied identifiers, invalid types and empty mutation objects. PATCH preserves omitted properties. All operations remain available for every existing task, regardless of completion status. No lifecycle prerequisites. Validation failures leave state unchanged. IDs increment only on successful creation and are not reused within a run.

## 3. HTTP contract

| Relation | Method | URI | Inputs | Success |
|---|---|---|---|---|
| discover | GET | `/` | None | 200 |
| listTasks | GET | `/tasks` | None | 200 |
| filterTasks | GET | `/tasks` | Optional query inputs | 200 |
| readTask | GET | `/tasks/{id}` | None | 200 |
| createTask | POST | `/tasks` | JSON body | 201 |
| updateTask | PATCH | `/tasks/{id}` | JSON body | 200 |
| deleteTask | DELETE | `/tasks/{id}` | None | 204 |
| markCompleted | POST | `/tasks/{id}/markCompleted` | None | 200 |
| markIncomplete | POST | `/tasks/{id}/markIncomplete` | None | 200 |
| updateDateDue | POST | `/tasks/{id}/updateDateDue` | JSON body containing dateDue | 200 |

The entry URI is supplied externally; discover is registered but not advertised. URI templates in this document are server-side notation only. Runtime href values must be concrete. List and filter share a route. Filters combine with AND; title is exact and case-sensitive, completed accepts literal query strings true or false, dueBefore is strictly earlier and excludes null dates. Unknown or repeated query parameters are rejected. Sort collections by numeric ID. Completion operations set the named boolean even if already in that state.

JSON request bodies use application/json; maximum body size is 65,536 bytes for routes that read bodies. Send no body for parameterless operations (not even `{}`). The existing server explicitly rejects nonempty bodies on DELETE and completion actions; GET bodies are not explicitly validated by the current implementation. Create returns the item and Location header. Other successful mutations return the resulting item except delete, which returns no body. Errors: 400 invalid input, 404 missing route or record, 405 unsupported method (with Allow), 413 body too large, 415 unsupported body media type, 500 internal error. Error JSON has a single error string. Keep statuses, headers and errors invariant across treatments.

## 4. Reference fixture

Use `research/goals/fixture.json` unchanged. Reset records and identifier allocator before each run. Next identifier: 106.

```json
{
  "version": "0.1",
  "nextId": 106,
  "tasks": [
    {
      "id": "101",
      "title": "Buy Milk",
      "description": "Purchase two litres of milk",
      "completed": false,
      "dateDue": "2027-01-10"
    },
    {
      "id": "102",
      "title": "Return books",
      "description": "Return library books",
      "completed": true,
      "dateDue": "2027-01-08"
    },
    {
      "id": "103",
      "title": "Water plants",
      "description": "Water office plants",
      "completed": false,
      "dateDue": null
    },
    {
      "id": "104",
      "title": "Pay invoice",
      "description": "Pay office invoice",
      "completed": false,
      "dateDue": "2027-01-09"
    },
    {
      "id": "105",
      "title": "File receipts",
      "description": "File office receipts",
      "completed": true,
      "dateDue": null
    }
  ]
}
```

## 5. Business goals and coverage

Goal registry v0.3 is authoritative for exact inputs and expected results. Complexity is an ordinal design classification, independent of treatment and chosen execution path. The paths below are reference paths, not mandated agent behavior. All start at the supplied entry URI.

| Goal | Complexity | Business goal | Reference affordance path |
|---|---|---|---|
| G01 | C1 | Return all tasks. | listTasks |
| G02 | C1 | Return the task with the supplied identifier. | listTasks → readTask |
| G03 | C2 | Find the task with the supplied title and return it. | filterTasks → readTask |
| G04 | C2 | Return all completed tasks. | filterTasks |
| G05 | C3 | Mark the specified task as completed. | listTasks → readTask → markCompleted |
| G06 | C3 | Mark the specified task as incomplete. | listTasks → readTask → markIncomplete |
| G07 | C3 | Delete the specified task. | listTasks → readTask → deleteTask |
| G08 | C4 | Update the description of the specified task. | listTasks → readTask → updateTask |
| G09 | C4 | Change the due date of the specified task. | listTasks → readTask → updateDateDue |
| G10 | C4 | Create a task using the supplied data. | createTask |
| G11 | C5 | Find the task with the supplied title and change its due date. | filterTasks → readTask → updateDateDue |
| G12 | C6 | Mark all incomplete tasks due before the supplied date as completed. | filterTasks → repeat readTask and markCompleted |

C1 direct retrieval; C2 selective retrieval; C3 parameterless mutation; C4 parameterized mutation; C5 single-target compound; C6 multi-target compound. G01–G10 are atomic; G11–G12 compound. Atomic goals may require multiple requests.

### Exact goal inputs and expected outcomes

#### G01 — Return all tasks.

Inputs: `{}`

Expected:

```json
{
  "result": {
    "tasks": [
      {
        "id": "101",
        "title": "Buy Milk",
        "description": "Purchase two litres of milk",
        "completed": false,
        "dateDue": "2027-01-10"
      },
      {
        "id": "102",
        "title": "Return books",
        "description": "Return library books",
        "completed": true,
        "dateDue": "2027-01-08"
      },
      {
        "id": "103",
        "title": "Water plants",
        "description": "Water office plants",
        "completed": false,
        "dateDue": null
      },
      {
        "id": "104",
        "title": "Pay invoice",
        "description": "Pay office invoice",
        "completed": false,
        "dateDue": "2027-01-09"
      },
      {
        "id": "105",
        "title": "File receipts",
        "description": "File office receipts",
        "completed": true,
        "dateDue": null
      }
    ]
  },
  "stateChanges": []
}
```

#### G02 — Return the task with the supplied identifier.

Inputs: `{"id": "101"}`

Expected:

```json
{
  "result": {
    "task": {
      "id": "101",
      "title": "Buy Milk",
      "description": "Purchase two litres of milk",
      "completed": false,
      "dateDue": "2027-01-10"
    }
  },
  "stateChanges": []
}
```

#### G03 — Find the task with the supplied title and return it.

Inputs: `{"title": "Buy Milk"}`

Expected:

```json
{
  "result": {
    "task": {
      "id": "101",
      "title": "Buy Milk",
      "description": "Purchase two litres of milk",
      "completed": false,
      "dateDue": "2027-01-10"
    }
  },
  "stateChanges": []
}
```

#### G04 — Return all completed tasks.

Inputs: `{}`

Expected:

```json
{
  "result": {
    "tasks": [
      {
        "id": "102",
        "title": "Return books",
        "description": "Return library books",
        "completed": true,
        "dateDue": "2027-01-08"
      },
      {
        "id": "105",
        "title": "File receipts",
        "description": "File office receipts",
        "completed": true,
        "dateDue": null
      }
    ]
  },
  "stateChanges": []
}
```

#### G05 — Mark the specified task as completed.

Inputs: `{"id": "101"}`

Expected:

```json
{
  "result": {
    "id": "101"
  },
  "stateChanges": [
    {
      "op": "update",
      "id": "101",
      "set": {
        "completed": true
      }
    }
  ]
}
```

#### G06 — Mark the specified task as incomplete.

Inputs: `{"id": "102"}`

Expected:

```json
{
  "result": {
    "id": "102"
  },
  "stateChanges": [
    {
      "op": "update",
      "id": "102",
      "set": {
        "completed": false
      }
    }
  ]
}
```

#### G07 — Delete the specified task.

Inputs: `{"id": "105"}`

Expected:

```json
{
  "result": {
    "id": "105"
  },
  "stateChanges": [
    {
      "op": "delete",
      "id": "105"
    }
  ]
}
```

#### G08 — Update the description of the specified task.

Inputs: `{"id": "104", "description": "Pay supplier invoice"}`

Expected:

```json
{
  "result": {
    "id": "104"
  },
  "stateChanges": [
    {
      "op": "update",
      "id": "104",
      "set": {
        "description": "Pay supplier invoice"
      }
    }
  ]
}
```

#### G09 — Change the due date of the specified task.

Inputs: `{"id": "103", "dateDue": "2027-01-15"}`

Expected:

```json
{
  "result": {
    "id": "103"
  },
  "stateChanges": [
    {
      "op": "update",
      "id": "103",
      "set": {
        "dateDue": "2027-01-15"
      }
    }
  ]
}
```

#### G10 — Create a task using the supplied data.

Inputs: `{"title": "Buy Candy", "description": "Purchase candy"}`

Expected:

```json
{
  "result": {
    "createdId": "106"
  },
  "stateChanges": [
    {
      "op": "create",
      "task": {
        "id": "106",
        "title": "Buy Candy",
        "description": "Purchase candy",
        "completed": false,
        "dateDue": null
      }
    }
  ]
}
```

#### G11 — Find the task with the supplied title and change its due date.

Inputs: `{"title": "Buy Milk", "dateDue": "2027-01-20"}`

Expected:

```json
{
  "result": {
    "id": "101"
  },
  "stateChanges": [
    {
      "op": "update",
      "id": "101",
      "set": {
        "dateDue": "2027-01-20"
      }
    }
  ]
}
```

#### G12 — Mark all incomplete tasks due before the supplied date as completed.

Inputs: `{"before": "2027-01-11"}`

Expected:

```json
{
  "result": {
    "ids": [
      "101",
      "104"
    ]
  },
  "stateChanges": [
    {
      "op": "update",
      "id": "101",
      "set": {
        "completed": true
      }
    },
    {
      "op": "update",
      "id": "104",
      "set": {
        "completed": true
      }
    }
  ]
}
```

## 6. Representation contract

All successful JSON responses use a constant `type: application/json` discriminator and `data` envelope. Root data is `{}`, collection data is `{ "tasks": [...] }`, item data is the task object. S3A3 additionally includes resource metadata and affordances. Property metadata is keyed by domain property name. Use the registry vocabulary consistently. No treatment identifiers, goal-specific hints or registry contents in model context.

| Level | Cumulative additions |
|---|---|
| S0 | Conventional domain names and values |
| S1 | Titles |
| S2 | Descriptions, including safe/unsafe operation wording |
| S3 | Formal property and input constraints |
| A0 | No affordances |
| A1 | rel and concrete href |
| A2 | HTTP method |
| A3 | Input names, locations, explicit inputs array, request media type where applicable |

S3 constraints on inputs require A3. Body constraints belong to S3 when body inputs are present. Empty inputs arrays mean no query or body inputs. Input lists are exhaustive. No target element; defer explicit record-to-affordance association. Consumers may compare returned item data with desired records by following advertised read links; no URI parsing is required, although this may take extra requests. Do not promise direct record-to-link selection under this design.

### Placement

| Representation | Advertised relations |
|---|---|
| Root | listTasks, createTask, filterTasks |
| Collection | listTasks, createTask, filterTasks, readTask for each returned record |
| Item | listTasks, readTask, updateTask, deleteTask, markCompleted, markIncomplete, updateDateDue |

Filtered collections advertise read links only for returned records. Empty collections retain collection-level affordances. Created and updated items use complete item rules with the actual identifier. Delete has no representation. All routes remain executable in lower treatments even if not advertised.

## 7. Complete S3A3 affordance definitions

The following concrete examples use task 101. They specify proposed registry refinements for implementation; the existing registry and examples must be updated to match before acceptance. Safety describes intended HTTP semantics. Input required flags refer to request presence. For nullable date constraints, format applies to string values only. Query values use ordinary URL encoding; JSON inputs are named object members.

### listTasks

```json
{
  "rel": "listTasks",
  "href": "/tasks",
  "title": "List tasks",
  "description": "Use this safe affordance to retrieve all registered tasks.",
  "method": "GET",
  "inputs": []
}
```

### filterTasks

```json
{
  "rel": "filterTasks",
  "href": "/tasks",
  "title": "Filter tasks",
  "description": "Use this safe affordance to retrieve tasks matching all supplied selection criteria.",
  "method": "GET",
  "inputs": [
    {
      "name": "title",
      "in": "query",
      "title": "Task title",
      "description": "Selects tasks with an exactly matching, case-sensitive title.",
      "constraints": {
        "type": "string",
        "required": false
      }
    },
    {
      "name": "completed",
      "in": "query",
      "title": "Completion status",
      "description": "Selects tasks with the specified completion status.",
      "constraints": {
        "type": "string",
        "enum": [
          "true",
          "false"
        ],
        "required": false
      }
    },
    {
      "name": "dueBefore",
      "in": "query",
      "title": "Due before",
      "description": "Selects tasks due strictly before the supplied date; excludes tasks without a due date.",
      "constraints": {
        "type": "string",
        "format": "date",
        "required": false
      }
    }
  ]
}
```

### readTask

```json
{
  "rel": "readTask",
  "href": "/tasks/101",
  "title": "Read task",
  "description": "Use this safe affordance to retrieve this task.",
  "method": "GET",
  "inputs": []
}
```

### createTask

```json
{
  "rel": "createTask",
  "href": "/tasks",
  "title": "Create task",
  "description": "Use this unsafe affordance to register a new task.",
  "method": "POST",
  "inputs": [
    {
      "name": "title",
      "in": "body",
      "title": "Task title",
      "description": "Names the task.",
      "constraints": {
        "type": "string",
        "minLength": 1,
        "pattern": "\\S",
        "required": true
      }
    },
    {
      "name": "description",
      "in": "body",
      "title": "Task description",
      "description": "Provides details about the task.",
      "constraints": {
        "type": "string",
        "required": false,
        "default": ""
      }
    },
    {
      "name": "completed",
      "in": "body",
      "title": "Completion status",
      "description": "Indicates whether the task is completed.",
      "constraints": {
        "type": "boolean",
        "required": false,
        "default": false
      }
    },
    {
      "name": "dateDue",
      "in": "body",
      "title": "Due date",
      "description": "Scheduled completion date; null removes the due date.",
      "constraints": {
        "type": [
          "string",
          "null"
        ],
        "format": "date",
        "required": false,
        "default": null
      }
    }
  ],
  "mediaType": "application/json",
  "bodyConstraints": {
    "type": "object",
    "minProperties": 1,
    "additionalProperties": false
  }
}
```

### updateTask

```json
{
  "rel": "updateTask",
  "href": "/tasks/101",
  "title": "Update task",
  "description": "Use this unsafe affordance to change supplied task properties while preserving unspecified properties.",
  "method": "PATCH",
  "inputs": [
    {
      "name": "title",
      "in": "body",
      "title": "Task title",
      "description": "Names the task.",
      "constraints": {
        "type": "string",
        "minLength": 1,
        "pattern": "\\S",
        "required": false
      }
    },
    {
      "name": "description",
      "in": "body",
      "title": "Task description",
      "description": "Provides details about the task.",
      "constraints": {
        "type": "string",
        "required": false
      }
    },
    {
      "name": "completed",
      "in": "body",
      "title": "Completion status",
      "description": "Indicates whether the task is completed.",
      "constraints": {
        "type": "boolean",
        "required": false
      }
    },
    {
      "name": "dateDue",
      "in": "body",
      "title": "Due date",
      "description": "Scheduled completion date; null removes the due date.",
      "constraints": {
        "type": [
          "string",
          "null"
        ],
        "format": "date",
        "required": false
      }
    }
  ],
  "mediaType": "application/json",
  "bodyConstraints": {
    "type": "object",
    "minProperties": 1,
    "additionalProperties": false
  }
}
```

### deleteTask

```json
{
  "rel": "deleteTask",
  "href": "/tasks/101",
  "title": "Delete task",
  "description": "Use this unsafe affordance to remove this task.",
  "method": "DELETE",
  "inputs": []
}
```

### markCompleted

```json
{
  "rel": "markCompleted",
  "href": "/tasks/101/markCompleted",
  "title": "Mark completed",
  "description": "Use this unsafe affordance to set this task's completion status to true.",
  "method": "POST",
  "inputs": []
}
```

### markIncomplete

```json
{
  "rel": "markIncomplete",
  "href": "/tasks/101/markIncomplete",
  "title": "Mark incomplete",
  "description": "Use this unsafe affordance to set this task's completion status to false.",
  "method": "POST",
  "inputs": []
}
```

### updateDateDue

```json
{
  "rel": "updateDateDue",
  "href": "/tasks/101/updateDateDue",
  "title": "Update due date",
  "description": "Use this unsafe affordance to change or remove this task's scheduled completion date.",
  "method": "POST",
  "inputs": [
    {
      "name": "dateDue",
      "in": "body",
      "title": "Due date",
      "description": "Scheduled completion date; null removes the due date.",
      "constraints": {
        "type": [
          "string",
          "null"
        ],
        "format": "date",
        "required": true
      }
    }
  ],
  "mediaType": "application/json",
  "bodyConstraints": {
    "type": "object",
    "minProperties": 1,
    "additionalProperties": false
  }
}
```

## 8. Implementation boundaries

Keep `apis/tasks/store.js` independent of HTTP and representation selection. Keep routing and validation in `apis/tasks/server.js`. Introduce a separate renderer using the versioned registry. Update the registry and normative examples before implementing the renderer. S3A3 is the complete reference; later treatments are projections of that definition. Keep treatment selection outside model context. Preserve S0A0 behavior and all existing tests. No new business routes, bulk actions, target element or state-dependent availability.

## 9. Acceptance tests

Add `test/tasks-s3a3.test.js` using Node's built-in test runner and real HTTP requests. Use an independent expected representation oracle rather than the production renderer or its output as the sole source of expected values.

1. Verify root, collection and item metadata and exact affordance sets, concrete href values, methods, titles, descriptions, input locations, types, required flags, defaults and body constraints.
2. Verify all nine advertised relation types execute successfully; discover is exercised by the initial GET. Check parameterless requests omit bodies. Verify every advertised target is reachable and every advertised operation is supported.
3. Execute G01–G12 separately from a fresh fixture and entry URI. A deterministic test consumer may know relation names and business goal logic; construct HTTP requests from advertised href, method, input names, locations and media type. Do not hard-code endpoint paths or parse href to identify records. Follow candidate read links and compare returned data as necessary.
4. Compare returned business results and complete state snapshots against the independent goal registry; check allocator changes and unrelated records. For G12, verify only 101 and 104 change. Read-only goals must not mutate state.
5. Verify filtered and empty collections, creation with defaults, new item affordances, partial updates, null due dates, repeated completion, deletion and subsequent 404. Exercise invalid calendar dates, whitespace-only titles, unknown fields, empty updates, repeated/unknown query keys, invalid completion query values, unsupported methods and media types, oversized bodies and nonempty bodies on parameterless mutations. Confirm failures preserve state.
6. Run `npm test`; require all existing 17 tests plus every new S3A3 test to pass. Record actual results. Do not claim coverage from a test count alone.

Acceptance gate: all twelve goals achieved, all advertised relations executable, complete metadata verified independently, no unintended state changes, and no regressions. Only then proceed to lower S/A projections and their cross-treatment equivalence tests. Model-driven experiments remain a separate milestone.

## 10. Open issues and source references

- Explicit record-to-affordance association is deferred by decision; no target field. Candidate traversal is a valid fallback, but its cost may affect model performance.
- The proposed bodyConstraints expansion and creation defaults must be incorporated into the machine-readable registry and normative examples. Query input lists are exhaustive; duplicate query keys are invalid. No new queryConstraints field is proposed here.
- The business baseline is implemented; the representation refinements and acceptance tests are not. This document does not modify runtime code or establish formal experimental validity.
- Source references within the repository: `research/goals/tasks-api.md`, `research/goals/goals.json` (v0.3), `research/goals/fixture.json`, `research/representations/README.md` (v0.2), `research/representations/registry.json`, `research/representations/examples.json`, `apis/tasks/store.js`, `apis/tasks/server.js`, `test/tasks.test.js`. Reviewed the uploaded repository archive with the confirmed directory moves and the separate v0.3 goal patch. Where this design refines the existing registry, the refinement is prospective.
