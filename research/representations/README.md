# EUCLID Representation Specification v0.3

2026-12-17 | All sixteen treatments implemented; normative registry and examples unchanged.

## Scope

Compare runtime representation support for fixed business goals. The legacy Siren pilot and EXP-001–005 retain their original definitions and evidence. This experimental JSON dialect is inspired by Siren but is not a claim of Siren conformance. No API-specific documentation is supplied to the agent. The registry and treatment identifiers are controller-side artifacts.

## Cumulative dimensions

| Level | Required additions |
|---|---|
| S0 | Conventional domain vocabulary and values; no supplemental metadata |
| S1 | Titles for resources, domain properties and visible affordances/inputs |
| S2 | Descriptions for those same elements; affordance descriptions begin `Use this safe affordance to` or `Use this unsafe affordance to` |
| S3 | Formal constraints on represented domain properties and visible inputs |
| A0 | No advertised affordances |
| A1 | Relation (`rel`) and concrete target (`href`) |
| A2 | Explicit HTTP `method` |
| A3 | `inputs` array, input names and locations, request `mediaType` where a body is accepted |

Safety refers to intended HTTP semantics, not authorization or guaranteed success. Relation identifiers belong to A, not S. S0 may therefore contain relations at A1 and above. Input names and locations belong to A3; types, required flags, formats and validation bounds belong to S3. Titles and descriptions must not disclose omitted methods, URIs, input definitions or formal constraints. A3/S0–S2 deliberately omit formal input constraints. Empty input arrays are valid. Do not invent inputs for parameterless operations.

## Wire structure

All responses use HTTP Content-Type application/json. The body `type` discriminator is `application/json` for every treatment, avoiding a treatment-dependent format label. This is a proposed envelope convention; it is not a registered media type. `data` holds unchanged domain values. `metadata` is absent at S0 and contains resource annotations and, where applicable, `properties` keyed by domain property name. `affordances` is absent at A0; otherwise it contains the available operation descriptors. Each descriptor has a single string relation and concrete relative or absolute URI. A3 input locations are `body` or `query` in this initial dialect; query inputs use ordinary URL query encoding and JSON body inputs use named object members. No URI templates are exposed in these examples. Required flags in input constraints refer to presence in the request, not response properties.

## Normative reference artifacts

`registry.json` defines the fixed vocabulary, metadata and operations for the enriched Tasks API. `examples.json` contains all sixteen conditions, each with root, collection and item representations for the five-task reference fixture. Examples cover root, unfiltered collection and item 101. Filtered collections use the same rules with only returned records and their read affordances. Successful create and update responses use item rules; delete has no body. The registry is not a runtime representation. Its URI template is resolved before exposure. The examples use an envelope even at S0A0 to keep data placement constant; this is plain JSON without advertised affordances. A separate unwrapped JSON control may be considered later.

## Validation requirements

1. Require explicit treatment selection encoding both levels (the existing `SxAy` manifest field); reject unknown or missing values. Keep legacy manifests on the legacy server.
2. Verify all sixteen combinations against independent expected representations, including exact allowed keys, value types, nesting, metadata text and absence of higher-level fields. Compare parsed JSON structurally; separately hash actual wire bytes for evidence.
3. Project each response onto data and verify equality across all treatments for identical requests and state. Compare available business routes, validation, status codes and resulting state independently of representation rendering. Do not disable unadvertised operations.
4. Verify cumulative additions by projecting higher levels down to lower levels. Check every advertised target resolves to the intended route and every advertised method and input matches the business contract.
5. Verify S2 safety descriptions against the operation method; verify S3 constraints against actual validation. Do not expose goal-specific hints, hidden treatment labels, registry contents or omitted metadata through alternate headers, errors or documentation. Keep errors consistent across treatments for the initial study.
6. Record spec version, registry and example hashes, selected levels, actual response evidence and verification results outside model context. Reject formal validity on treatment mismatch. Verification must not use the production renderer as its sole oracle.
7. Keep fixture, goal, evaluator, harness, prompt, model and requested inference settings fixed within comparisons. Interleave treatments and retain all outcomes. Report token costs including representation overhead. Structural dependencies between S and A are expected; analyze interaction rather than assuming equal incremental effects.

## Boundaries and outstanding decisions

No state-dependent affordance availability or lifecycle rules in the initial suite. Conventional names remain fixed; opaque vocabulary and OpenAPI-assisted controls are separate future comparisons. The envelope, property annotation layout, relation spelling, input locations and placement of request media type are proposed design choices for review. A constant discriminator is proposed to remove this confound. Implementation of the matrix does not establish formal experimental validity. Independent verification and review of the enriched registry are required before formal evidence collection.

## Enriched contract details

See ../goals/tasks-api.md. At S3A3, all JSON body operations advertise `bodyConstraints` with object type, minimum one property and no additional properties. Creation advertises defaults for optional fields. Registry v0.3 incorporates the operation-specific annotations and constraints in the Tasks API design. Query completion values are strings `true` or `false`; dueBefore is a non-null calendar date. The title filter accepts any string; the body title requires a non-whitespace character. Nullable dates use a type array and date format for string values. Unknown fields and repeated query parameters are rejected by the business contract; advertised input lists are exhaustive. The discover operation is registered but not advertised, consistent with the supplied entry URI and placement rules.
