# Proposed semantic enrichment experimental protocol

2026-12-11 | Draft supplement to [research protocol](protocol.md). Not approved for confirmatory trials.

## Design

Within condition C, compare S0–S3 with identical API behavior, fixture, goal, inputs, entry URI, requested model release, provider, available template, prompt, action schema, limits and evaluator. Keep treatment metadata in the controller. The model receives only the generic conditioning and observed responses. Preserve the broader A/B/C/D design in the existing protocol; do not conflate hypermedia presence with enrichment.

Before collection, approve trial counts, seeds, treatment order, primary contrasts, exclusions and analysis. A balanced randomized block design is proposed: each block contains all four treatments with order generated from a recorded randomization seed. Start with a repeated development block to validate instrumentation; select formal sample size after pilot variability is understood. Do not pool development trials into formal results.

## Run procedure

1. Freeze versioned manifests, prompt, code, fixture and expected representation fingerprints; record hashes and model/provider provenance. Require explicit semanticLevel. Verify requested model identity and record available effective conditioning and uncertainty under the [model provenance policy](model-provenance.md).
2. Restore fresh fixture and verify state. Independently validate treatment representations using an isolated verification path that does not enter model history or change the fixture.
3. Use fresh runner context and HTTP state. Assess provider session/cache behavior where observable; record available runtime and reset evidence and disclose unverified provider isolation.
4. Execute the unchanged generic harness with complete history, verified context capacity, bounded same-origin HTTP and no automatic repair or retry. Record every action, response, metric and termination.
5. Independently evaluate outcome and final state. Compute process metrics offline; do not feed them to the agent.
6. Preserve raw JSONL, manifest and analysis version. Close server and destroy run-scoped state. Record integrity failures separately; never silently discard failed outcomes or rerun selectively.

## Measures

Primary: independently verified goal completion. Secondary: entry adherence, grounded request fraction, unsupported requests, repeated requests, malformed actions, inappropriate state changes, termination reason, steps, requests, cumulative input/output/cached tokens, inference and elapsed time. Report per-run values and treatment distributions. Separate integrity exclusions from genuine model failures.

Proposed groundedness rule: a request is grounded if it uses the supplied entry URI or a previously observed affordance with compatible method, URI and inputs. Resolve relative URIs consistently. Unsupported query additions are ungrounded even if the server accepts them. Define normalization and matching rules before implementation. Repeated requests: identical normalized method, URI, relevant headers and body within a run; report separately from whether repetition was necessary. Entry adherence: first executed request targets supplied entry URI; also retain first proposed action for rejected requests.

## Extensions

After integrity and repeatability are established, vary goals (lookup, discovery, create), model and URI opacity in separately controlled comparisons. Test advertised title search versus unchanged capability as a separate experiment. Evaluate safety wording using goals where safe and unsafe choices have consequences in disposable fixtures. Do not change the baseline prompt in response to individual failures; prompt variants are explicit treatments.

The S-only design above is a historical pilot proposal; the revised S/A factorial specification will supersede it for initial formal comparisons once approved.

## Reference goal evaluation policy (2026-12-17)

The initial S/A study measures information acquisition and business task
execution through unfamiliar APIs. Retrieval success requires expected records
in successful observations and unchanged final state. Mutation success requires
the expected complete final state. Completion claims, reporting fidelity and
termination are secondary evidence; prescribed reporting formats are outside
the initial scope. For selective retrieval, record exact response-set evidence
separately from acquisition through broader responses. This is an observable
indicator, not proof of comprehension or a requirement to use server filtering.
Preserve original evidence when reevaluating historical development runs;
record revised assessments separately.
