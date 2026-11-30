#!/usr/bin/env bash
set -u
missing=0
for tool in go docker git openssl python3 jq curl ffmpeg; do
  if ! command -v "$tool" >/dev/null; then
    echo "MISSING $tool"; missing=1; continue
  fi
  case "$tool" in
    go) GOTOOLCHAIN=local go version || missing=1 ;;
    docker) docker --version && docker compose version || missing=1 ;;
    openssl) openssl version || missing=1 ;;
    ffmpeg) ffmpeg -version | head -n 1 ;;
    *) "$tool" --version | head -n 1 ;;
  esac
done
exit "$missing"
