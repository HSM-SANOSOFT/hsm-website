#!/usr/bin/env bash
set -euo pipefail
export CI=true
export TMPDIR="${TMPDIR:-/root/scratch/tmp}"
mkdir -p "$TMPDIR"
log="$(mktemp "$TMPDIR/hsm-checks.XXXXXXXX.log")"
stage=setup
finish() {
  status=$?
  trap - EXIT
  if (( status != 0 )); then
    tail -n 30 "$log" >&2 || :
    detail="$(tail -n 1 "$log" | cut -c 1-200)"
    jq -cn --arg s "$stage failed (exit $status): $detail" '{summary: $s}'
  fi
  rm -f "$log"
  exit "$status"
}
trap finish EXIT
cd "$(git rev-parse --show-toplevel)"
run_stage() {
  stage="$1"; shift
  if [[ "${CHECKS_TEST_FAIL_STAGE:-}" == "$stage" ]]; then
    echo "Simulated $stage failure" >"$log"
    return 1
  fi
  timeout 30m "$@" >"$log" 2>&1 || return $?
  cat "$log" >&2
}
run_stage lint pnpm lint
run_stage typecheck pnpm typecheck
run_stage unit pnpm test
run_stage build pnpm build
stage=playwright
# Reserve an OS-assigned free port; Playwright's webServer must launch its own
# process, never reuse another workspace's 4200 listener.
export PLAYWRIGHT_PORT="$(node -e 'const s=require("net").createServer();s.listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})')"
run_stage playwright pnpm test:e2e
jq -cn '{summary: "Lint, typecheck, unit, SSR/prerender build and Playwright passed"}'
