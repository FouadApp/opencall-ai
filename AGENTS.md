# Agent instructions

- Keep domain/application logic independent from FastAPI, SQLAlchemy, Redis and provider SDKs.
- Use ports/adapters and dependency inversion; avoid circular imports and oversized modules.
- PydanticAI is the agent execution framework. Do not build a competing agent loop.
- Published assistant versions are immutable; executions pin a version.
- Scope every tenant-owned query by the authenticated organization. Never trust a client-supplied tenant ID.
- Keep secrets out of source, logs, API responses and assistant configuration.
- Type public Python APIs, validate external input with Pydantic, and test behavior and security boundaries.
- Use structured logs; update docs and ADRs for material architecture changes.
- Use Conventional Commits: feat, fix, docs, refactor, test, chore, ci, build, perf, security.