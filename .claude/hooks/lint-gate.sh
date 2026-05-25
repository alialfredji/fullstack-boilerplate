#!/usr/bin/env bash
# Claude Code Stop wrapper — delegates to shared lint-project core.
# Exit 0 when lint is clean.

set -euo pipefail

INPUT=$(cat)
EVENT=$(echo "$INPUT" | jq -r '.hook_event_name')

PROJECT_DIR="${CLAUDE_PROJECT_DIR:-.}"
SCRIPT_DIR="$(cd "$(dirname "$0")/../.." && pwd)"

RESULT=$("$SCRIPT_DIR/.hooks/lint-project.sh" "$PROJECT_DIR" 2>&1) && exit 0

case "$EVENT" in
  Stop | SubagentStop)
    STOP_HOOK_ACTIVE=$(echo "$INPUT" | jq -r '.stop_hook_active // false')
    if [[ "$STOP_HOOK_ACTIVE" == "true" ]]; then
      PREFIX="Lint is still failing after the previous fix attempt."
    else
      PREFIX="Cannot stop: Biome lint must pass before the session ends."
    fi
    jq -nc --arg reason "$(printf '%s Fix the errors below, then stop:\n%s' "$PREFIX" "$RESULT")" \
      '{decision: "block", reason: $reason}'
    ;;

  TeammateIdle | TaskCompleted)
    printf 'Lint must pass before completing. Fix the Biome errors below:\n%s\n' "$RESULT" >&2
    exit 2
    ;;

  *)
    printf 'Lint failing:\n%s\n' "$RESULT" >&2
    exit 2
    ;;
esac
