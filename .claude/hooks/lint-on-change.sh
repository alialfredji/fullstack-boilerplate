#!/usr/bin/env bash
# PostToolUse hook — fires after Edit or Write.
#
# 1. Runs "biome check --write" on the changed file (same auto-fix as lint-staged).
# 2. If unfixable errors remain, injects them as additionalContext so Claude
#    self-corrects in the same turn without requiring a manual prompt.
#
# Exit 0 always — feedback is via JSON, not exit codes.

set -euo pipefail

INPUT=$(cat)
FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty')

# Only process file types Biome handles; skip everything else silently.
case "$FILE_PATH" in
  *.ts | *.tsx | *.js | *.jsx | *.mjs | *.cjs | *.json | *.css) ;;
  *) exit 0 ;;
esac

# Skip files that no longer exist (e.g. the tool created a temp path that moved).
[[ -f "$FILE_PATH" ]] || exit 0

cd "${CLAUDE_PROJECT_DIR:-.}"

# Auto-fix what Biome can fix (formatting + safe lint fixes), same as lint-staged.
# Capture output; if it still exits non-0, there are errors that need manual fixes.
if RESULT=$(./node_modules/.bin/biome check --write \
  --no-errors-on-unmatched \
  --files-ignore-unknown=true \
  "$FILE_PATH" 2>&1); then
  exit 0
fi

# Inject errors into Claude's context window (appears next to the tool result).
# Claude reads this on the next model request and should fix the reported issues.
jq -nc --arg ctx "$(printf 'Biome found errors in %s that require manual fixes:\n%s' "$FILE_PATH" "$RESULT")" \
  '{hookSpecificOutput: {hookEventName: "PostToolUse", additionalContext: $ctx}}'
