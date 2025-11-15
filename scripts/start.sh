#!/bin/bash
set -e

# Stop containers
docker compose stop web

# Rebuild images  
docker compose build

# Stop containers
docker compose down || true

# Run database migrations
docker compose up -d postgres --wait
docker compose run --rm db-migrator

# Start containers
docker compose up -d
