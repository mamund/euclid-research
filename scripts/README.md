# EUCLID scripts

## S3A3 reference consumer

`tasks-s3a3-demo.sh` is a deterministic reference consumer for the EUCLID Tasks API. It uses `curl` to execute all twelve reference goals (G01–G12) against the S3A3 representation and `jq` to select advertised affordances and validate JSON results.

The script starts a fresh local API server on a dynamically assigned port for each goal and stops it afterward. It reads the reference goals and fixture from `research/goals/`, checks HTTP status codes, validates goal outcomes and compares the complete HTTP-visible task state with the expected state.

This utility demonstrates operational sufficiency for a consumer with prior knowledge of the goal and affordance vocabulary. It does not measure autonomous model discovery or inspect internal server state such as the identifier allocator.

## Requirements

Bash, Node.js, `curl`, `jq`, and the EUCLID repository with S3A3 support. Run all commands below from the repository root. No separate API server, model provider or API key is required.

## Usage and output

### Standard validation

```bash
bash scripts/tasks-s3a3-demo.sh
```

Displays goal identifiers, HTTP request methods and paths, validation results and a final pass/fail summary.

### Detailed HTTP transcript

```bash
bash scripts/tasks-s3a3-demo.sh --verbose
```

Adds shell-escaped `curl` commands, request arguments and bodies, actual and expected HTTP status codes, formatted JSON responses, and detailed validation values. The short option `-v` is equivalent.

Create the ignored local evidence directory before saving transcripts:

```bash
mkdir -p evidence/local
```

### Save standard output to a file

```bash
bash scripts/tasks-s3a3-demo.sh > evidence/local/s3a3-summary.log 2>&1
```

### Save a detailed transcript to a file

```bash
bash scripts/tasks-s3a3-demo.sh --verbose > evidence/local/s3a3-validation.log 2>&1
```

Both commands capture standard output and standard error, including HTTP request diagnostics. Existing log files with the same name are overwritten.

### Display and save a detailed transcript

```bash
set -o pipefail
bash scripts/tasks-s3a3-demo.sh --verbose 2>&1 | tee evidence/local/s3a3-validation.log
```

`pipefail` preserves a failing script status when output is piped through `tee`.

### Bash execution trace (debugging)

```bash
bash -x scripts/tasks-s3a3-demo.sh > evidence/local/s3a3-debug.log 2>&1
```

Includes internal shell commands, variable expansions and validation operations. Use this for debugging rather than routine evidence collection.

### Help

```bash
bash scripts/tasks-s3a3-demo.sh --help
```

## Interpreting results

A successful run reports twelve passed goals and no failures. A nonzero exit status indicates a failure or execution error. Verbose transcripts are useful for development evidence, regression checks and training. To replay an individual printed `curl` command, start an S3A3 server, adjust the recorded port and restore the appropriate task state.
