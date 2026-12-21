# ADR 0001: Use PydanticAI as the agent execution framework

- Status: Accepted
- Date: 2026-12-21

## Context
The platform needs typed agent execution, tool integration and model-provider flexibility without maintaining a proprietary agent framework.

## Decision
Use PydanticAI as the execution framework. OpenCall AI owns product-level orchestration (assistant lifecycle, tenant policy, approvals, persistence and channel routing), not a competing agent loop.

## Consequences
- Runtime adapters and tests must follow the supported PydanticAI API.
- Provider-specific details stay behind configuration and adapters.
- Product orchestration remains separate from agent execution.