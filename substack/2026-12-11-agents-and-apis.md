# Can AI agents figure out APIs on their own?

*An early progress report from the EUCLID research project*

I've recently started a small research project called EUCLID (Evaluating and Understanding Consumer Legibility in Interface Design). The aim is to explore how well general-purpose language models can understand and consume unfamiliar APIs without prior documentation, specialized tools, or custom programming.

Ultimately, I'd like to identify API design practices that make it easier for autonomous consumers to accomplish useful work reliably and efficiently.

## Starting small

I've built a simple task management API that uses the Siren hypermedia format, along with a generic execution harness that allows a language model to interact with the API over HTTP.

The model receives a goal, an initial URI, and any data needed to accomplish the goal. It decides which HTTP requests to make, examines the responses, and determines when its work is complete. An independent evaluator checks the results.

The harness records the entire interaction, including model inputs and outputs, HTTP exchanges, token consumption, and changes to API state.

## Some early results

One of my initial experiments involves varying the amount of semantic information supplied in API responses. I've implemented four levels of enrichment:

- **S0:** Basic hypermedia structures with meaningful names and link relations.
- **S1:** Additional human-readable titles.
- **S2:** Titles and descriptive explanations of available affordances.
- **S3:** Explicit identification of safe and unsafe affordances.

In a recent set of five development runs using a small, locally hosted language model (Qwen2.5:3B), the agent successfully located a task matching a supplied title and reported its identifier.

Here are some of the results:

| Semantic level | HTTP requests | Total tokens |
|---|---:|---:|
| S0 | 2 | 1,695 |
| S1 | 3 | 2,981 |
| S2 | 2 | 2,216 |
| S3 | 3 | 3,638 |

All four levels supported successful completion. However, the amount of descriptive information appeared to influence the agent's behavior as well as its computational costs.

These are preliminary results from a very small sample. Still, they raise an interesting question: how much semantic information does an autonomous API consumer actually need?

## An unexpected observation

Perhaps the most interesting result had little to do with semantic enrichment.

In every successful run, the model attempted to use a title-based search feature that the API had never advertised and did not actually support.

The model constructed the same request each time:

`GET /tasks?title=Return+books`

The API returned the complete collection, and the model was able to locate the desired task.

I wonder whether this kind of behavior could become a useful source of API design feedback. By observing the requests autonomous consumers attempt to make, we may discover opportunities to improve our interfaces.

I'm provisionally calling this *consumer-driven interface design*.

## What's next?

There is still considerable work to do. I need to improve experimental isolation, establish consistent inference conditions, conduct repeated trials, and expand the range of models, APIs, and goals.

I also want to distinguish successful goal achievement from successful hypermedia discovery. In these particular runs, the model bypassed the supplied entry URI and relied initially on its apparent expectations about API design.

Eventually, I hope to produce a short research paper and practical training material for API designers.

For now, I'm encouraged by the early results and by the new questions they have raised.

As autonomous software consumers become more common, understanding what makes an interface legible to those consumers may become an increasingly important part of API design.
