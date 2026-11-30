# Independent MTProto server

**Status: bootstrap only.** No server build, handshake, login or feature has passed acceptance.

Target: Android client `aliabomoslem2025-commits/telegram-app`; Tier 2; isolated localhost development. S1 candidate: Apache-2.0 OwpenGram, pinned at `fd717289860a1076133436e1bcb1adc49d04100f` as `upstream/owpengram`. The submodule is a source reference, not a vendored copy or running service.

## Acquire source (connected preparation machine only)

```sh
git clone https://github.com/aliabomoslem2025-commits/telegram_server.git
cd telegram_server
git submodule update --init -- upstream/owpengram
test "$(git -C upstream/owpengram rev-parse HEAD)" = fd717289860a1076133436e1bcb1adc49d04100f
bash scripts/check_tools.sh
```

This does not execute upstream code or install software. Do not use the production/offline host for downloads. Transfer the reviewed source and pinned dependency/image cache separately.

## Protocol reference acquisition

TDLib master at `fb93d53452290a7d3baa471e0e527e2a81e3411d` declares layer **234**; this is NOT the pinned target layer and exceeds the S1 candidate's claimed maximum of 232.

```sh
TDLIB_REF=fb93d53452290a7d3baa471e0e527e2a81e3411d bash scripts/fetch_refs.sh
```

Match the actual Android schema before generation. Never substitute an incompatible schema.

## Safety and next tasks

Read `docs/PROGRESS.md`, `docs/BLOCKERS.md`, and `docs/BASE_REVIEW.md`. Complete the full read-only review, identify the client layer, and obtain a reviewed isolated Go 1.25+ / Docker build environment before running the base. Do not execute upstream launchers or installers. All G1–G4 gates remain untested. No public deployment or fixed-code public login is permitted.

This project is independent and not affiliated with Telegram. Product name and artwork remain undecided.
