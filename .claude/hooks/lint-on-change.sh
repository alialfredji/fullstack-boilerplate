#!/usr/bin/env bash
# Claude Code PostToolUse wrapper — delegates to shared lint-file core.
# Exit 0 always — feedback is via JSON, not exit codes.

set -euo pipefail

INPUT=$(cat)
FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty')

PROJECT_DIR="${CLAUDE_PROJECT_DIR:-.}"
SCRIPT_DIR="$(cd "$(dirname "$0")/../.." && pwd)"

if RESULT=$("$SCRIPT_DIR/.hooks/lint-file.sh" "$PROJECT_DIR" "$FILE_PATH"); then
  exit 0
fi

jq -nc --arg ctx "$(printf 'Biome found errors in %s that require manual fixes:\n%s' "$FILE_PATH" "$RESULT")" \
  '{hookSpecificOutput: {hookEventName: "PostToolUse", additionalContext: $ctx}}'
