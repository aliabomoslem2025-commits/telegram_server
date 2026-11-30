# Decisions

- Candidate S1: OwpenGram, pinned commit fd717289860a1076133436e1bcb1adc49d04100f. Upstream README claims canonical layer 232, profiles 225–232; go.mod declares Go 1.25.0 and owpengram-td v1.7.0. Claims are not test evidence.
- S2 Teamgram remains fallback; no strategy confirmed.
- Target Android repository: aliabomoslem2025-commits/telegram-app (empty on inspection). No layer assigned until actual client source and schema are matched.
- Defaults: localhost:2398, Tier 2, 500 users, 4 vCPU/8 GB RAM assumed, local dev login only, no FCM credentials. No product branding chosen.
- Runtime must be isolated; no public fixed code, no upstream installer, no automatic updates, no host package installation without approval. No external runtime dependency enabled by default. Internet-connected reference acquisition is separate from offline runtime.
- Main-only delivery follows operator preference; no force pushes. Build gates not waived.

| Gate | Status | Evidence |
|---|---|---|
| G1 build/tests | UNTESTED | No Go 1.25 runtime or dependency cache verified |
| G2 TCP | UNTESTED | No Docker runtime |
| G3 handshake/config | UNTESTED | No running service |
| G4 two accounts/restart | UNTESTED | No running service/client |

## 2026-11-30 compatibility decision
Official Android reference 13.3.1 is Layer 234. TDLib commit fb93d53452290a7d3baa471e0e527e2a81e3411d also declares 234. Actual target repo empty; provisional development layer 234, final pin pending client import and matching TL schema. S1 candidate declares maximum 232. Do NOT fake compatibility or lower the client layer constant. Review generator and exact wire profiles; regenerate with a dedicated upgrade task and verify changed constructors, including core dialogs and updates. No G1–G4 gate passed.

- T1.2: retain TDLib 234 as reference, not a certified codec. Generator uses Desktop schema; desktop dev commit c73cc479c9fb6cb5ac2102933aebb97f5561af50 declares 234. Protocol library main manifest at 39b2c3e0f5c40cc711a4ceeac8c24dca34caaca7 declares 233, not 234. No dependency upgrade or execution authorized by this finding.

- Desktop layer 234 schema is preferred as generator input: exact match to all Android test-schema declarations (878 methods, 1757 constructors) after normalizing generic declarations. TDLib remains reference only. Source locks in refs/tl/layer234-lock.json. No claim about private Android runtime overlays or generated wire behavior.

- Opengram added as a separately pinned reference (not OwpenGram, no base replacement). No recognized upstream license; keep source as submodule until redistribution/integration rights are confirmed. Layer 234 target unchanged.
