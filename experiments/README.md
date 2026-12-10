# Experiment specifications

Declarative manifests will identify goals, entry points, separate JSON inputs, versioned external prompts, conditions, configurable model/provider/inference settings, fixture, limits and evaluator. Schema and exact goals remain pending. Initial candidate experiments: EXP-001 identify purpose; EXP-002 identify operations; EXP-003 retrieve collection; EXP-004 select matching resource; EXP-005 create and verify resource.

Status: planning only.

Start with inline JSON inputs. Resolve and hash inputs before execution; external input fixtures may follow. Keep development runs distinct from formal research. The harness must not transform task data into API-specific fields.
