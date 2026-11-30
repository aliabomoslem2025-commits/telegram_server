# Layer 234 hosted build gates

Workflow: `.github/workflows/layer234.yml`. A push changing the workflow runs only read-only review/inventory. In Actions select `Layer 234 build gates`, Run workflow, stage `audit` only after reviewing the pinned upstream code/inventory and explicitly approving security review. The audit artifact contains `policy.audit.json` and `policy.next.json`. Review all new obligations individually; preserve retained resolutions; commit the reviewed complete policy at `review/layer234-policy.json`. Only then select `generate` with explicit approval. The workflow runs the upstream generator and actual Go tests with networking disabled, and produces a patch if tests pass. Upstream historical assertions pinned to 233 need reviewed updates; failure is not bypassed. Downstream server build, G1-G4 and feature tests are separate gates. CI is a connected preparation environment, not the offline production host. No secrets are needed.

## Observed CI evidence
Run https://github.com/aliabomoslem2025-commits/telegram_server/actions/runs/46383313506 succeeded in review mode. Artifact `layer234-46383313506-evidence`, ID 15358988427. Inspect its inventory before approving audit mode. Review mode does not compile or launch upstream code.

Review mode also performs Go setup, locked module acquisition/verification for both codec and server, and an isolated project-owned Go test. This is infrastructure verification, not upstream build or security approval. Inspect evidence/go-version.txt, module-verify files and offline-probe.log.

`go mod download all` can add missing transitive sums to an upstream lock. Require immutable go.mod and unchanged existing go.sum entries; save additions and verified complete go.sum in evidence. New sums are acquired through the public Go checksum database before offline execution; the local checker is structural, not a cryptographic verifier. Review and pin additions before release.

## Hosted Go preflight evidence
2026-11-30: run 46384273496 / job 141730577845. Verified logs: Go 1.27.0 linux/amd64, both module verification steps 'all modules verified', 8+10+7+6 JS fixtures passed, TestIsolatedNetwork PASS (non-root, loopback-only interfaces), artifact 15360610311 (657230 bytes). Source/dependency preparation and project-owned offline test passed. Upstream import/generation intentionally skipped. No server build, handshake or feature verified.
Run: https://github.com/aliabomoslem2025-commits/telegram_server/actions/runs/46384273496
