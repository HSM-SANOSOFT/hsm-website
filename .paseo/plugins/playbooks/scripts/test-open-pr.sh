#!/usr/bin/env bash
set -euo pipefail
root="$(git rev-parse --show-toplevel)"
script="$root/.paseo/plugins/playbooks/scripts/open-pr.sh"
scratch="$(mktemp -d /root/scratch/tmp/hsm-pr-test.XXXXXXXX)"
trap 'rm -rf "$scratch"' EXIT
cat >"$scratch/git" <<'STUB'
#!/usr/bin/env bash
echo git >>"$CALLS"
STUB
cat >"$scratch/gh" <<'STUB'
#!/usr/bin/env bash
echo gh >>"$CALLS"
STUB
chmod +x "$scratch/git" "$scratch/gh"
export CALLS="$scratch/calls" PATH="$scratch:$PATH" PLAYBOOK_INPUT_PR_TITLE='test' PLAYBOOK_INPUT_PR_BODY='test'
for branch in main 'chore/Bad-Name' 'feature/invalid_name' 'bugfix/a-' 'chore/a/b'; do
  if PLAYBOOK_INPUT_BRANCH="$branch" bash "$script" >"$scratch/out" 2>&1; then
    echo "Accepted bad branch: $branch" >&2; exit 1
  fi
  test ! -e "$CALLS"
done
echo 'open-pr.sh: invalid branch names rejected before any git or gh call'
