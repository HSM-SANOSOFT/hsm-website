#!/usr/bin/env bash
# Forgejo API helper for the playbook scripts and agents. The repo lives in Forgejo; GitHub is only a mirror.
# Source it (forge, forge_pages, pr_number) or run it: forge.sh api <METHOD> <path below the repo> [json]
# Token: user hsm-agents, in FORGE_TOKEN_FILE (mode 600). Never print it.
FORGE_URL="${FORGE_URL:-https://forgejo.hospitalsm.org}"
# owner/repo, from the origin of the current checkout
FORGE_REPO="${FORGE_REPO:-$(git remote get-url origin | sed -E 's#\.git$##; s#^.*[:/]([^/:]+/[^/]+)$#\1#')}"
FORGE_TOKEN_FILE="${FORGE_TOKEN_FILE:-/root/.config/forgejo/token}"

forge() {
  local method="$1" path="$2"
  local args=(-sS --fail-with-body --max-time 60 -X "$method" -H 'Accept: application/json')
  [[ $# -lt 3 ]] || args+=(-H 'Content-Type: application/json' --data-binary "$3")
  curl "${args[@]}" -H @<(printf 'Authorization: token %s\n' "$(<"$FORGE_TOKEN_FILE")") "$FORGE_URL/api/v1/repos/$FORGE_REPO$path"
}

# Every page of a list endpoint as one JSON array
forge_pages() {
  local path="$1" page=1 chunk all='[]' sep='?'
  [[ "$path" != *\?* ]] || sep='&'
  while :; do
    chunk="$(forge GET "$path${sep}limit=50&page=$page")" || return 1
    all="$(jq -c --argjson a "$all" '$a + .' <<<"$chunk")" || return 1
    [[ "$(jq length <<<"$chunk")" -eq 50 ]] || break
    page=$((page + 1))
  done
  printf '%s\n' "$all"
}

# PR number from a Forgejo URL, or from an old GitHub URL (the migration kept the numbers)
pr_number() {
  [[ "$1" =~ /pulls?/([0-9]+) ]] || { echo "Not a PR URL: $1" >&2; return 1; }
  printf '%s\n' "${BASH_REMATCH[1]}"
}

if [[ "${BASH_SOURCE[0]}" == "$0" ]]; then
  set -euo pipefail
  [[ "${1:-}" == api && $# -ge 3 ]] || { echo 'Usage: forge.sh api <METHOD> <path> [json]' >&2; exit 2; }
  shift
  forge "$@"
fi
