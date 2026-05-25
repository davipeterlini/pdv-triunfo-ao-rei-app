#!/bin/bash
set -e

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
BOLD='\033[1m'
NC='\033[0m'

print_header() { echo -e "\n${BOLD}${CYAN}══════════════════════════════════${NC}"; echo -e "${BOLD}${CYAN}  $1${NC}"; echo -e "${BOLD}${CYAN}══════════════════════════════════${NC}"; }
print_info()    { echo -e "${BLUE}ℹ️  $1${NC}"; }
print_success() { echo -e "${GREEN}✅ $1${NC}"; }
print_error()   { echo -e "${RED}❌ $1${NC}"; }
print_warning() { echo -e "${YELLOW}⚠️  $1${NC}"; }

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
COMPLETED_STEPS=(); SKIPPED_STEPS=(); FAILED_STEP=0
START_STEP="${START_STEP:-1}"

check_prerequisites() {
    print_header "Verificando Pre-requisitos"
    local missing=0
    for cmd in git node npm gh gcloud; do
        if ! command -v "$cmd" >/dev/null 2>&1; then
            print_error "$cmd nao encontrado"
            missing=1
        else
            print_success "$cmd: $(command -v "$cmd")"
        fi
    done
    [ $missing -eq 1 ] && { print_error "Instale os pre-requisitos antes de continuar."; exit 1; }
}

run_step() {
    local num="$1" name="$2" script="$3"
    print_header "Passo $num: $name"
    if bash "$script"; then
        print_success "Passo $num concluido: $name"
        COMPLETED_STEPS+=("$num: $name")
        return 0
    else
        print_error "Passo $num falhou: $name"
        FAILED_STEP="$num"
        return 1
    fi
}

handle_failure() {
    local num="$1" name="$2"
    echo ""; print_info "Opcoes: 1) Retry  2) Pular  3) Abortar"
    read -p "Escolha (1/2/3): " choice
    case "$choice" in
        1) return 1 ;;
        2) SKIPPED_STEPS+=("$num: $name"); return 0 ;;
        3) exit 1 ;;
    esac
}

main() {
    echo -e "${BOLD}${CYAN}╔══════════════════════════════════╗${NC}"
    echo -e "${BOLD}${CYAN}║  pdv-triunfo-ao-rei-app - Setup Completo  ║${NC}"
    echo -e "${BOLD}${CYAN}╚══════════════════════════════════╝${NC}"

    check_prerequisites
    echo ""; read -p "Iniciar setup? (s/N): " CONFIRM
    [[ ! "$CONFIRM" =~ ^[sS]$ ]] && exit 0

    for step_info in "1:Codigo e Repositorio:$SCRIPT_DIR/setup/setup-code.sh" \
                     "2:Infraestrutura GCP:$SCRIPT_DIR/setup/setup-gcp.sh" \
                     "3:Pipeline CI/CD:$SCRIPT_DIR/setup/setup-git-pipeline.sh"; do
        IFS=':' read -r num name script <<< "$step_info"
        [ "$START_STEP" -gt "$num" ] && { SKIPPED_STEPS+=("$num: $name"); continue; }
        while true; do
            run_step "$num" "$name" "$script" && break
            handle_failure "$num" "$name" && break
        done
    done

    print_header "Setup Concluido!"
    for s in "${COMPLETED_STEPS[@]}"; do echo "  ✅ $s"; done
    echo ""; print_success "pdv-triunfo-ao-rei-app pronto! Execute: npm run dev"
}

main "$@"