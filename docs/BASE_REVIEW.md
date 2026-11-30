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
