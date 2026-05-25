#!/bin/bash
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_NAME="pdv-triunfo-ao-rei-app"
REPO_NAME="pdv-triunfo-ao-rei-app"
GITHUB_USER="davipeterlini"

if [ -f "$SCRIPT_DIR/../../.env" ]; then
  source "$SCRIPT_DIR/../../.env"
fi

PROJECT_ID="${PROJECT_ID:-}"
VITE_GOOGLE_CLIENT_ID="${VITE_GOOGLE_CLIENT_ID:-}"

echo "Configurando GitHub Secrets e Variables..."

if [ -n "$PROJECT_ID" ]; then
  echo "Configurando PROJECT_ID..."
  gh secret set PROJECT_ID --body "$PROJECT_ID" --repo "$GITHUB_USER/$REPO_NAME"
fi

if [ -n "$VITE_GOOGLE_CLIENT_ID" ]; then
  echo "Configurando GOOGLE_CLIENT_ID..."
  gh secret set GOOGLE_CLIENT_ID --body "$VITE_GOOGLE_CLIENT_ID" --repo "$GITHUB_USER/$REPO_NAME"
fi

if [ -f "$SCRIPT_DIR/../../service-account-key.json" ]; then
  echo "Configurando GCP_SERVICE_ACCOUNT_KEY..."
  SA_KEY=$(cat "$SCRIPT_DIR/../../service-account-key.json" | tr -d '\n')
  gh secret set GCP_SERVICE_ACCOUNT_KEY --body "$SA_KEY" --repo "$GITHUB_USER/$REPO_NAME"
fi

echo "Configurando variables..."
gh variable set DEPLOY_AI_STUDIO --body "false" --repo "$GITHUB_USER/$REPO_NAME"
gh variable set SYNC_WORK_REPO --body "false" --repo "$GITHUB_USER/$REPO_NAME"

echo "Pipeline CI/CD configurado com sucesso!"