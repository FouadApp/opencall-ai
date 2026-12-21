# Contributing

Thanks for helping build OpenCall AI.

## Development
Requirements: Python 3.11+, Poetry 2.x, Node.js 20+, pnpm and Docker Compose.
Copy `.env.example` to `.env`; run `docker compose up --build`.
Run Python checks with `make check`; run frontend checks from `apps/web`.

## Pull requests
Keep changes focused; explain motivation; add tests and docs; include migration notes; ensure lint, type checks and tests pass. Never commit secrets, credentials or production data.

Use Conventional Commits, e.g. `feat(runtime): add agent executor`.