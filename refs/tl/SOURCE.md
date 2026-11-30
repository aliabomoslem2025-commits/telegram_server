# Layer 234 candidate schema provenance

Source: tdlib/td @ fb93d53452290a7d3baa471e0e527e2a81e3411d, td/generate/scheme/telegram_api.tl. Version.h at the same commit declares MTPROTO_LAYER=234. Boost Software License 1.0 included. Official Android comparison: TelegramMessenger/Telegram-Android @ 5fc363df8fdccbe9bf636a4be1a958c2832f3cd5, TMessagesProj_AppTests/tlscheme/234.json.

All 878 Android method names and unsigned constructor IDs match TDLib. 1756 of 1757 Android constructor names and IDs match; Android has null absent from TDLib. TDLib has 5 additional method declarations and 6 additional constructors. Matching IDs alone does not verify field order, flags or private overlays. This is a candidate reference, not generated server code or a final target pin. Actual client repository remains empty.

Generator-specific source: telegramdesktop/tdesktop @ c73cc479c9fb6cb5ac2102933aebb97f5561af50, Telegram/SourceFiles/mtproto/scheme/api.tl declares // LAYER 234. owpengram/owpengram-td main @ 39b2c3e0f5c40cc711a4ceeac8c24dca34caaca7 manifest canonical layer 233; current pinned server dependency v1.7.0 remains unchanged. Use its reviewed layer import procedure and policy audit, not manual constructor changes.

Exact generator input provenance is locked in layer234-lock.json. Desktop schema matches Android JSON IDs, ordered fields, types and results after explicit generic-wrapper and vector normalization. Source data is fetched from the original checkouts; no GPL client implementation copied.
