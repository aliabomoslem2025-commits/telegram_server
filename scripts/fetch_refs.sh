#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p refs/docs refs/tl
: > refs/MISSING.txt
fetch() {
  local url="$1" out="$2" tmp
  tmp="$(mktemp "${out}.XXXXXX")"
  if curl --fail --silent --show-error --location --proto '=https' --proto-redir '=https' --connect-timeout 10 --max-time 120 "$url" -o "$tmp" && test -s "$tmp"; then
    mv "$tmp" "$out"
  else
    rm -f "$tmp"
    printf '%s\n' "$url" >> refs/MISSING.txt
  fi
}
for p in mtproto/description mtproto/auth_key mtproto/mtproto-transports mtproto/transports mtproto/service_messages mtproto/service_messages_about_messages mtproto/TL mtproto/serialize mtproto/security_guidelines api/invoking api/layers api/updates api/files api/channel api/end-to-end api/srp api/auth api/errors api/config api/datacenter api/peers api/entities api/file-references api/push-updates api/forum api/reactions api/poll api/scheduled-messages api/passkeys api/bots api/stories api/calls api/group-calls api/rights api/takeout; do
  fetch "https://core.telegram.org/$p.md" "refs/docs/${p//\//_}.md"
done
for f in errors config; do fetch "https://core.telegram.org/api/$f.json" "refs/docs/$f.json"; done
# Only immutable TDLib source is accepted. Candidate schema is never a pinned target schema.
if [[ ! "${TDLIB_REF:-}" =~ ^[0-9a-f]{40}$ ]]; then
  echo 'Set TDLIB_REF to an independently verified 40-character commit SHA.' >&2
  exit 2
fi
base="https://raw.githubusercontent.com/tdlib/td/$TDLIB_REF/td"
for f in telegram_api.tl mtproto_api.tl secret_api.tl; do fetch "$base/generate/scheme/$f" "refs/tl/candidate-$f"; done
fetch "$base/telegram/Version.h" refs/tl/candidate-Version.h
printf '%s\n' "$TDLIB_REF" > refs/tl/TDLIB_REF
grep MTPROTO_LAYER refs/tl/candidate-Version.h || true
if [[ -s refs/MISSING.txt ]]; then cat refs/MISSING.txt >&2; exit 1; fi
