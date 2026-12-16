#!/usr/bin/env bash
# Waits for GitHub Actions on the PR head (gh run list; the token has no Checks permission).
set -uo pipefail
sha="${PLAYBOOK_INPUT_SHA:?}"
base=main
head="$(gh pr view "${PLAYBOOK_INPUT_PR_URL:?}" --json headRefOid --jq .headRefOid)" || exit 75
[ "$head" = "$sha" ] || exit 75
runs="$(gh run list --commit "$sha" --limit 100 --json workflowName,status,conclusion,databaseId,createdAt)" || exit 75
latest="$(jq -c 'group_by(.workflowName) | map(max_by(.createdAt))' <<<"$runs")"
[ "$(jq length <<<"$latest")" -gt 0 ] || exit 75
jq -e 'all(.status == "completed")' <<<"$latest" >/dev/null || exit 75
bad="$(jq -r '.[] | select(.conclusion != "success") | .databaseId' <<<"$latest")"
if [ -n "$bad" ]; then
  # shellcheck disable=SC2086
  jq -cn --arg s "$(bash "$(dirname "$0")/ci-failure.sh" "$base" $bad)" '{summary: $s}'
  exit 1
fi
jq -cn --arg s "CI passed: $(jq -r 'map(.workflowName) | join(", ")' <<<"$latest")" '{summary: $s}'
