# URI predictability control v0.1

U0 preserves conventional paths. U1 replaces each non-entry canonical path with `/r/` followed by 128 bits derived from HMAC-SHA256 using a fresh random 256-bit key per server instance. The key and mapping are controller evidence, never model input. A recorded key reproduces addresses, including future allocations. The entry remains `/`. Shared paths remain shared across methods; query names, methods, domain data, semantic annotations, inputs and business operations remain unchanged. Conventional aliases are rejected in U1. Created resources receive addresses and an opaque Location header; deleted addresses are not reassigned. The registry is the source of operation bindings; the router and renderer share the same mapping. Future method or parameter transformations are outside this version.

The controller records initial and final mappings. Standalone replay uses EUCLID_URI_SEED with the recorded key; do not expose it to the agent. The key is experimental metadata, not an authentication credential. Keep evidence outside the served API.

Run `npm run experiment -- experiments/reference/G01.json --treatment S3A3 --uri-mode U1 --progress --collect review/u1/s3a3`. Default U0 preserves existing manifests. Standalone: `EUCLID_TREATMENT=S3A3 EUCLID_URI_MODE=U1 node apis/tasks/server.js`.

Initial hypotheses: A0 cannot discover unpredictable addresses from the entry response; A3 can acquire them from advertised affordances. Success under U1 supports runtime address acquisition, not proof of internal reasoning or adherence to every advertised operation. Location headers also convey runtime addresses. Run four corners first; retain failures and avoid modifying the apparatus in response to ordinary agent failures. Formal comparisons require repetitions and randomized order.

Tests cover all sixteen treatments against normative examples with translated addresses, conventional alias rejection, business operations, mapping replay, and a scripted controller retrieval. These are deterministic tests, not hosted inference results. Full twelve-goal affordance-only reference consumer validation remains pending.
