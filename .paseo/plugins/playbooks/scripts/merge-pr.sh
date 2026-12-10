#!/usr/bin/env bash
set -euo pipefail
url="${PLAYBOOK_INPUT_PR_URL:?}"
sha="${PLAYBOOK_INPUT_SHA:?}"
id="${PLAYBOOK_INPUT_WORKSPACE_ID:?}"
[[ "$sha" =~ ^[a-f0-9]{40}$ && "$id" =~ ^wks_[a-zA-Z0-9]+$ ]] || { echo 'Invalid merge inputs' >&2; exit 1; }
gh pr merge "$url" --merge --match-head-commit "$sha" >&2
paseo workspace archive "$id" >&2
jq -cn '{summary: "Merged approved commit and archived preview workspace"}'
