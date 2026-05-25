#!/bin/sh
# Simple environment loader - reads .env files

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Load from scripts/.env first
if [ -f "$SCRIPT_DIR/.env" ]; then
  while IFS= read -r line; do
    # Skip comments and empty lines
    case "$line" in
      \#*|"") continue ;;
    esac
    # Export variable
    export "$line"
  done < "$SCRIPT_DIR/.env"
fi

# Load from parent .env (root)
if [ -f "$SCRIPT_DIR/../.env" ]; then
  while IFS= read -r line; do
    case "$line" in
      \#*|"") continue ;;
    esac
    export "$line"
  done < "$SCRIPT_DIR/../.env"
fi