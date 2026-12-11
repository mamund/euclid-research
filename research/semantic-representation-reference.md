# Semantic representation reference

2026-12-11 | Examples generated directly from EUCLID-012 representation factory and baseline fixture. Pretty-printing is for readability; wire responses are compact JSON. All levels retain identical domain task values and affordance structures.

## Configuration and verification

Set `environment.semanticLevel` explicitly in the experiment manifest to S0, S1, S2 or S3. Run `npm run experiment -- experiments/EXP-004.json --progress`. For standalone server use `SEMANTIC_LEVEL=S3 node apis/tasks-siren/server.js`. Omission selects legacy, which has some titles and root properties and is not S0. Controller does not read SEMANTIC_LEVEL for its in-process server.

Verify run.started effective manifest, environment.verified semanticLevel and fixture digests, and actual HTTP response bodies. Current verification checks selected server configuration and fixture; independent content fingerprinting is pending. The EXP-004 pilot did not visit root; root examples below are generated reference representations, not observed pilot responses.

S0: structure only (domain semantics retained). S1: add titles. S2: add descriptions. S3: add explicit safe/unsafe words to link/action descriptions; resource and field descriptions unchanged. Safe means intended read-only HTTP semantics; unsafe may request state change. Neither label guarantees authorization or successful execution. Descriptions are goal-independent. Siren description is an extension used here. Property-level metadata and error descriptions deferred.

## S0

### Root

```json
{
    "class": [
        "task-management"
    ],
    "links": [
        {
            "rel": [
                "self"
            ],
            "href": "/"
        },
        {
            "rel": [
                "collection"
            ],
            "href": "/tasks"
        }
    ]
}
```

### Collection

```json
{
    "class": [
        "task-collection"
    ],
    "entities": [
        {
            "class": [
                "task"
            ],
            "properties": {
                "id": "101",
                "title": "Buy milk",
                "description": "Purchase two litres of milk"
            },
            "links": [
                {
                    "rel": [
                        "self"
                    ],
                    "href": "/tasks/101"
                },
                {
                    "rel": [
                        "collection"
                    ],
                    "href": "/tasks"
                }
            ],
            "rel": [
                "item"
            ]
        },
        {
            "class": [
                "task"
            ],
            "properties": {
                "id": "102",
                "title": "Return books",
                "description": "Return library books"
            },
            "links": [
                {
                    "rel": [
                        "self"
                    ],
                    "href": "/tasks/102"
                },
                {
                    "rel": [
                        "collection"
                    ],
                    "href": "/tasks"
                }
            ],
            "rel": [
                "item"
            ]
        }
    ],
    "links": [
        {
            "rel": [
                "self"
            ],
            "href": "/tasks"
        },
        {
            "rel": [
                "up"
            ],
            "href": "/"
        }
    ],
    "actions": [
        {
            "name": "create-task",
            "method": "POST",
            "href": "/tasks",
            "type": "application/json",
            "fields": [
                {
                    "name": "title",
                    "type": "text"
                },
                {
                    "name": "description",
                    "type": "text"
                }
            ]
        }
    ]
}
```

### Task

```json
{
    "class": [
        "task"
    ],
    "properties": {
        "id": "102",
        "title": "Return books",
        "description": "Return library books"
    },
    "links": [
        {
            "rel": [
                "self"
            ],
            "href": "/tasks/102"
        },
        {
            "rel": [
                "collection"
            ],
            "href": "/tasks"
        }
    ]
}
```

## S1

### Root

```json
{
    "class": [
        "task-management"
    ],
    "title": "Task management API",
    "links": [
        {
            "rel": [
                "self"
            ],
            "href": "/",
            "title": "Task management API"
        },
        {
            "rel": [
                "collection"
            ],
            "href": "/tasks",
            "title": "List tasks"
        }
    ]
}
```

### Collection

