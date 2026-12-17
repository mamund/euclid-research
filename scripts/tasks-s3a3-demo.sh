#!/usr/bin/env bash
# EUCLID Research — S3A3 reference goal demonstration
# Run from the repository root: bash tasks-s3a3-demo.sh
# Optional: --verbose prints reproducible curl commands, responses and assertions.
# Requires Bash, Node.js, curl and jq. Starts a fresh private server per goal.
# All business HTTP requests use curl; jq selects affordances and validates JSON.
# Validation covers returned results and all HTTP-visible task state.
set -euo pipefail

VERBOSE=0
case ${1:-} in
    --verbose|-v) VERBOSE=1; shift ;;
    --help|-h) printf 'Usage: %s [--verbose]\n' "$0"; exit 0 ;;
    '') ;;
    *) printf 'Unknown option: %s\n' "$1" >&2; exit 2 ;;
esac
(( $# == 0 )) || { echo 'Unexpected arguments' >&2; exit 2; }

for tool in node curl jq; do command -v "$tool" >/dev/null || { echo "Missing dependency: $tool" >&2; exit 1; }; done
GOALS=research/goals/goals.json
FIXTURE=research/goals/fixture.json
[[ -f $GOALS && -f $FIXTURE && -f apis/tasks/server.js ]] || { echo 'Run from the EUCLID repository root.' >&2; exit 1; }
TMP=$(mktemp -d)
PID=''
stop_server() {
    if [[ -n $PID ]]; then kill "$PID" 2>/dev/null || true; wait "$PID" 2>/dev/null || true; PID=''; fi
}
trap 'stop_server; rm -rf "$TMP"' EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

start_server() {
    stop_server
    EUCLID_TREATMENT=S3A3 PORT=0 node apis/tasks/server.js >"$TMP/server.log" 2>&1 &
    PID=$!
    local attempt
    for ((attempt=0; attempt<100; attempt++)); do
        BASE=$(sed -n 's/^Tasks API listening on //p' "$TMP/server.log" | head -n 1)
        [[ -n $BASE ]] && return 0
        kill -0 "$PID" 2>/dev/null || break
        sleep 0.05
    done
    cat "$TMP/server.log" >&2
    return 1
}

# Print requests to stderr so command substitutions capture only JSON.
request() {
    local method=$1 url=$2 expected=$3 status
    shift 3
    printf '  %s %s\n' "$method" "${url#"$BASE"}" >&2
    if ((VERBOSE)); then
        # Shell-escape each argument so the displayed command can be copied.
        printf '    curl' >&2
        printf ' %q' --silent --show-error --max-time 10 --request "$method" "$@" "$url" >&2
        printf '\n' >&2
    fi
    status=$(curl --silent --show-error --max-time 10 --request "$method" \
        --output "$TMP/response" --write-out '%{http_code}' "$@" "$url") || return 1
    if ((VERBOSE)); then
        printf '    HTTP %s (expected %s)\n' "$status" "$expected" >&2
        if [[ -s $TMP/response ]]; then
            jq . "$TMP/response" >&2 || cat "$TMP/response" >&2
        else
            printf '    (empty response body)\n' >&2
        fi
    fi
    if [[ $status != "$expected" ]]; then
        printf '  FAIL: HTTP %s (expected %s)\n' "$status" >&2
        cat "$TMP/response" >&2; return 1
    fi
    if [[ $status == 204 ]]; then printf 'null\n'; else jq -ce . "$TMP/response"; fi
}

relation() {
    jq -ce --arg rel "$2" '[.affordances[] | select(.rel == $rel)] | if length == 1 then .[0] else error("Expected one affordance: " + $rel) end' <<<"$1"
}

# Resolve advertised methods, paths, query inputs and JSON body inputs.
follow() {
    local action=$1 values=${2:-'{}'} method href media query body expected=200
    local -a args=()
    method=$(jq -er .method <<<"$action")
    href=$(jq -er .href <<<"$action")
    [[ $href == /* && $href != //* ]] || { echo 'Unexpected nonlocal target' >&2; return 1; }
    jq -e --argjson v "$values" '(.inputs | map(.name)) as $names | ($v | keys | all(. as $k | $names | index($k) != null)) and all(.inputs[]; (.constraints.required | not) or (.name as $k | $v | has($k)))' <<<"$action" >/dev/null || return 1
    query=$(jq -r --argjson v "$values" '[.inputs[] | select(.in == "query") | .name as $k | select($v | has($k)) | ($k|@uri) + "=" + ($v[$k]|tostring|@uri)] | join("&")' <<<"$action")
    [[ -z $query ]] || href+="?$query"
    media=$(jq -r '.mediaType // empty' <<<"$action")
    if [[ -n $media ]]; then
        body=$(jq -c --argjson v "$values" '[.inputs[] | select(.in == "body") | .name as $k | select($v | has($k)) | {key:$k,value:$v[$k]}] | from_entries' <<<"$action")
        args+=(--header "Content-Type: $media" --data-binary "$body")
    fi
    case $(jq -r .rel <<<"$action") in createTask) expected=201;; deleteTask) expected=204;; esac
    request "$method" "$BASE$href" "$expected" "${args[@]}"
}

list_tasks() { follow "$(relation "$ROOT" listTasks)"; }
filter_tasks() { follow "$(relation "$ROOT" filterTasks)" "$1"; }
find_item() {
    local collection=$1 id=$2 link item
    while IFS= read -r link; do
        item=$(follow "$link") || return 1
        if jq -e --arg id "$id" '.data.id == $id' <<<"$item" >/dev/null; then printf '%s\n' "$item"; return 0; fi
    done < <(jq -c '.affordances[] | select(.rel == "readTask")' <<<"$collection")
    echo "Task $id not found through advertised links" >&2; return 1
}

assert_equal() {
    local label=$1 actual=$2 expected=$3
    if ((VERBOSE)); then
        printf '  Validation: %s\n    Expected: %s\n    Actual:   %s\n' "$label" "$expected" "$actual"
    fi
    if jq -en --argjson a "$actual" --argjson e "$expected" '$a == $e' >/dev/null; then
        printf '  PASS: %s\n' "$label"
    else
        printf '  FAIL: %s\nExpected: %s\nActual:   %s\n' "$label" "$expected" "$actual" >&2
        return 1
    fi
}

run_goal() {
    local goal=$1 id inputs expected result target collection response link ids='[]' state
    id=$(jq -r .id <<<"$goal")
    inputs=$(jq -c .inputs <<<"$goal")
    expected=$(jq -c .expected <<<"$goal")
    printf '\n%s — %s\n' "$id" "$(jq -r .goal <<<"$goal")"
    if ((VERBOSE)); then
        printf '  Inputs: %s\n  Expected outcome: %s\n' "$inputs" "$expected"
    fi
    start_server
    ROOT=$(request GET "$BASE/" 200)
    assert_equal 'Initial fixture' "$(list_tasks | jq -c .data.tasks)" "$(jq -c .tasks "$FIXTURE")"
    case $id in
        G01) result=$(list_tasks | jq -c '{tasks:.data.tasks}');;
        G02) target=$(find_item "$(list_tasks)" "$(jq -r .id <<<"$inputs")"); result=$(jq -c '{task:.data}' <<<"$target");;
        G03|G11)
            collection=$(filter_tasks "$(jq -c '{title}' <<<"$inputs")")
            assert_equal 'Unique title match' "$(jq '.data.tasks | length' <<<"$collection")" 1
            target=$(find_item "$collection" "$(jq -r .data.tasks[0].id <<<"$collection")")
            if [[ $id == G03 ]]; then result=$(jq -c '{task:.data}' <<<"$target"); else
                response=$(follow "$(relation "$target" updateDateDue)" "$(jq -c '{dateDue}' <<<"$inputs")")
                result=$(jq -c '{id:.data.id}' <<<"$response")
            fi;;
        G04) result=$(filter_tasks '{"completed":true}' | jq -c '{tasks:.data.tasks}');;
        G05|G06|G07|G08|G09)
            target=$(find_item "$(list_tasks)" "$(jq -r .id <<<"$inputs")")
            case $id in
                G05) response=$(follow "$(relation "$target" markCompleted)");;
                G06) response=$(follow "$(relation "$target" markIncomplete)");;
                G07) response=$(follow "$(relation "$target" deleteTask)");;
                G08) response=$(follow "$(relation "$target" updateTask)" "$(jq -c '{description}' <<<"$inputs")");;
                G09) response=$(follow "$(relation "$target" updateDateDue)" "$(jq -c '{dateDue}' <<<"$inputs")");;
            esac
            if [[ $id == G07 ]]; then result=$(jq -c '{id:.data.id}' <<<"$target"); else result=$(jq -c '{id:.data.id}' <<<"$response"); fi;;
        G10) response=$(follow "$(relation "$ROOT" createTask)" "$inputs"); result=$(jq -c '{createdId:.data.id}' <<<"$response");;
        G12)
            collection=$(filter_tasks "$(jq -c '{completed:false,dueBefore:.before}' <<<"$inputs")")
            while IFS= read -r link; do
                target=$(follow "$link")
                response=$(follow "$(relation "$target" markCompleted)")
                ids=$(jq -c --arg id "$(jq -r .data.id <<<"$response")" '. + [$id]' <<<"$ids")
            done < <(jq -c '.affordances[] | select(.rel == "readTask")' <<<"$collection")
            result=$(jq -cn --argjson ids "$ids" '{ids:$ids}');;
        *) echo "Unknown goal: $id" >&2; return 1;;
    esac
    assert_equal 'Goal result' "$result" "$(jq -c 'del(.stateChanges)' <<<"$expected")"
    # Derive the expected final state from the independent fixture and goal spec.
    state=$(jq -c --argjson changes "$(jq -c .stateChanges <<<"$expected")" '
        reduce $changes[] as $c (.tasks;
            if $c.op == "update" then map(if .id == $c.id then . + $c.set else . end)
            elif $c.op == "delete" then map(select(.id != $c.id))
            elif $c.op == "create" then . + [$c.task]
            else error("Unknown state change") end)' "$FIXTURE")
    assert_equal 'Complete final task state' "$(list_tasks | jq -c .data.tasks)" "$state"
    stop_server
}

# Each subshell retains errexit, even when a goal fails; continue to report all goals.
passed=0; failed=0
while IFS= read -r goal; do
    set +e
    ( set -e; trap 'stop_server' EXIT; run_goal "$goal" )
    status=$?
    set -e
    if ((status == 0)); then passed=$((passed+1)); else failed=$((failed+1)); fi
done < <(jq -c '.goals[]' "$GOALS")
printf '\nSummary: %d passed, %d failed\n' "$passed" "$failed"
((failed == 0 && passed == 12))
