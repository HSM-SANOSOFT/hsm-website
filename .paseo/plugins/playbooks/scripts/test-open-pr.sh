#!/usr/bin/env bash
set -euo pipefail
root="$(git rev-parse --show-toplevel)"
script="$root/.paseo/plugins/playbooks/scripts/open-pr.sh"
scratch="$(mktemp -d /root/scratch/tmp/hsm-pr-test.XXXXXXXX)"
trap 'rm -rf "$scratch"' EXIT
cat >"$scratch/git" <<'STUB'
#!/usr/bin/env bash
echo "git $*" >>"$CALLS"
case "$1" in
  branch) printf 'chore/paseo-playbooks\n' ;;
  rev-parse) printf '0123456789abcdef0123456789abcdef01234567\n' ;;
esac
STUB
cat >"$scratch/gh" <<'STUB'
#!/usr/bin/env bash
echo "gh $*" >>"$CALLS"
case "$*" in
  'pr list'*) printf 'https://github.com/example/hsm/pull/7\n' ;;
esac
STUB
chmod +x "$scratch/git" "$scratch/gh"
export CALLS="$scratch/calls" PATH="$scratch:$PATH" PLAYBOOK_INPUT_PR_TITLE='test' PLAYBOOK_INPUT_PR_BODY='test'
for branch in main 'chore/Bad-Name' 'feature/invalid_name' 'bugfix/a-' 'chore/a/b'; do
  if PLAYBOOK_INPUT_BRANCH="$branch" bash "$script" >"$scratch/out" 2>&1; then
    echo "Accepted bad branch: $branch" >&2; exit 1
  fi
test ! -e "$CALLS"
done
PLAYBOOK_INPUT_BRANCH='chore/paseo-playbooks' bash "$script" >"$scratch/out"
grep -Fx 'git push origin HEAD:refs/heads/chore/paseo-playbooks' "$CALLS" >/dev/null
tail -n 1 "$scratch/out" | jq -e '.outputs.sha == "0123456789abcdef0123456789abcdef01234567"' >/dev/null
echo 'open-pr.sh: invalid branches rejected; valid branch pushes HEAD and returns PR URL and sha'
