#!/bin/bash
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if [ -f "$SCRIPT_DIR/../../.env" ]; then
  source "$SCRIPT_DIR/../../.env"
fi

PROJECT_ID="${PROJECT_ID:-}"
REGION="${REGION:-us-west1}"
APP_NAME="pdv-triunfo-ao-rei-app"

if [ -z "$PROJECT_ID" ]; then
  echo "PROJECT_ID nao definido. Pulando setup GCP."
  exit 0
fi

echo "Configurando GCP para $PROJECT_ID..."

gcloud config set project "$PROJECT_ID" --quiet

echo "Habilitando APIs..."
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com iam.googleapis.com cloudresourcemanager.googleapis.com secretmanager.googleapis.com oauth2.googleapis.com logging.googleapis.com --quiet

REGISTRY_NAME="${APP_NAME}"

echo "Criando Artifact Registry..."
gcloud artifacts repositories create "$REGISTRY_NAME" --repository-format=docker --location="$REGION" --description="Docker repository for $APP_NAME" --quiet 2>/dev/null || echo "Artifact Registry ja existe"

echo "Criando Service Account..."
SA_NAME="${APP_NAME}-deploy"
SA_EMAIL="${SA_NAME}@${PROJECT_ID}.iam.gserviceaccount.com"

gcloud iam service-accounts create "$SA_NAME" --display-name="$APP_NAME Deploy SA" --quiet 2>/dev/null || echo "SA ja existe"

echo "Atribuindo roles..."
gcloud projects add-iam-policy-binding "$PROJECT_ID" --member="serviceAccount:${SA_EMAIL}" --role="roles/run.admin" --quiet
gcloud projects add-iam-policy-binding "$PROJECT_ID" --member="serviceAccount:${SA_EMAIL}" --role="roles/cloudbuild.builds.editor" --quiet
gcloud projects add-iam-policy-binding "$PROJECT_ID" --member="serviceAccount:${SA_EMAIL}" --role="roles/artifactregistry.writer" --quiet
gcloud projects add-iam-policy-binding "$PROJECT_ID" --member="serviceAccount:${SA_EMAIL}" --role="roles/storage.admin" --quiet
gcloud projects add-iam-policy-binding "$PROJECT_ID" --member="serviceAccount:${SA_EMAIL}" --role="roles/iam.serviceAccountUser" --quiet
gcloud projects add-iam-policy-binding "$PROJECT_ID" --member="serviceAccount:${SA_EMAIL}" --role="roles/logging.logWriter" --quiet

echo "Gerando chave da Service Account..."
KEY_FILE="$SCRIPT_DIR/../../service-account-key.json"
gcloud iam service-accounts keys create "$KEY_FILE" --iam-account="$SA_EMAIL" --quiet

echo "Setup GCP concluido!"
echo "Chave salva em: $KEY_FILE"