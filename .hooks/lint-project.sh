#!/usr/bin/env bash
# Shared core: full project lint via biome ci.
# Args: $1 = project dir
# Exit 0 = clean, Exit 1 = errors (output on stdout)

set -euo pipefail

PROJECT_DIR="${1:-.}"
cd "$PROJECT_DIR"

if RESULT=$(npm run ci 2>&1); then
  exit 0
fi

printf '%s' "$RESULT"
exit 1
