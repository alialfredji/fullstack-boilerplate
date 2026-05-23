#!/usr/bin/env bash
# Quality-gate hook — blocks completion until Biome lint passes.
#
# Used by multiple events; behavior differs by protocol:
#
#   Stop / SubagentStop     → JSON {decision: "block", reason: "..."}
#                             Claude receives the reason as a new instruction
#                             and must keep working. stop_hook_active guards
#                             against infinite loops (second attempt uses a
#                             shorter message but still blocks until clean).
#
#   TeammateIdle            → exit 2 + stderr fed back to the teammate.
#   TaskCompleted           → exit 2 + stderr; task is not marked complete.
#
# Exit 0 always when lint is clean.

set -euo pipefail

INPUT=$(cat)
EVENT=$(echo "$INPUT" | jq -r '.hook_event_name')

cd "${CLAUDE_PROJECT_DIR:-.}"

# Run the full project lint check (no auto-fix — PostToolUse already did that).
if RESULT=$(npm run ci 2>&1); then
  exit 0
fi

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
    # Fallback for any other event that might call this script.
    printf 'Lint failing:\n%s\n' "$RESULT" >&2
    exit 2
    ;;
esac
