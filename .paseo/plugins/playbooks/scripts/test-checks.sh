#!/usr/bin/env bash
set -euo pipefail
root="$(git rev-parse --show-toplevel)"
script="$root/.paseo/plugins/playbooks/scripts/checks.sh"
log="$(mktemp /root/scratch/tmp/hsm-checks-test.XXXXXXXX)"
trap 'rm -f "$log"' EXIT
if CHECKS_TEST_FAIL_STAGE=lint bash "$script" >"$log" 2>&1; then
  echo 'A failing lint stage unexpectedly passed' >&2; exit 1
fi
tail -n 1 "$log" | jq -e '.summary | contains("lint") and contains("failed")' >/dev/null
echo 'checks.sh: lint failure reports a last-line JSON summary'
