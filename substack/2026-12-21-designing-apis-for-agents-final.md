# Designing APIs for Agents You've Never Met

*Early results from the EUCLID project*

I recently asked an AI agent to complete a set of tasks using an API it had not been given instructions for using. The agent was given a starting URL and a business goal: mark all incomplete tasks due before a specified date as completed. It contacted the API, discovered how to filter the available tasks, identified the two that met the supplied criteria, and proceeded to mark each of them as completed.

Then it did something interesting.

It repeated its original query. When the API returned an empty collection, the agent reported that it had completed its assignment. That was unexpected. The agent had checked its own work before reporting success.

The entire exchange took about thirteen seconds.

This was one of twelve runs in an early development series conducted as part of [EUCLID](https://github.com/mamund/euclid-research), my ongoing research into autonomous API consumption. All twelve business goals were successfully achieved in this initial development series. I'm particularly interested in what we can learn from the design of the API itself. How much information does a service need to supply at runtime to enable an unfamiliar consumer to use it effectively?

## From finding things to doing things

In my [previous article](https://mamund.substack.com/p/can-ai-agents-figure-out-apis-on), I described some early experiments in which an AI agent was asked to locate a particular task using an unfamiliar API.

One of the more interesting observations was that the agent attempted to use a search capability the API did not actually support. It appeared to be drawing upon its existing knowledge (from training data) of common API design conventions.

I suggested that observing this kind of behavior might become a useful source of feedback for API designers. A new kind of _agent-driven API design_ pattern.

Since then, I've expanded the capabilities of the sample API and established a more demanding set of business goals. Some involve retrieving information. Others require modifying records or performing operations on a collection of resources.

The intention is to explore how effectively an autonomous consumer can put the available capabilities of a previously unknown API to work in pursuit of a business goal.

## What the agent knows

The experimental environment is deliberately modest.

For this initial development series, I used the glm-5.3 model through Ollama Cloud.

At the beginning of each experiment, the agent receives a business goal, any necessary input values, and the starting URL of the API. It also receives a generic instruction describing how to express its next action so that the execution harness can carry it out.

The conditioning prompt looks like this:

```
You will receive:

- goal: the desired outcome.
- entryUri: the initial URI.
- inputs: data supplied for accomplishing the goal.

Return one JSON action at a time, using either of these forms:

{"action":"request","method":"GET","uri":"...","headers":{},"body":null}

{"action":"stop","outcome":"success|failure|uncertain","result":"..."}

Begin at the initial URI. Examine each response before selecting your next action. Stop when the goal is achieved or you cannot proceed.

Return only the JSON action
```

The agent receives no API documentation, list of endpoints, or prescribed sequence of business operations.

Of course, the underlying language model already possesses some knowledge of HTTP and common software conventions. That knowledge is part of what makes these experiments possible.

As the agent interacts with the API, it accumulates information about the service and decides what to do next. In my experiments, an independent evaluator determines whether the assigned business goal was actually achieved.

This allows me to observe the decisions the agent makes along the way without relying on its own assessment of success.

## Making capabilities visible

The API used in the initial development series supplies a relatively rich set of information in its responses.

For example, when the agent retrieves a task, the response includes information about the operations available for that task. One of those operations is the ability to adjust the due date of a task.

In these experiments, I'm independently varying two characteristics of the API response: semantic richness and affordance support. Each is represented by four progressively richer levels, giving us sixteen possible combinations to explore.

Here's an abbreviated example of the richest representation, designated S3A3. Alongside the familiar business data, the response supplies semantic metadata describing the meaning and constraints of individual properties. It also advertises available operations, including the information needed to execute them. I've replaced the URLs with placeholders.

```
{
  "type": "application/json",
  "data": {
    "id": "105",
    "title": "File receipts",
    "description": "File office receipts",
    "completed": true,
    "dateDue": null
  },
  "metadata": {
    "title": "Task",
    "description": "Represents a unit of work.",
    "properties": {
      "dateDue": {
        "title": "Due date",
        "description": "Indicates when the task is due, if scheduled.",
        "constraints": {
          "type": ["string", "null"],
          "format": "date"
        }
      }
    }
  },
  "affordances": [
    {
      "rel": "markCompleted",
      "href": "...",
      "title": "Mark completed",
      "description": "Use this unsafe affordance to set this task's completion status to true.",
      "method": "POST",
      "inputs": []
    },
    {
      "rel": "updateDateDue",
      "href": "...",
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
            "type": ["string", "null"],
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
  ]
}
```

The representation supplies the meaning of the operation, the target URL, the HTTP method, and any necessary input definitions. These are examples of _affordances_: indications of actions available to a consumer. The API also supplies semantic information, including descriptive titles, explanations, and formal constraints on data.

Here, "unsafe" follows HTTP terminology and indicates an operation intended to change server state.

Much of this will be familiar to people who have worked with hypermedia APIs. The Web has long supported the idea that a consumer can discover available actions while interacting with a service.

## Some unexpected observations

Even these early experiments are already raising some interesting questions about the relationship between API design and autonomous consumption by LLMs.

There appears to be a point at which supplying additional information about available operations begins to pay off. However, where that threshold lies may surprise some experienced API designers. Providing the richest possible representation may not offer much additional benefit under certain conditions. If that observation holds, there may be circumstances in which supplying additional semantic and affordance information adds cost without a corresponding improvement in performance.

I've also observed that the value of runtime affordances appears to be closely related to the extent to which an API follows familiar design conventions. When an API follows established CRUD conventions, an agent can be surprisingly successful even in the absence of advertised affordances. When familiar conventions are absent, explicit information about available operations can make a substantial difference in an agent's ability to achieve its assigned goal.

This may have important implications for designing APIs that support operations that don't easily fall into the CRUD pattern (`report`, `share`, `review`, `reject`, etc.).

These preliminary observations suggest that the effectiveness of a particular API design practice may depend on other characteristics of the interface. So, the results are mixed and the answer is complicated!

These are observations from development runs. The next phase of the research will examine how consistently these results hold across repeated experiments.

## Designing for unfamiliar consumers

For some time, I've expressed my approach to software development this way:

> The art of software development is creating systems for people you will never meet to help them solve problems you have not thought of.

Increasingly, some of those consumers will be autonomous software agents acting on behalf of people. Ultimately, I hope the EUCLID research will help us develop practical design guidance for building APIs that are more legible to autonomous consumers.

For now, the development experiments suggest that established API conventions and runtime affordances can play complementary roles in helping unfamiliar consumers accomplish useful work. I would like to understand the conditions under which each contributes to that outcome.


