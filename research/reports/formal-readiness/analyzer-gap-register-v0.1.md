# Analyzer gap register

Version: 0.1 | Date: 2026-12-18 | Status: Proposed for review

Priorities indicate risk to formal research conclusions, not estimated effort. IDs refer to the conformance matrix. All items open; FR-02 makes no implementation changes.

| Gap | Increment | Priority | Scope | Matrix IDs | Acceptance criterion |
|---|---|---|---|---|---|
| G01 | FR-03 | High | Independent labels | 07–11,30 | Freeze expected labels before analyzer comparison; cover every code, exposure ambiguity, candidate conflicts, mapping and malformed traces. Record agreement and discrepancies. |
| G02 | FR-04 | High | Integrity and lifecycle | 02–05 | Explicit manifest, stable run identity ledger, lifecycle/order/counter checks, transport failures distinct; duplicate and incomplete fixtures pass. |
| G03 | FR-04 | High | Disclosure and interface | 07–11 | Correct latest available response, unsupported shapes and first disclosure; reconcile historical rule; validate fixed query and opaque mappings against labels. |
| G04 | FR-05 | High | Net state effects and outcome | 12–13 | Use recorded before/after and pinned goal expected changes; preserve evaluator result; distinguish missing intended changes from unintended changes. Approve unit of counting before coding; missing snapshots unknown. |
| G05 | FR-05 | Medium | Recovery and request/model measures | 14–16 | Join request/response and model events; count status classes, safe/unsafe, repeated signatures and subsequent success without inferring intent; preserve claims and finish reasons. |
| G06 | FR-05 | Medium | Representation measurements | 17 | Count documented annotation locations and constraints, response type, UTF-8 bytes; derived component sizes clearly distinguished; fixtures cover domain name collisions. |
| G07 | FR-06 | High | Cohort and registry identity | 06,18,21,25 | Use pinned registry/digests and explicit apparatus generation; exclude unknown/incompatible cohorts from formal comparisons; support repetition identifiers without arbitrary pairing. |
| G08 | FR-06 | High | Denominators and Pareto | 19–26 | Explicit missing/invalid/attempt/evaluable counts, rates, request costs and coverage; replace mismatch proxy with approved net-change metric; unknown values cannot dominate. |
| G09 | FR-07 | Medium | Reproducible public reporting | 01,27–29 | Version rules and schema, canonical sorting, manifest and RQ/SI mapping; byte-identical permutation test; public export review. |
| G10 | FR-08 | High | Formal acceptance and reconciliation | 31 | Run independent labels, full offline suite and 96/240 trace replay; document every changed metric and unresolved issue; no tuning to prior totals. |

## Dependencies and decisions

FR-03 precedes classification remediation. FR-04 provides trustworthy joins for FR-05. FR-05 supplies the state objective for FR-06. FR-07 freezes reporting contracts before FR-08. Approve the unit of unexpected net change, formal cohort identity and repetition pairing rules before implementation. Missing historical apparatus metadata must remain unknown or explicitly historical. Do not modify the harness or evaluator without separate approval. If formal runs need additional recorded fields, raise that as a protocol decision.
