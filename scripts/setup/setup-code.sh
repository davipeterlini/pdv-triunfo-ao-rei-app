#!/bin/bash
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_NAME="pdv-triunfo-ao-rei-app"
REPO_NAME="pdv-triunfo-ao-rei-app"
GITHUB_USER="davipeterlini"

echo "Verificando se o repositorio existe no GitHub..."
if gh repo view "$GITHUB_USER/$REPO_NAME" 2>/dev/null; then
    echo "Repositorio ja existe: $GITHUB_USER/$REPO_NAME"
else
    echo "Criando repositorio: $GITHUB_USER/$REPO_NAME"
    gh repo create "$GITHUB_USER/$REPO_NAME" --public --description "PDV Triunfo ao Rei - Point of Sale for bookstore with integrated cafe"
fi

git remote add origin https://github.com/"$GITHUB_USER"/"$REPO_NAME".git 2>/dev/null || \
  git remote set-url origin https://github.com/"$GITHUB_USER"/"$REPO_NAME".git

git branch -M main
git push -u origin main

git checkout -b develop 2>/dev/null || git checkout develop
git push -u origin develop
git checkout main

echo "Repositorio configurado com sucesso!"