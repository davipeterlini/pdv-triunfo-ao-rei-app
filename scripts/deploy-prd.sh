#!/bin/bash
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if [ -f "$SCRIPT_DIR/.env" ]; then
  source "$SCRIPT_DIR/.env"
fi

PROJECT_ID="${PROJECT_ID:-}"
REGION="${REGION:-us-west1}"
SERVICE_NAME="${SERVICE_NAME:-pdv-triunfo-ao-rei-app-prd}"
SERVICE_PORT="${SERVICE_PORT:-8080}"
SERVICE_MEMORY="${SERVICE_MEMORY:-1Gi}"
SERVICE_CPU="${SERVICE_CPU:-1000m}"
SERVICE_MAX_INSTANCES="${SERVICE_MAX_INSTANCES:-100}"
SERVICE_MIN_INSTANCES="${SERVICE_MIN_INSTANCES:-0}"

if [ -z "$PROJECT_ID" ]; then
  echo "PROJECT_ID not set in scripts/.env"
  exit 1
fi

VERSION="${VERSION:-}"
if [ -z "$VERSION" ]; then
  echo "VERSION not set"
  exit 1
fi

echo "Deploying $SERVICE_NAME v$VERSION to $REGION..."

gcloud run deploy "$SERVICE_NAME" \
  --source . \
  --region "$REGION" \
  --project "$PROJECT_ID" \
  --platform managed \
  --port "$SERVICE_PORT" \
  --memory "$SERVICE_MEMORY" \
  --cpu "$SERVICE_CPU" \
  --max-instances "$SERVICE_MAX_INSTANCES" \
  --min-instances "$SERVICE_MIN_INSTANCES" \
  --set-env-vars "VITE_GOOGLE_CLIENT_ID=${VITE_GOOGLE_CLIENT_ID:-},NODE_ENV=production" \
  --tag "$VERSION" \
  --allow-unauthenticated

echo "Getting service URL..."
gcloud run services describe "$SERVICE_NAME" --region "$REGION" --project "$PROJECT_ID" --format='value(status.url)'