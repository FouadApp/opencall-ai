.PHONY: install test lint format typecheck check up down
install:
	poetry install
test:
	poetry run pytest
lint:
	poetry run ruff check .
format:
	poetry run ruff format .
typecheck:
	poetry run mypy apps/api/src packages/agent-runtime/src
check: lint typecheck test
up:
	docker compose up --build
down:
	docker compose down