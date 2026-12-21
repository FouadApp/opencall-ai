from fastapi import FastAPI

from opencall_api.routes.health import router as health_router

app = FastAPI(
    title="OpenCall AI API",
    version="0.1.0",
    description="API for the OpenCall AI multi-channel agent platform.",
)
app.include_router(health_router, prefix="/api/v1")


@app.get("/", tags=["meta"])
async def root() -> dict[str, str]:
    return {"name": "OpenCall AI", "docs": "/docs", "health": "/api/v1/health"}