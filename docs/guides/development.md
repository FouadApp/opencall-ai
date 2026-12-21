# Development guide

## Prerequisites
Python 3.11+, Poetry 2.x, Node.js 20+ and Docker Compose.

## Local services
Copy `.env.example` to `.env`, then run:

```bash
docker compose up --build
```

API: http://localhost:8000  
OpenAPI: http://localhost:8000/docs  
Web: http://localhost:3000

## Python workflow

```bash
poetry install
make check
```

## Frontend workflow

```bash
cd apps/web
corepack enable
pnpm install
pnpm dev
```

Use Conventional Commits, small modules, explicit interfaces, type annotations, tests for behavior, and ADRs for material architecture decisions. Never commit local environment files or secrets.