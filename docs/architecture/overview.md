# Architecture overview

OpenCall AI is a modular, API-first platform for assistants across web chat, voice, messaging, email and business workflows.

## Logical layers
1. **Channels:** normalize inbound events from web chat, voice and messaging.
2. **API and security:** authentication, RBAC, tenant context, rate limits and versioned contracts.
3. **Application services:** assistant publishing, conversations, knowledge, integrations, approvals and usage.
4. **Agent runtime:** PydanticAI execution, model selection, tools, retrieval, memory and policy enforcement.
5. **Infrastructure adapters:** PostgreSQL/pgvector, Redis, object storage and external providers.
6. **Observability:** structured logs, metrics and distributed traces.

## Execution lifecycle
Load the immutable published assistant version → construct context → load conversation history and permitted memory → retrieve knowledge → execute the PydanticAI agent → authorize and execute tool calls (requesting human approval when required) → persist messages and execution metadata → stream typed events to the channel.

## Important boundaries
- Domain rules must not depend on FastAPI or provider SDKs.
- Provider integrations implement internal ports.
- A tool definition (capability/schema) is distinct from a tenant's tool connection (credentials/configuration).
- Secrets are referenced, never embedded in assistant configuration or returned by APIs.
- Voice media uses a dedicated realtime gateway; do not proxy continuous audio through ordinary REST endpoints.
- Published assistant versions are immutable and every execution pins one version.
- Tenant isolation is enforced in application queries and reinforced with PostgreSQL row-level security as the data model matures.

## Initial implementation status
The first milestone establishes API and runtime package boundaries plus local infrastructure. Authentication, tenant-aware persistence, publishing, streaming, knowledge retrieval and voice adapters are planned, not yet implemented.