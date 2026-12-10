#!/usr/bin/env bash
set -euo pipefail
branch="${PLAYBOOK_INPUT_BRANCH:?}"
[[ "$branch" =~ ^(feature|bugfix|chore)/[a-z0-9]+(-[a-z0-9]+)*$ ]] || { echo 'Expected feature/, bugfix/ or chore/ followed by lowercase-hyphen description' >&2; exit 1; }
[[ "$(git branch --show-current)" == "$branch" ]] || { echo 'Branch does not match worktree HEAD' >&2; exit 1; }
sha="$(git rev-parse HEAD)"
git push origin "HEAD:refs/heads/$branch" >&2
url="$(gh pr list --head "$branch" --base main --state open --json url --jq '.[0].url // empty')"
[[ -n "$url" ]] || url="$(gh pr create --base main --head "$branch" --title "$PLAYBOOK_INPUT_PR_TITLE" --body "$PLAYBOOK_INPUT_PR_BODY")"
jq -cn --arg sha "$sha" --arg url "$url" '{summary: ("PR ready: " + $url), outputs: {sha: $sha, pr_url: $url}}'
