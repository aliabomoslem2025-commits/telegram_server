# Preliminary base security review — NOT APPROVED FOR EXECUTION

Scope: selected sections of README, go.mod, .env.example, LICENSE and deploy/docker-compose.yml at pinned S1 commit.

Findings:
- Default MTProto bind 0.0.0.0:2398; change to loopback for initial test. Same-port HTTP/WebSocket and optional built-in web UI need explicit review.
- Fixed development login code 12345 and default DB/object-store credentials are unsuitable; public dev mode prohibited.
- Webhook and SMTP configuration can create egress; keep disabled until reviewed. Translation, AI and web-link fetching require separate egress review.
- Compose references PostgreSQL 17-alpine and an archived MinIO distribution; require maintained pinned image digests and scan before use.
- Dependencies include Ethereum-related libraries and embedded PostgreSQL; review necessity and runtime download paths. Protocol library is now owpengram-td, not the fork named in the original snapshot.
- Full outbound URL inventory, exec calls, updater/launcher, migrations, secrets, admin access, cryptographic validation, dependency vulnerabilities and transitive licenses not yet audited.

Decision: do not run upstream server, launchers, tests or installers until full T2.1 review and isolated environment are ready.

## Additional source review, 2026-11-30 (not complete)
Pinned server fd717289860a1076133436e1bcb1adc49d04100f.

| Evidence | Finding | Required remediation |
|---|---|---|
| internal/config/config.go:1030,1126,1141,2023–2088 | Default listener all interfaces; fixed code and development provider; provider validation reviewed, no local-only assertion found in that function | Add fail-closed startup guard for fixed code and literal loopback bind/advertised address; production use real code delivery |
| internal/config/config.go:1076; cmd/telesrv/main.go:240–272 | pprof defaults to loopback port 6060; standalone debug listener | Disable in production; prohibit public debug bind |
| cmd/telesrv/main.go:815,1134,1153; internal/app/clienttelemetry/service.go:20–30 | Client diagnostic events are written into local database; 30-day retention configured; not evidence of outbound telemetry | Review RPC entry points, payload fields, admin access and minimization; disable collection if not needed |
| internal/embeddedpg/embeddedpg.go:100–113,154 | Embedded PostgreSQL can download runtime and invoke pg_ctl | Explicit external PostgreSQL only; no embedded runtime download or launcher on offline host |
| internal/config/config.go:1122 | Default database DSN includes sample credentials | Require provisioned secret and private network |
| internal/config/config.go:2069–2080 | Config accepts HTTP and HTTPS OTP webhook URLs | Require approved delivery endpoint, TLS for non-loopback use and restricted egress |

Read cmd/telesrv/main.go, internal/config/config.go, internal/app/auth/service.go, internal/app/clienttelemetry/service.go and internal/embeddedpg/embeddedpg.go selected sections via connector. Full transitive dependency audit and complete source review remain outstanding. No upstream program executed or approved by this report.
