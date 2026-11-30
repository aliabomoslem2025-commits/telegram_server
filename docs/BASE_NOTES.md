# Base notes

Candidate: https://github.com/owpengram/owpengram-server at fd717289860a1076133436e1bcb1adc49d04100f.
Read README.md, go.mod, .env.example and deploy/docker-compose.yml in GitHub (selected sections). README declares a Go binary and layers 225–232. go.mod declares Go 1.25.0, protocol dependency owpengram-td v1.7.0. Compose uses PostgreSQL 17, S3/MinIO; verify full current dependencies rather than assuming Redis is required. Suggested build/test from task spec, not executed: `go build -o bin/gramsrv ./cmd/telesrv`; `go test ./...`.

Observed execution tools: Go 1.23.2, git 2.47.3, OpenSSL 3.5.5, Python 3.13.5, jq 1.7, curl 8.10.1, ffmpeg 7.1.5. Docker unavailable; GitHub DNS failed. No server build/test attempted. Full repository review pending.
