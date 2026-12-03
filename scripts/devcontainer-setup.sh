#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_ROOT"

export PATH="$HOME/.local/bin:$PATH"

if ! command -v agy >/dev/null 2>&1; then
  echo "Installing Antigravity CLI (agy)..."
  curl -fsSL https://antigravity.google/cli/install.sh | bash
else
  echo "Antigravity CLI already installed: $(command -v agy)"
fi

echo "Installing npm dependencies..."
npm ci

echo "Checking Ruby / Jekyll dependencies..."
(
  cd "$REPO_ROOT/docs"
  bundle check || bundle install
)

echo "Dev container setup complete."
