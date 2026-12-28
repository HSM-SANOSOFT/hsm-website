#!/usr/bin/env bash
# Waits for the ci workflow in Forgejo on this exact commit.
set -euo pipefail
source "$(dirname "$0")/forge.sh"
sha="${PLAYBOOK_INPUT_SHA:?}"
runs="$(forge GET "/actions/runs?head_sha=$sha&limit=50" | jq -c '.workflow_runs // []')" || { echo 'Forgejo did not answer; trying again' >&2; exit 75; }
# A re-run keeps its id, so the highest id is the newest run
latest="$(jq -c --arg sha "$sha" '[.[] | select(.workflow_id == "ci.yml" and .commit_sha == $sha)] | max_by(.id) // empty' <<<"$runs")"
[[ -n "$latest" ]] || { echo "Waiting for the CI run on $sha" >&2; exit 75; }
status="$(jq -r .status <<<"$latest")"
run_id="$(jq -r .id <<<"$latest")"
case "$status" in
  success) jq -cn --arg sha "$sha" '{summary: ("CI green for " + $sha)}' ;;
  failure|cancelled|skipped)
    jq -cn --arg s "$(bash "$(dirname "$0")/ci-failure.sh" main "$run_id=ci")" '{summary: $s}'
    exit 1 ;;
  *) echo "Waiting for CI run $run_id ($status)" >&2; exit 75 ;;
esac
