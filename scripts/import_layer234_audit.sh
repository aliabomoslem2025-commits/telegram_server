#!/usr/bin/env bash
# Offline schema import and policy audit only; never starts a server.
set -Eeuo pipefail
umask 077
die() { echo "[BLOCK] $*" >&2; exit 2; }
[[ $# == 5 && "$1" == "--approved-review" ]] ||
  die "Usage: $0 --approved-review LOCAL_GO_IMAGE_ID CODEC_CHECKOUT DESKTOP_CHECKOUT MODULE_CACHE"
[[ "$(id -u)" != 0 ]] || die "Run as a non-root user"
image="$2"
[[ "$image" =~ ^sha256:[a-f0-9]{64}$ ]] || die "Require an exact local image ID"
command -v docker >/dev/null || die "Docker is required"
docker image inspect "$image" >/dev/null || die "Image is not cached locally"
for dir in "$3" "$4" "$5"; do
  [[ -d "$dir" ]] || die "Missing directory: $dir"
done
codec="$(cd "$3" && pwd -P)"
desktop="$(cd "$4" && pwd -P)"
cache="$(cd "$5" && pwd -P)"
for dir in "$codec" "$desktop" "$cache"; do
  [[ "$dir" != / && "$dir" != *','* && "$dir" != *'"'* ]] || die "Unsafe bind path"
done
[[ "$codec" != "$desktop" && "$codec" != "$cache" && "$desktop" != "$cache" ]] || die "Directories must be separate"
# The codec checkout is disposable and writable; desktop source is read-only.
docker run --rm --pull=never --network none --cap-drop ALL \
  --security-opt no-new-privileges --read-only --pids-limit 512 \
  --user "$(id -u):$(id -g)" --tmpfs /tmp:rw,nosuid,nodev,mode=1777 \
  --mount "type=bind,src=$codec,dst=/codec" \
  --mount "type=bind,src=$desktop,dst=/desktop,readonly" \
  --mount "type=bind,src=$cache,dst=/gomod" \
  -e HOME=/tmp -e GOCACHE=/tmp/gocache -e GOMODCACHE=/gomod \
  -e GOTOOLCHAIN=local -e GOPROXY=off -e GOWORK=off -e GOFLAGS=-mod=readonly \
  --entrypoint /bin/sh "$image" -eu -c '
    test "$(git -C /codec rev-parse HEAD)" = 39b2c3e0f5c40cc711a4ceeac8c24dca34caaca7
    test "$(git -C /desktop rev-parse HEAD)" = c73cc479c9fb6cb5ac2102933aebb97f5561af50
    test -z "$(git -C /codec status --porcelain)"
    test -z "$(git -C /desktop status --porcelain)"
    schema=Telegram/SourceFiles/mtproto/scheme/api.tl
    test "$(git -C /desktop hash-object "$schema")" = b9c404bb5d20379226a79b10d2c6900a2d074e9a
    grep -Eq "^//[[:space:]]*LAYER[[:space:]]+234[[:space:]]*$" "/desktop/$schema"
    cd /codec
    go version
    go mod verify
    go run ./cmd/gotdgen --schema-manifest _schema/layers/manifest.json \
      --schema-import "/desktop/$schema" \
      --schema-import-git-dir /desktop \
      --schema-import-commit c73cc479c9fb6cb5ac2102933aebb97f5561af50 \
      --schema-import-blob b9c404bb5d20379226a79b10d2c6900a2d074e9a
    go run ./cmd/gotdgen --schema-manifest _schema/layers/manifest.json \
      --layer-policy _schema/layers/policy.json \
      --layer-policy-audit _schema/layers/policy.audit.json \
      --layer-policy-merge _schema/layers/policy.next.json
    git diff --check
    git status --short
  '
echo "[AUDIT ONLY] Review policy.audit.json and policy.next.json before code generation."
echo "[AUDIT ONLY] No policy promoted, no codec generated, no server started."
