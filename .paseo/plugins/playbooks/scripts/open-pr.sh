#!/usr/bin/env bash
set -euo pipefail
source "$(dirname "$0")/forge.sh"
branch="${PLAYBOOK_INPUT_BRANCH:?}"
[[ "$branch" =~ ^(feature|bugfix|chore)/[a-z0-9]+(-[a-z0-9]+)*$ ]] || { echo 'Expected feature/, bugfix/ or chore/ followed by a lowercase-hyphen description' >&2; exit 1; }
[[ -z "$(git status --porcelain --untracked-files=no)" ]] || { echo 'Uncommitted changes; commit before opening the PR' >&2; exit 1; }
git push origin "HEAD:refs/heads/$branch" >&2
body="$(jq -cn --arg head "$branch" --arg title "$PLAYBOOK_INPUT_PR_TITLE" --arg body "$PLAYBOOK_INPUT_PR_BODY" '{base: "main", head: $head, title: $title, body: $body}')"
number="$(forge_pages '/pulls?state=open' | jq -r --arg b "$branch" '[.[] | select(.head.ref == $b and .base.ref == "main")][0].number // empty')"
if [[ -n "$number" ]]; then
  # A later round of the same run: the description must match the new diff
  url="$(forge PATCH "/pulls/$number" "$(jq -c '{title, body}' <<<"$body")" | jq -r '.html_url // empty')"
else
  url="$(forge POST /pulls "$body" | jq -r '.html_url // empty')"
fi
[[ -n "$url" ]] || { echo 'Forgejo did not return the PR URL' >&2; exit 1; }
jq -cn --arg sha "$(git rev-parse HEAD)" --arg url "$url" '{summary: ("PR ready: " + $url), outputs: {sha: $sha, pr_url: $url}}'
