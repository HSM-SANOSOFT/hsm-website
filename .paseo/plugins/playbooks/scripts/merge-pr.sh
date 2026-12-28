#!/usr/bin/env bash
set -euo pipefail
# Reached only after the Forgejo CI passed on this exact sha (and, for UI jobs, Raul's gate).
source "$(dirname "$0")/forge.sh"
sha="${PLAYBOOK_INPUT_SHA:?}"
pr="$(pr_number "${PLAYBOOK_INPUT_PR_URL:?}")"
# Forgejo works out in the background whether the PR can be merged: ask for its state, do not assume it.
for attempt in {1..20}; do
  state="$(forge GET "/pulls/$pr" | jq -c '{sha: .head.sha, merged, mergeable}')"
  [[ "$(jq -r .sha <<<"$state")" == "$sha" ]] || { echo 'PR head changed after CI; not merging' >&2; exit 1; }
  [[ "$(jq -r '.merged or .mergeable' <<<"$state")" != true ]] || break
  [[ "$attempt" -lt 20 ]] || { echo 'PR has conflicts with main; not merging' >&2; exit 1; }
  sleep "${MERGE_POLL_SECONDS:-3}"
done
if [[ "$(jq -r .merged <<<"$state")" != true ]]; then
  forge POST "/pulls/$pr/merge" "$(jq -cn --arg sha "$sha" '{Do: "merge", head_commit_id: $sha, delete_branch_after_merge: true}')" >&2
fi
# Stop the run's preview in its own workspace; archiving that workspace removes the rest.
ws="$(jq -r '.workspaceId // empty' "/root/.paseo/plugin-data/lerenn/paseo-playbooks/runs/${PLAYBOOK_RUN_ID:-none}.json" 2>/dev/null || true)"
[[ -z "$ws" ]] || paseo script stop web --workspace "$ws" >/dev/null 2>&1 || :
jq -cn '{summary: "Merged the CI-validated commit"}'
