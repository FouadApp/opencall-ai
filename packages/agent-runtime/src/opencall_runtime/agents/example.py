"""Minimal PydanticAI agent factory."""

from pydantic_ai import Agent


def build_assistant(model: str) -> Agent[None, str]:
    """Build a simple assistant using the configured PydanticAI model."""
    return Agent(
        model,
        instructions=(
            "You are an assistant running on OpenCall AI. "
            "Be helpful, concise, and never claim to have performed actions you did not perform."
        ),
    )