#!/usr/bin/env bash
# GitHub Copilot Stop wrapper — delegates to shared lint-project core.
# Exit 0 when lint is clean.

set -euo pipefail

INPUT=$(cat)
EVENT=$(echo "$INPUT" | jq -r '.hookEventName // .hook_event_name // "Stop"')

PROJECT_DIR="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
SCRIPT_DIR="$(cd "$(dirname "$0")/../.." && pwd)"

RESULT=$("$SCRIPT_DIR/.hooks/lint-project.sh" "$PROJECT_DIR" 2>&1) && exit 0

case "$EVENT" in
  Stop | SubagentStop)
    printf 'Cannot stop: Biome lint must pass. Fix the errors below:\n%s\n' "$RESULT" >&2
    exit 2
    ;;

  *)
    printf 'Lint failing:\n%s\n' "$RESULT" >&2
    exit 2
    ;;
esac