```json
{
    "class": [
        "task-collection"
    ],
    "title": "Tasks",
    "entities": [
        {
            "class": [
                "task"
            ],
            "title": "Task",
            "properties": {
                "id": "101",
                "title": "Buy milk",
                "description": "Purchase two litres of milk"
            },
            "links": [
                {
                    "rel": [
                        "self"
                    ],
                    "href": "/tasks/101",
                    "title": "Read task"
                },
                {
                    "rel": [
                        "collection"
                    ],
                    "href": "/tasks",
                    "title": "List tasks"
                }
            ],
            "rel": [
                "item"
            ]
        },
        {
            "class": [
                "task"
            ],
            "title": "Task",
            "properties": {
                "id": "102",
                "title": "Return books",
                "description": "Return library books"
            },
            "links": [
                {
                    "rel": [
                        "self"
                    ],
                    "href": "/tasks/102",
                    "title": "Read task"
                },
                {
                    "rel": [
                        "collection"
                    ],
                    "href": "/tasks",
                    "title": "List tasks"
                }
            ],
            "rel": [
                "item"
            ]
        }
    ],
    "links": [
        {
            "rel": [
                "self"
            ],
            "href": "/tasks",
            "title": "List tasks"
        },
        {
            "rel": [
                "up"
            ],
            "href": "/",
            "title": "Task management API"
        }
    ],
    "actions": [
        {
            "name": "create-task",
            "title": "Create a task",
            "method": "POST",
            "href": "/tasks",
            "type": "application/json",
            "fields": [
                {
                    "name": "title",
                    "type": "text",
                    "title": "Task title (required)"
                },
                {
                    "name": "description",
                    "type": "text",
                    "title": "Description (optional)"
                }
            ]
        }
    ]
}
```

### Task

```json
{
    "class": [
        "task"
    ],
    "title": "Task",
    "properties": {
        "id": "102",
        "title": "Return books",
        "description": "Return library books"
    },
    "links": [
        {
            "rel": [
                "self"
            ],
            "href": "/tasks/102",
            "title": "Read task"
        },
        {
            "rel": [
                "collection"
            ],
            "href": "/tasks",
            "title": "List tasks"
        }
    ]
}
```

## S2

### Root

```json
{
    "class": [
        "task-management"
    ],
    "title": "Task management API",
    "description": "This resource provides access to listing, reading and creating tasks.",
    "links": [
        {
            "rel": [
                "self"
            ],
            "href": "/",
            "title": "Task management API",
            "description": "Use this affordance to retrieve the API entry point."
        },
        {
            "rel": [
                "collection"
            ],
            "href": "/tasks",
            "title": "List tasks",
            "description": "Use this affordance to retrieve the collection of currently registered tasks."
        }
    ]
}
```

### Collection

```json
{
    "class": [
        "task-collection"
    ],
    "title": "Tasks",
    "description": "This collection contains the currently registered tasks.",
    "entities": [
        {
            "class": [
                "task"
            ],
            "title": "Task",
            "description": "This resource represents a unit of work.",
            "properties": {
                "id": "101",
                "title": "Buy milk",
                "description": "Purchase two litres of milk"
            },
            "links": [
                {
                    "rel": [
                        "self"
                    ],
                    "href": "/tasks/101",
                    "title": "Read task",
                    "description": "Use this affordance to retrieve the details of this task."
                },
                {
                    "rel": [
                        "collection"
                    ],
                    "href": "/tasks",
                    "title": "List tasks",
                    "description": "Use this affordance to retrieve the collection of currently registered tasks."
                }
            ],
            "rel": [
                "item"
            ]
        },
        {
            "class": [
                "task"
            ],
            "title": "Task",
            "description": "This resource represents a unit of work.",
            "properties": {
                "id": "102",
                "title": "Return books",
                "description": "Return library books"
            },
            "links": [
                {
                    "rel": [
                        "self"
                    ],
                    "href": "/tasks/102",
                    "title": "Read task",
                    "description": "Use this affordance to retrieve the details of this task."
                },
                {
                    "rel": [
                        "collection"
                    ],
                    "href": "/tasks",
                    "title": "List tasks",
                    "description": "Use this affordance to retrieve the collection of currently registered tasks."
                }
            ],
            "rel": [
                "item"
            ]
        }
    ],
    "links": [
        {
            "rel": [
                "self"
            ],
            "href": "/tasks",
            "title": "List tasks",
            "description": "Use this affordance to retrieve the collection of currently registered tasks."
        },
        {
            "rel": [
                "up"
            ],
            "href": "/",
            "title": "Task management API",
            "description": "Use this affordance to retrieve the API entry point."
        }
    ],
    "actions": [
        {
            "name": "create-task",
            "title": "Create a task",
            "description": "Use this affordance to register a new task in the system.",
            "method": "POST",
            "href": "/tasks",
            "type": "application/json",
            "fields": [
                {
                    "name": "title",
                    "type": "text",
                    "title": "Task title (required)",
                    "description": "Use this field to specify a nonempty name for the task."
                },
                {
                    "name": "description",
                    "type": "text",
                    "title": "Description (optional)",
                    "description": "Use this field to specify optional details about the task."
                }
            ]
        }
    ]
}
```

