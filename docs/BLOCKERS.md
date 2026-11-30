# Blockers

## B-001 — execution environment
Task: T0.2/T0.3. Observed Go 1.23.2, Docker CLI absent, git ls-remote failed `Could not resolve host: github.com`. Connector can read upstream metadata but cannot execute a Go build or launch Docker. Full three attempts not made; no gate failed or passed. Need isolated build host with Go 1.25+ and pinned dependencies/images or offline caches. Safe default: do not execute upstream.

## B-002 — target client
Task: T1.1. GitHub telegram-app branches returned `[]`. Need actual Android source imported to main. Safe default: do not guess TL layer or alter client crypto.

## B-003 — deployment security
Task: T2.1. Selected upstream files inspected; full review, dependency scan and operator approval not completed. Safe default: no startup, no public port, no default credentials.

## B-004 — Layer 234 compatibility
Official Android declares 234; pinned server README declares 225–232. Compared Android 232 and 234: 19 new methods, 3 changed methods, 37 new constructors, 20 changed constructors. This is not a handshake failure; it is a static incompatibility. Need generated codecs and exact profile upgrade, with integration tests. Safe default: no fake profile, no launch against mismatched client.

B-004 update: candidate schema acquired; generator main supports canonical 233 per manifest. Actual 234 code generation and test execution remain blocked by unavailable Go 1.25+ / network and isolated runtime. Client repo still empty.

B-004 update: exact desktop/Android schema compatibility established. Codec generator still at 233 in candidate checkout; pinned server at 232. No generation or server build performed.

B-004 update: environment rechecked: go version go1.23.2 linux/amd64; docker absent; git ls-remote https://github.com/owpengram/owpengram-td.git HEAD returned Could not resolve host: github.com. Connector reads source but cannot execute upstream build. Three capability checks, no actual generation attempts. Need isolated host with compatible Go toolchain, cached dependencies and reviewed upstream checkouts; safe default no launch or claim of support.

B-001 update 2026-11-30: hosted CI source acquisition and project-owned verifier execution PASS (run 46383313506). Local runtime limitation remains; hosted Go setup and actual generator execution not yet attempted. B-002 client repo remains empty. B-003 full human security review remains open; static inventory artifact produced, not approval. B-004 policy audit, reviewed obligations, generated Go codec, downstream build and real client still pending.

B-001 update: hosted Go toolchain, module acquisition and isolated project-owned Go test verified. Local runtime remains limited; review gate and manual audit dispatch remain outstanding. B-003 review is not complete. B-004 actual codec generation still unexecuted. B-002 client repo still empty.
