#!/usr/bin/env bash
set -euo pipefail

# Installs Docker and Compose on Amazon Linux / Ubuntu hosts.
install_docker() {
  if ! command -v docker >/dev/null 2>&1; then
    curl -fsSL https://get.docker.com | sh
    sudo usermod -aG docker "$USER"
  fi

  if ! command -v docker-compose >/dev/null 2>&1; then
    sudo curl -L "https://github.com/docker/compose/releases/download/v2.27.1/docker-compose-$(uname -s)-$(uname -m)" \
      -o /usr/local/bin/docker-compose
    sudo chmod +x /usr/local/bin/docker-compose
  fi
}

# Bootstraps the application on a fresh instance.
bootstrap_app() {
  git clone https://github.com/performo-tech/performo.git
  cd performo
  cp .env.example .env
  docker-compose pull
  docker-compose up -d --build
}

install_docker
bootstrap_app

