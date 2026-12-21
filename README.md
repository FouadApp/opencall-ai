# OpenCall AI

**One platform. Every conversation. Smarter AI.**

Open-source, multi-channel AI agent platform for building, deploying and orchestrating intelligent assistants across voice, chat, messaging and business workflows. Self-hosted or cloud-ready, provider-agnostic and extensible.

OpenCall AI is a platform, not just a phone-answering bot. Web chat is the first channel; voice and other channels plug into the same agent runtime.

## Product principles

- **Provider-agnostic:** interchangeable LLM, speech, telephony and storage providers.
- **PydanticAI-first:** use PydanticAI for agent execution rather than introducing a competing agent framework.
- **Modular architecture:** domain, application, adapters and infrastructure have explicit boundaries.
- **Multi-tenant by design:** organization-scoped resources and tenant isolation.
- **API-first:** versioned HTTP APIs and typed streaming contracts.
- **Observable by default:** structured logs, traces and metrics across executions.
- **Human oversight:** policy checks and approval gates for sensitive tool actions.
- **Hybrid deployment:** self-hosted Docker Compose and cloud-ready components.

## Planned stack

| Area | Technology |
|---|---|
| API | Python, FastAPI, Pydantic |
| Agent runtime | PydanticAI |
| Web application | Next.js, React, TypeScript |
| Database | PostgreSQL, pgvector, Alembic |
| Cache / coordination | Redis |
| Object storage | S3-compatible storage / MinIO |
| Voice (optional) | LiveKit and provider adapters |
| Quality | pytest, Ruff, mypy, ESLint |
| Local deployment | Docker Compose |

## First milestone

- FastAPI API with health and readiness endpoints
- Next.js web application shell
- reusable PydanticAI runtime package
- PostgreSQL schema and migrations
- Redis and local infrastructure via Docker Compose
- CI, tests, security and contribution guidelines

## Quick start

Requirements: Docker and Docker Compose.

```bash
cp .env.example .env
docker compose up --build
```

The API is exposed at `http://localhost:8000`; API documentation is at `http://localhost:8000/docs`. The web app is exposed at `http://localhost:3000`.

## Documentation

- [Architecture](docs/architecture/overview.md)
- [Development guide](docs/guides/development.md)
- [Contributing](CONTRIBUTING.md)
- [Security policy](SECURITY.md)
- [Agent instructions](AGENTS.md)

## License

Apache License 2.0. See [LICENSE](LICENSE).
