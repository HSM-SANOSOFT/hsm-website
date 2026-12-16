#!/usr/bin/env bash
set -euo pipefail
url="${PLAYBOOK_INPUT_PR_URL:?}"
sha="${PLAYBOOK_INPUT_SHA:?}"
[[ "$sha" =~ ^[a-f0-9]{40}$ ]] || { echo 'Invalid merge inputs' >&2; exit 1; }
# Reached only after GitHub CI passed on this exact sha (and, for UI jobs, Raul's ui_gate).
gh pr ready "$url" >/dev/null 2>&1 || :
gh pr merge "$url" --merge --match-head-commit "$sha" >&2
jq -cn '{summary: "Merged the CI-validated commit"}'
