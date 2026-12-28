#!/usr/bin/env bash
set -euo pipefail
scripts="$(realpath "$(dirname "$0")")"
fake="$(mktemp -d)"
trap 'rm -r "$fake"' EXIT
echo fake-token > "$fake/token"
cat > "$fake/git" <<'SH'
#!/usr/bin/env bash
case "$1" in
  push) echo "git $*" >> "$LOG" ;;
  rev-parse) echo "$SHA" ;;
  status) ;;
  remote) echo "$ORIGIN" ;;
  *) exit 91 ;;
esac
SH
cat > "$fake/curl" <<'SH'
#!/usr/bin/env bash
printf '%s\n' "$*" >> "$LOG"
url="${!#}"
[[ "$url" == https://forgejo.hospitalsm.org/api/v1/repos/hsm/example/* ]] || exit 92
case "$url" in
  */actions/runs\?head_sha=*) jq -c '{workflow_runs: .}' <<<"$RUNS" ;;
  */actions/runs\?ref=*) echo '{"workflow_runs":[]}' ;;
  */actions/runs/*/jobs) echo '[{"id":5,"name":"ci","status":"failure"}]' ;;
  */actions/jobs/5/logs) echo 'Error: boom' ;;
  */pulls\?state=open*) printf '%s\n' "$OPEN" ;;
  */pulls/7/merge) ;;
  */pulls/7) printf '{"html_url":"https://f.example/pulls/7","head":{"sha":"%s"},"merged":false,"mergeable":%s}\n' "$HEAD" "$MERGEABLE" ;;
  */pulls) echo '{"html_url":"https://f.example/pulls/7"}' ;;
  *) exit 93 ;;
esac
SH
chmod +x "$fake/git" "$fake/curl"
export LOG="$fake/log" FORGE_TOKEN_FILE="$fake/token" CI_LOG_DIR="$fake/ci" MERGE_POLL_SECONDS=0
export SHA=0123456789abcdef0123456789abcdef01234567 ORIGIN=https://forgejo.hospitalsm.org/hsm/example.git OPEN='[]' RUNS='[]' MERGEABLE=true
export HEAD="$SHA" PLAYBOOK_INPUT_SHA="$SHA" PLAYBOOK_INPUT_PR_URL=https://github.com/x/example/pull/7
export PLAYBOOK_INPUT_BRANCH=chore/example-job PLAYBOOK_INPUT_PR_TITLE=t PLAYBOOK_INPUT_PR_BODY=$'a "b"\nc'
run() { : > "$LOG"; PATH="$fake:$PATH" bash "$scripts/$1" 2>&1; }
expect() { local want="$1" text="$2" out code=0; shift 2; out="$(run "$@")" || code=$?; [[ "$code" == "$want" && "$out" == *"$text"* ]] || { echo "$*: exit $code, expected $want with '$text': $out" >&2; exit 1; }; }
ci() { printf '{"id":%s,"workflow_id":"ci.yml","status":"%s","commit_sha":"%s"}' "$1" "$2" "${3:-$SHA}"; }
expect 0 'pulls/7' open-pr.sh; grep -q -- '-X POST' "$LOG"
OPEN='[{"number":7,"head":{"ref":"chore/example-job"},"base":{"ref":"main"}}]'
expect 0 'pulls/7' open-pr.sh; grep -q -- '-X PATCH' "$LOG"
for branch in main chore/Bad-Name bugfix/a- chore/a/b; do PLAYBOOK_INPUT_BRANCH="$branch" expect 1 Expected open-pr.sh; done
ORIGIN=git@10.1.1.65:hsm/example.git expect 0 'pulls/7' open-pr.sh
expect 75 Waiting wait-ci.sh
RUNS="[$(ci 1 success old)]"; expect 75 Waiting wait-ci.sh
RUNS="[$(ci 1 success),$(ci 2 running)]"; expect 75 running wait-ci.sh
RUNS="[$(ci 1 failure),$(ci 2 success)]"; expect 0 'CI green' wait-ci.sh
RUNS="[$(ci 3 failure)]"; expect 1 'Error: boom' wait-ci.sh
expect 0 Merged merge-pr.sh; grep -q "\"head_commit_id\":\"$SHA\"" "$LOG"
if grep -q fake-token "$LOG"; then echo 'the token is visible in the arguments of curl' >&2; exit 1; fi
HEAD=other expect 1 'head changed' merge-pr.sh
MERGEABLE=false expect 1 conflicts merge-pr.sh
echo 'playbook scripts: open-pr, wait-ci, ci-failure and merge-pr passed'
