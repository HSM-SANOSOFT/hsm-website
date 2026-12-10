#!/usr/bin/env bash
set -euo pipefail
root="$(git rev-parse --show-toplevel)"
script="$root/.paseo/plugins/playbooks/scripts/preview.sh"
scratch="$(mktemp -d /root/scratch/tmp/hsm-preview-test.XXXXXXXX)"
trap 'rm -rf "$scratch"' EXIT
cat >"$scratch/paseo" <<'STUB'
#!/usr/bin/env bash
case "$*" in
  'workspace ls --json') echo '[{"workspaceId":"wks_preview","cwd":"/root/.paseo/worktrees/preview-test","name":"Preview PR https://github.com/example/hsm/pull/7"}]' ;;
  'script ls --workspace wks_preview --json') cat "$SERVICE_STATE" ;;
  *) echo "Unexpected paseo call: $*" >&2; exit 1 ;;
esac
STUB
chmod +x "$scratch/paseo"
export PATH="$scratch:$PATH" SERVICE_STATE="$scratch/service.json"
export PLAYBOOK_INPUT_BRANCH='chore/preview-test' PLAYBOOK_INPUT_SHA='0123456789abcdef0123456789abcdef01234567'
export PLAYBOOK_INPUT_PR_URL='https://github.com/example/hsm/pull/7'
echo '[{"scriptName":"web","health":"starting","tunnel":{"state":"pending","url":null}}]' >"$SERVICE_STATE"
if PREVIEW_TEST_MODE=1 bash "$script" >"$scratch/out"; then
  echo 'Pending preview returned success' >&2; exit 1
else
  test "$?" -eq 75
fi
echo '[{"scriptName":"web","health":"healthy","tunnel":{"state":"ready","url":"https://preview.example.test"}}]' >"$SERVICE_STATE"
PREVIEW_TEST_MODE=1 bash "$script" | tail -n 1 | jq -e '.outputs.preview_url == "https://preview.example.test" and .outputs.workspace_id == "wks_preview"' >/dev/null
echo 'preview.sh: polls until healthy tunnel and returns URL and workspace ID'
