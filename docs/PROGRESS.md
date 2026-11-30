# PROGRESS

Current phase: P0 bootstrap; T0.1 repository structure; T0.2 tool inspection partial.
Strategy: S1 candidate, NOT confirmed.
Pinned layer: pending Android source.
Base candidate: fd717289860a1076133436e1bcb1adc49d04100f
Last session: reviewed selected upstream files via GitHub; no upstream code executed.
Next: T0.3 reference bundle; T1.1 client inspection; T1.2 exact schema pin; T1.3 base reconnaissance. Full T2.1 review before executing upstream code.
Open problems: B-001, B-002, B-003. All G1-G4 untested.

## 2026-11-30 — T1.1 / T1.2 reconnaissance (PARTIAL)
Read official Android source, examined exact version and layer, native bootstrap, RSA, transport and login entrypoints. Compared two original Android schemas. Added schema diff tool; 8 synthetic checks executed successfully in JS runtime and live schema counts confirmed. Node CLI wrapper and Go runtime not executed. Target source and final TL pin remain blocked.
Next: obtain actual Android checkout; complete T0.3 and pin TL; review generator/profile upgrade and full T2.1 security review. See B-004.

## T1.2 — candidate reference acquisition (PARTIAL)
TDLib 234 schema and license saved, 878 Android method IDs and 1756 constructor IDs verified by JS comparison; 883 unchecked RPCs inventoried. Full wire layout, actual target checkout, generator build and runtime gates remain pending. Next: review Layer 233 generator and import exact desktop Layer 234 with policy audit in isolated Go environment.

## T1.2 — exact source compatibility check
Added strict verifier for desktop TL vs Android schema. 10 fixture checks and full live reference comparison passed in JS runtime: 878 methods, 1757 constructors, exact IDs, ordered fields, types and results. Generic wrapper and vector JSON omissions are explicitly normalized. CLI invocation and generator not yet run. Next: import 234 via locked generator and review policy obligations, then generate/test.

## T1.3 — offline generator import runner (PARTIAL)
Added isolated Docker import/policy audit runner based on upstream documented gotdgen flags. Requires reviewed sources, clean pinned checkouts, cached image ID and prepopulated module cache. It intentionally stops before policy promotion and generation. Docker unavailable here; runtime not tested. No server build or launch. Do not mark T1.3 done.

## T1.4 — generated codec acceptance tests (PARTIAL)
Added actual Go acceptance test source for generated profile registry, exact constructor wire IDs, 24 core round-trip cases and Layer 234 topic payloads in dialogs/difference. Reviewed upstream test style and generated 233 types, and checked official 234 field declarations. Tests cannot compile before generated 234 types exist; NOT RUN. Go 1.23.2, Docker missing, and git ls-remote DNS failure were rechecked locally. No server implementation or gate was completed. Next: perform T2.1 review, acquire a reviewed offline build environment, import and audit policy, generate and run this suite.

## T2.1 — hosted build path (PARTIAL)
Added hosted GitHub Actions workflow with a read-only source acquisition/inventory mode, explicit review approval for generator execution, pinned toolchain, network-disabled import and policy audit, and generation gated by an independently reviewed policy. Seven policy guard fixtures passed in JS runtime. No upstream generation or server run yet; workflow execution must be verified. No auto-approval or auto-policy promotion.

## Hosted review run #1 — PASS (review only)
2026-11-30: GitHub Actions run 46383313506 / job 141727382176 concluded success. Logs independently inspected: 8 schema checks + 10 schema fixtures + 7 policy fixtures, exact source check {constructors:1757,methods:878}, artifact 15358988427 (508112 bytes). Source acquisition and Bash syntax checks passed. Generator/Go setup deliberately skipped, not a G1/G3 pass. Fixed generated patch capture to include untracked generated files via git add -N on disposable checkout.

## T2.1 — toolchain and dependency preflight
Review CI now also installs pinned Go 1.27.0, downloads and verifies locked dependencies of both candidate repositories without executing upstream, rejects dependency-file changes, and compiles/runs a project-owned Go test in an unprivileged isolated network namespace. CI results pending. Upstream execution remains gated by explicit security approval.

CI run 46384048577: Go 1.27.0 setup PASS, codec go mod verify PASS, preflight blocked by additive go.sum entries from go mod download all. Added strict checksum preservation check (6 JS fixtures passed); new entries must be additive only and are recorded in evidence after public checksum database verification; go.mod still immutable. No existing sums can change. Retry pending. Not a server build.

## T2.1 — hosted environment preflight PASS
2026-11-30: run 46384273496 / job 141730577845. Verified logs: Go 1.27.0 linux/amd64, both module verification steps 'all modules verified', 8+10+7+6 JS fixtures passed, TestIsolatedNetwork PASS (non-root, loopback-only interfaces), artifact 15360610311 (657230 bytes). Source/dependency preparation and project-owned offline test passed. Upstream import/generation intentionally skipped. No server build, handshake or feature verified.

## Additional upstream reference — Opengram
Added pinned `upstream/opengram` submodule at e64a35e9480026ada35c69d3433ec740a45f1ba8 for source review. Upstream tree: 7,687 blobs, no nested gitlinks. README claims Layer 216 and .NET 9; no runtime or feature tests. OwpenGram remains the existing candidate. License review required before integrating code.
