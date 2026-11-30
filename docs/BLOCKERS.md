# Blockers

## B-001 — execution environment
Task: T0.2/T0.3. Observed Go 1.23.2, Docker CLI absent, git ls-remote failed `Could not resolve host: github.com`. Connector can read upstream metadata but cannot execute a Go build or launch Docker. Full three attempts not made; no gate failed or passed. Need isolated build host with Go 1.25+ and pinned dependencies/images or offline caches. Safe default: do not execute upstream.

## B-002 — target client
Task: T1.1. GitHub telegram-app branches returned `[]`. Need actual Android source imported to main. Safe default: do not guess TL layer or alter client crypto.

## B-003 — deployment security
Task: T2.1. Selected upstream files inspected; full review, dependency scan and operator approval not completed. Safe default: no startup, no public port, no default credentials.
