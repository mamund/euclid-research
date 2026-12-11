# Semantic enrichment pilot

2026-12-11 | EUCLID-013 | Development evidence only

## Question and setup

Does adding explicit semantic metadata to an otherwise unchanged Siren API improve goal-directed consumption? See [treatment definitions](semantic-enrichment.md). This exploratory sweep used EXP-004: “Find the task matching the supplied title and report only its ID as the result.” Input title: Return books. Expected ID: 102. Entry URI: http://127.0.0.1:8080/. Condition C (hypermedia, no prior API documentation). The fixture contains Buy milk (101) and Return books (102).

The reported configuration was Qwen2.5:3B, Ollama native template, temperature 0, seed 42, num_ctx 8192, num_predict 256, conservative context policy, 10 steps, 10 requests, 300000 ms timeout, baseline prompt and output instruction. CPU inference. Qwen is a development model, not the qualifying formal baseline. Full provenance and effective manifests remain in the original logs; the supplied extracts do not independently establish every configuration field for every run.

## Results

| Level | Successes | Steps | Requests | Input tokens | Output tokens | Total tokens | Mean elapsed seconds |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| S0 | 1/1 | 3 | 2 | 1593 | 102 | 1695 | 65.0 |
| S1 | 1/1 | 4 | 3 | 2837 | 144 | 2981 | 76.9 |
| S2 | 1/1 | 3 | 2 | 2114 | 102 | 2216 | 66.7 |
| S3 | 2/2 | 4 | 3 | 3494 | 144 | 3638 | 114.05 |

Per-run data and evidence identifiers: [CSV](../analysis/EXP-004-pilot.csv). Values are per run (S3 token counts identical); elapsed times are rounded CLI observations, inference times derived from provider metrics. Token totals sum reported input and output counts, including cached input, and are not unique tokens or billing estimates. Five extracted logs were inspected for treatment, responses, model outputs, metrics and evaluation. Original JSONL remains local and unchanged.

Chronological order: S3, S3, S0, S1, S2. The second S3 was initially intended as S0 but the wrong manifest had been edited; the recorded effective treatment and representations were S3. Retain it as a development replication, not an S0 trial.

## Observed behavior

All five runs first requested GET /tasks?title=Return+books, without visiting the entry URI or seeing any affordance. The API returned both tasks; the query had no observed filtering effect. Each then requested GET /tasks/102. S1 and both S3 runs repeated that request; S0 and S2 stopped immediately. All reported 102 and passed the independent evaluator with unchanged state. All requests returned 200. The collection already contained the answer and the item link, so even the first item retrieval was unnecessary for the stated goal. Repeated retrieval could reflect verification or another mechanism; intent is not established.

At inference three, S2 had 1089 input tokens and S3 1098. The nine-token difference accompanies a different action, but does not establish a causal effect of safety wording. S0 had 801 tokens at the same point. S2 used 30.7% more total tokens than S0 on the same path; S3 used 114.6% more with an additional inference. Initial cache hits were 186/200 for S1 and S2 and zero for S0 and both S3 runs. Timing is confounded by cache and runtime conditions.

## Interpretation and next questions

- Structural semantics (classes, relations, field names, URI patterns and domain values) already support this simple lookup. S0 is not a semantic-free control.
- Legibility may be goal-relative. The earlier EXP-001 purpose goal was vague; documentation-seeking can be a reasonable strategy. The S3 EXP-001 run c5e3e3a2-ec0b-4916-bd16-a247b8d88dfd reached the entry and collection, repeated the collection and hit the local context guard without reporting a result. Its evaluator status was review-required, not success.
- Representation overhead is measurable at matched inference points. Behavioral overhead (extra actions) may compound it. The observed action counts are nonmonotonic across levels; no population relationship is established.
- Consumer-driven interface design: repeated unadvertised title queries suggest a candidate search capability. Test advertised search as a separate capability treatment after the semantic sweep is replicated. Repetition with the same model and prompt is weak evidence of general consumer demand.
- Outcome and process require separate measures. This milestone demonstrates independently evaluated goal achievement through model-directed HTTP execution, but not successful entry-point-led discovery. All five runs bypassed the entry point.

## Status

One model, one simple goal, uneven replication, uncontrolled order and cache, no qualifying formal model. No causal or generalizable treatment claim. Preserve the pilot separately from future confirmatory evidence. See [limitations](methodological-limitations.md) and [proposed protocol](experimental-protocol.md).
