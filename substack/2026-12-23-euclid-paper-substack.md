# What Makes an API Ready for Autonomous Consumers?

*Practical design guidance from the EUCLID research project*

Over the last few weeks, I've been conducting a series of experiments to better understand how autonomous software consumers, particularly those powered by large language models, interact with unfamiliar APIs.

In my [first article](https://mamund.substack.com/p/can-ai-agents-figure-out-apis-on), I described some early experiments in which agents appeared to draw upon their existing knowledge of common API design conventions. In a subsequent article, *Designing APIs for Agents You've Never Met*, I explored the role of runtime affordances in helping agents accomplish more complex business goals.

I've now completed the formal study and published the results in a research paper, [Designing APIs for Autonomous Consumers](https://doi.org/10.5281/zenodo.25577014).

The study comprises 1,512 experimental runs involving three language models, twelve business goals, and a range of API representation designs. Throughout the experiments, the agents received no supplemental API-specific documentation or instructions.

While there are plenty of interesting details in the paper, I'd like to concentrate here on what the results might mean for those of us who design and build APIs.

## Familiar conventions are valuable

One of the things that became apparent early in the research was just how much mileage language models could get out of familiar API design conventions.

Given a task identifier of `104`, for example, an agent might construct the following request without ever being told that the resource exists at that address:

```http
GET /tasks/104
```

In many of my experiments, this worked quite well.

However, I wanted to find out how much of the agent's success depended on its ability to anticipate the design of the API. So I introduced a variation in which resource addresses were opaque and independently allocated for each experimental run.

The business functionality remained exactly the same. The agents could still accomplish their assigned goals using the same HTTP operations, provided they could discover the appropriate resource addresses.

Without advertised affordances, the results were rather dramatic. Across 108 matched experimental runs involving three different language models, not a single business goal was achieved.

This suggests that conventional API design practices have considerable value for autonomous consumers. Familiar resource names, meaningful property names, and predictable interaction patterns all provide useful information.

It also exposes a potential dependency. As your APIs introduce more specialized business operations or depart from familiar design patterns, you may need to make more operational information available to consumers at runtime.

## Make business capabilities discoverable

Perhaps the most encouraging result from the study was how little additional information was required to make a substantial difference.

When I introduced advertised relations and target URLs into the otherwise opaque API, goal achievement improved considerably.

![Business-goal achievement under conventional addressing, opaque addressing without affordances, and opaque addressing with advertised relations and target URLs.](figure-2-runtime-dependency.png)

*Business-goal achievement under three API representation conditions. Each model-condition combination comprises 36 experimental runs. Source: EUCLID research report, Figure 2.*

With advertised relations and target URLs, goal achievement rose from zero to between 86.1 and 91.7 percent across the three models.

The information added to the API responses was relatively modest. Here's an illustrative example:

```json
{
  "rel": "markCompleted",
  "href": "/x/7b92f"
}
```

The relation communicates the purpose of the operation. The URL tells the consumer where to direct its attention.

Experienced hypermedia API designers will recognize this approach. The architectural principles behind it have been around for decades.

What's interesting here is the extent to which contemporary language models can put these relatively simple mechanisms to work.

My recommendation is to pay particular attention to advertising business capabilities that consumers are unlikely to anticipate. Operations such as `approve`, `reject`, `share`, or `reconcile` may benefit considerably from explicit runtime affordances.

## Provide operational information

Of course, knowing that an operation exists and knowing how to execute it are somewhat different things.

In the next level of my experiments, I added explicit HTTP methods to the advertised affordances.

```json
{
  "rel": "markCompleted",
  "href": "/x/7b92f",
  "method": "POST"
}
```

I also experimented with supplying input definitions and request media types for operations that required additional data.

For one of the models, GLM-5.3, supplying relations, target URLs, and HTTP methods proved sufficient to meet the study's predefined achievement and reliability requirements, without additional semantic annotations.

However, the other models did not achieve the same results under equivalent conditions.

This suggests a useful starting point for API designers: make the purpose, location, and execution requirements of business operations discoverable, then evaluate whether consumers can put that information to effective use.

There is also value in considering the information supplied by HTTP itself. For example, an `Allow` response header can communicate which methods are supported by a resource. Some of the agents in my experiments acquired operational information through mechanisms like this.

The JSON response body is just one part of the interaction environment.

## Treat information as an engineering resource

One of the more interesting aspects of designing APIs for language model consumers is that supplying additional information has a measurable computational cost.

Traditional software clients can often process additional metadata at relatively modest expense. Language model consumers may repeatedly process that same information as part of an expanding inference context.

However, supplying too little information can also be expensive. Consumers may spend considerable time and computational effort attempting to discover how an API works.

Here's an example from the GLM-5.3 experiments involving opaque resource addresses:

| Advertised information | Goals achieved | Logical tokens |
|---|---:|---:|
| None | 0 of 36 | 329,294 |
| Relations and URLs | 33 of 36 | 187,156 |
| Adds HTTP methods | 35 of 36 | 189,109 |
| Adds input definitions | 36 of 36 | 202,976 |

Introducing a relatively small amount of operational information substantially improved goal achievement while reducing overall token consumption by approximately 43 percent.

These logical token counts do not necessarily correspond to provider billing.

Further additions produced smaller improvements in achievement, accompanied by increases in token consumption.

In another comparison, adding titles, descriptions, and formal semantic constraints to the richest operational representation increased token consumption by approximately 74 percent without improving goal achievement. Both representations achieved all 36 assigned goals.

It's worth pointing out that these experiments used familiar business vocabulary throughout. Additional semantic information may be considerably more valuable when dealing with specialized or unfamiliar business domains.

Still, I think there is an important design consideration here. We should begin treating the information we supply to autonomous consumers as an engineering resource with measurable costs and benefits.

And we should measure those costs across the entire business interaction, including unsuccessful attempts.

## Design for sufficiency

Much of the work on API description formats has focused on completeness and precision. These are important qualities, especially when producing machine-readable descriptions of complex systems.

The EUCLID results suggest another quality worth considering: *representation sufficiency*.

How much information does a consumer need to accomplish its assigned business goal within acceptable operational and reliability limits?

In my experiments, I established a working definition of sufficiency: at least 95 percent goal achievement with no observed unintended net changes to business state.

This threshold was specific to the study. Production acceptance criteria should reflect the risks associated with the business operations involved.

Several different combinations of semantic and operational information met that requirement for the reference model. They did so at varying computational costs.

This opens up some interesting possibilities for API designers.

For example, we might supply relatively compact representations during routine interactions while making more detailed descriptions, constraints, and documentation discoverable when needed.

The Web already offers mechanisms for advertising supplementary service descriptions and documentation. OpenAPI, ALPS, and other machine-readable description formats could play useful roles here.

Structured diagnostic responses, such as those described in RFC 9457 (Problem Details for HTTP APIs), may also help autonomous consumers acquire additional information when they encounter difficulties.

These are promising directions for further experimentation. I haven't yet established how effectively agents can use these supplementary mechanisms or how much they might reduce overall operational expenditure.

## Test with more than one consumer

One of the clearest findings from the formal experiments was that different language models made different use of the same information.

For example, when I added explicit HTTP methods to representations that already advertised relations and target URLs, goal achievement improved for two of the models and declined for the third.

That was a useful reminder of the importance of testing your assumptions.

The effectiveness of a particular representation depends, at least in part, on the capabilities of the consumer interpreting it.

This leads to one of the principal architectural observations in the paper:

> Representation sufficiency depends on the capabilities of the consumer and the information available throughout the interaction environment.

If you're designing APIs for a diverse population of autonomous consumers, testing with a single language model may give you an incomplete picture of how well your APIs support that population.

And as language models and agent architectures evolve, you may need to revisit some of your design decisions.

## Testing APIs for autonomous consumption

One of the outcomes of this research that I'm particularly interested in pursuing is the development of practical testing techniques for API designers.

Based on the experiments, I'd suggest the following as a starting point:

- Establish a collection of meaningful business goals that consumers should be able to accomplish using your API.
- Evaluate consumers without supplying API-specific instructions in advance.
- Experiment with varying the amount and kind of information supplied at runtime.
- Independently verify business outcomes, including any unintended changes to business state.
- Measure the operational expenditure associated with each attempted goal.
- Repeat the tests using different models and, eventually, different agent architectures.

This gives you a way to evaluate the contribution of your API design decisions to the effectiveness of autonomous consumers.

It may also provide a useful addition to the kinds of API testing we already conduct today.

## There's more work to do

The EUCLID study was deliberately limited in scope. I used a single business domain, three language models, and a relatively simple agent execution architecture.

The experimental API also excluded some of the more interesting complexities of real-world business systems, including conditional business rules and state-dependent operations.

I expect these characteristics to influence the amount and kind of information consumers need.

The results provide an empirical starting point for exploring these questions. I've included a number of possible extensions to the research in the paper, along with the experimental methodology and supporting materials for those interested in conducting their own experiments.

For my part, I'm particularly interested in translating what I've learned into practical API design and testing guidance.

I've spent much of my career advocating for the design of software systems that can accommodate unfamiliar consumers and unanticipated uses. The emergence of autonomous software consumers gives that architectural challenge renewed significance.

And now we have some additional ways to test how well we're doing.

## The EUCLID research paper

The complete paper, *Designing APIs for Autonomous Consumers: An empirical study of runtime affordances, semantic richness, and language model performance*, is freely available, along with the supplementary research materials and experimental software.

- [Research paper and supplementary materials (Zenodo)](https://doi.org/10.5281/zenodo.25577014)
- [EUCLID research website](https://mamund.github.io/euclid-research/)
- [Experimental software and research repository (GitHub)](https://github.com/mamund/euclid-research)

The paper is independently published under a Creative Commons Attribution 4.0 license, and the experimental software is available under the MIT license.

I welcome comments, questions, and reports from others experimenting with autonomous API consumption.