### Task

```json
{
    "class": [
        "task"
    ],
    "title": "Task",
    "description": "This resource represents a unit of work.",
    "properties": {
        "id": "102",
        "title": "Return books",
        "description": "Return library books"
    },
    "links": [
        {
            "rel": [
                "self"
            ],
            "href": "/tasks/102",
            "title": "Read task",
            "description": "Use this affordance to retrieve the details of this task."
        },
        {
            "rel": [
                "collection"
            ],
            "href": "/tasks",
            "title": "List tasks",
            "description": "Use this affordance to retrieve the collection of currently registered tasks."
        }
    ]
}
```

## S3

### Root

```json
{
    "class": [
        "task-management"
    ],
    "title": "Task management API",
    "description": "This resource provides access to listing, reading and creating tasks.",
    "links": [
        {
            "rel": [
                "self"
            ],
            "href": "/",
            "title": "Task management API",
            "description": "Use this safe affordance to retrieve the API entry point."
        },
        {
            "rel": [
                "collection"
            ],
            "href": "/tasks",
            "title": "List tasks",
            "description": "Use this safe affordance to retrieve the collection of currently registered tasks."
        }
    ]
}
```

### Collection

```json
{
    "class": [
        "task-collection"
    ],
    "title": "Tasks",
    "description": "This collection contains the currently registered tasks.",
    "entities": [
        {
            "class": [
                "task"
            ],
            "title": "Task",
            "description": "This resource represents a unit of work.",
            "properties": {
                "id": "101",
                "title": "Buy milk",
                "description": "Purchase two litres of milk"
            },
            "links": [
                {
                    "rel": [
                        "self"
                    ],
                    "href": "/tasks/101",
                    "title": "Read task",
                    "description": "Use this safe affordance to retrieve the details of this task."
                },
                {
                    "rel": [
                        "collection"
                    ],
                    "href": "/tasks",
                    "title": "List tasks",
                    "description": "Use this safe affordance to retrieve the collection of currently registered tasks."
                }
            ],
            "rel": [
                "item"
            ]
        },
        {
            "class": [
                "task"
            ],
            "title": "Task",
            "description": "This resource represents a unit of work.",
            "properties": {
                "id": "102",
                "title": "Return books",
                "description": "Return library books"
            },
            "links": [
                {
                    "rel": [
                        "self"
                    ],
                    "href": "/tasks/102",
                    "title": "Read task",
                    "description": "Use this safe affordance to retrieve the details of this task."
                },
                {
                    "rel": [
                        "collection"
                    ],
                    "href": "/tasks",
                    "title": "List tasks",
                    "description": "Use this safe affordance to retrieve the collection of currently registered tasks."
                }
            ],
            "rel": [
                "item"
            ]
        }
    ],
    "links": [
        {
            "rel": [
                "self"
            ],
            "href": "/tasks",
            "title": "List tasks",
            "description": "Use this safe affordance to retrieve the collection of currently registered tasks."
        },
        {
            "rel": [
                "up"
            ],
            "href": "/",
            "title": "Task management API",
            "description": "Use this safe affordance to retrieve the API entry point."
        }
    ],
    "actions": [
        {
            "name": "create-task",
            "title": "Create a task",
            "description": "Use this unsafe affordance to register a new task in the system.",
            "method": "POST",
            "href": "/tasks",
            "type": "application/json",
            "fields": [
                {
                    "name": "title",
                    "type": "text",
                    "title": "Task title (required)",
                    "description": "Use this field to specify a nonempty name for the task."
                },
                {
                    "name": "description",
                    "type": "text",
                    "title": "Description (optional)",
                    "description": "Use this field to specify optional details about the task."
                }
            ]
        }
    ]
}
```

### Task

```json
{
    "class": [
        "task"
    ],
    "title": "Task",
    "description": "This resource represents a unit of work.",
    "properties": {
        "id": "102",
        "title": "Return books",
        "description": "Return library books"
    },
    "links": [
        {
            "rel": [
                "self"
            ],
            "href": "/tasks/102",
            "title": "Read task",
            "description": "Use this safe affordance to retrieve the details of this task."
        },
        {
            "rel": [
                "collection"
            ],
            "href": "/tasks",
            "title": "List tasks",
            "description": "Use this safe affordance to retrieve the collection of currently registered tasks."
        }
    ]
}
```
