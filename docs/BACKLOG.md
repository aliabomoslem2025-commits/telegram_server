# Backlog

- Import target Android source and pin exact layer.
- Acquire versioned protocol references and generated TL schema.
- Review all upstream outbound connections, exec calls, crypto/session code, auth defaults, telemetry, dependencies and deployment assets.
- Replace unsafe credentials and any unsupported image tags; choose maintained pinned images after review.
- Execute G1–G4 in isolated runtime, then audit every Tier 0–2 feature.
- Decide local push provider if WAN is prohibited; FCM requires external connectivity.

- T1.2: match actual target source to canonical TL schema and verify all private Android overlays.
- Dedicated layer upgrade: inspect owpengram-td generator, regenerate exact Layer 234 codec, audit changed core config/user/channel/dialog/update constructors, preserve 225–232 profiles, run codec and client tests. No handwritten constructors.

- Layer upgrade: review upstream tests that assert canonical 233, preserve their historical wire oracles, run added tests/codec/layer234_acceptance_test.go against generated 234. New getForumTopics filters (icon_emoji_id, closed) and topic-bearing updates require business-handler and sync tests, not merely successful serialization.
