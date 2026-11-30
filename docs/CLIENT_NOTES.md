# Client notes

Target: https://github.com/aliabomoslem2025-commits/telegram-app (Android).
Branch listing was empty on 2026-11-30. Version, TL layer, DC configuration, RSA trust, API ID/hash, transport and push receiver remain UNKNOWN. Do not assume the upstream layer matches.

## Official Android reference, 2026-11-30
Commit: 5fc363df8fdccbe9bf636a4be1a958c2832f3cd5; gradle.properties: version 13.3.1, build 7346. TLRPC.java explicitly declares LAYER=234. Java ConnectionsManager.java:275 passes this constant to native initialization; native ConnectionsManager.cpp:3308 uses currentLayer in invokeWithLayer.
- Native ConnectionsManager.cpp:1836 initDatacenters(): production DCs 1–5, test DCs 1–3; both contain public IPv4 and IPv6 bootstrap addresses. Private deployment must replace both paths and review cached/dynamic DC options and DNS fallback.
- Handshake.cpp:367/377 selects embedded RSA public keys per environment; CDN trust path is separate. Replace trust anchors only, never change DH/RSA/MTProto validation.
- Connection.cpp:450–479 chooses EF default, DD or TLS depending on secret. Obfuscated framing path around line 527. Verify each required transport with actual client.
- BuildVars.java:29–30 APP_ID and APP_HASH; use project-owned values, not upstream credentials.
- LoginActivity.java:3198 sendCode, 5109 signIn, 8546 signUp, 5883 checkPassword; resendCode at 1736. Push integration not fully reviewed.
- Android test schemas: TMessagesProj_AppTests/tlscheme/232.json and 234.json, inspected at same commit. See ANDROID_SCHEMA_DELTA.md.
These facts apply to the official reference only; target repository is still empty.
