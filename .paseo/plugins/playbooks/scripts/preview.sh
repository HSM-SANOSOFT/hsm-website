#!/usr/bin/env bash
set -euo pipefail
branch="${PLAYBOOK_INPUT_BRANCH:?}"
sha="${PLAYBOOK_INPUT_SHA:?}"
pr_url="${PLAYBOOK_INPUT_PR_URL:?}"
[[ "$branch" =~ ^(feature|bugfix|chore)/[a-z0-9]+(-[a-z0-9]+)*$ && "$sha" =~ ^[a-f0-9]{40}$ ]] || { echo 'Invalid branch or sha' >&2; exit 1; }
title="Preview PR $pr_url"
list="$(paseo workspace ls --json)"
id="$(jq -r --arg title "$title" '[.[] | select(.name == $title)] | first | .workspaceId // empty' <<<"$list")"
if [[ -z "$id" ]]; then
  created="$(paseo workspace create --isolation worktree --mode checkout-branch --path /root/hsm-website --branch "$branch" --title "$title" --json)"
  id="$(jq -r '.workspaceId // .id // empty' <<<"$created")"
  [[ -n "$id" ]] || { echo 'Preview workspace creation returned no ID' >&2; exit 1; }
fi
# A test fixture exercises only the polling branch, without git, installs or a live service.
if [[ "${PREVIEW_TEST_MODE:-0}" != 1 ]]; then
  path="$(paseo workspace ls --json | jq -r --arg id "$id" '.[] | select(.workspaceId == $id) | .cwd')"
  [[ -n "$path" && "$path" != null && "$path" != "$PWD" ]] || { echo 'Invalid preview path' >&2; exit 1; }
  [[ "$(git -C "$path" status --porcelain)" == '' ]] || { echo 'Preview workspace has uncommitted work; cannot advance it' >&2; exit 1; }
  git -C "$path" fetch origin "$branch" >&2
  [[ "$(git -C "$path" rev-parse FETCH_HEAD)" == "$sha" ]] || { echo 'PR head changed after opening; do not preview a different commit' >&2; exit 1; }
  old_sha="$(git -C "$path" rev-parse HEAD)"
  if [[ "$old_sha" != "$sha" ]]; then
    state="$(paseo script ls --workspace "$id" --json)"
    if jq -e '.[] | select(.scriptName == "web" and .lifecycle == "running")' <<<"$state" >/dev/null; then
      paseo script stop --workspace "$id" web >&2
    fi
  fi
  git -C "$path" merge --ff-only "$sha" >&2
  [[ "$(git -C "$path" rev-parse HEAD)" == "$sha" ]] || { echo 'Preview does not match PR sha' >&2; exit 1; }
  state="$(paseo script ls --workspace "$id" --json)"
  lifecycle="$(jq -r '.[] | select(.scriptName == "web") | .lifecycle // empty' <<<"$state")"
  if [[ "$lifecycle" != running ]]; then
    (cd "$path" && pnpm install --frozen-lockfile) >&2
    paseo script start --workspace "$id" web >&2
  fi
fi
state="$(paseo script ls --workspace "$id" --json)"
url="$(jq -r '.[] | select(.scriptName == "web" and .health == "healthy" and .tunnel.state == "ready") | .tunnel.url // empty' <<<"$state")"
if [[ -z "$url" ]]; then
  echo "Waiting for healthy preview in $id" >&2
  exit 75
fi
jq -cn --arg url "$url" --arg id "$id" '{summary: ("Preview ready: " + $url), outputs: {preview_url: $url, workspace_id: $id}}'
