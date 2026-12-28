#!/usr/bin/env bash
# Usage: ci-failure.sh <base branch> <run id>=<workflow name>...
# Saves the failed jobs' logs on the box and prints one summary line for the next implementer,
# flagging workflows that also fail on the base branch (known base failures).
set -uo pipefail
source "$(dirname "$0")/forge.sh"
base="$1"; shift
dir="${CI_LOG_DIR:-/root/scratch/ci-logs}/${PLAYBOOK_RUN_ID:-manual}"
mkdir -p "$dir"
log="$dir/$(date +%Y%m%dT%H%M%S).log"
: > "$log"
# Drops the timestamps, the colors and the [12/354] progress lines of Playwright, which hide the real error
clean() { sed -E 's/\x1b\[[0-9;]*[A-Za-z]//g; s/^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9:.]+Z //' | grep -vE '^\[[0-9]+/[0-9]+\] '; }
summary=""
for arg in "$@"; do
  id="${arg%%=*}"
  name="${arg#*=}"
  while IFS=$'\t' read -r job title; do
    { echo "### $name / $title (run $id)"; forge GET "/actions/jobs/$job/logs" 2>&1 | clean | tail -n 400; } >> "$log"
  done < <(forge GET "/actions/runs/$id/jobs" 2>/dev/null | jq -r '.[] | select(.status == "failure" or .status == "cancelled") | [.id, .name] | @tsv')
  known=""
  last="$(forge GET "/actions/runs?ref=refs/heads/$base&event=push&workflow_id=$name.yml&limit=50" 2>/dev/null | jq -r '(.workflow_runs // []) | max_by(.id).status // empty' 2>/dev/null || :)"
  [ "$last" = failure ] && known=" (also failing on $base: known base failure)"
  summary+="$name run $id failed$known; "
done
errors="$(grep -iE 'error|fail|✘|×' "$log" | grep -v '^###' | tail -n 15 | cut -c 1-200 | tr '\n' ' ')"
printf 'CI failed: %sfull log: %s. Last errors: %s\n' "$summary" "$log" "$errors"
