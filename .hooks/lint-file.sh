#!/usr/bin/env bash
# Shared core: biome check --write on a single file.
# Args: $1 = project dir, $2 = file path
# Exit 0 = clean or skipped, Exit 1 = unfixable errors (output on stdout)

set -euo pipefail

PROJECT_DIR="${1:-.}"
FILE_PATH="${2:-}"

case "$FILE_PATH" in
  *.ts | *.tsx | *.js | *.jsx | *.mjs | *.cjs | *.json | *.css) ;;
  *) exit 0 ;;
esac

[[ -f "$FILE_PATH" ]] || exit 0

cd "$PROJECT_DIR"

if RESULT=$(./node_modules/.bin/biome check --write \
  --no-errors-on-unmatched \
  --files-ignore-unknown=true \
  "$FILE_PATH" 2>&1); then
  exit 0
fi

printf '%s' "$RESULT"
exit 1
