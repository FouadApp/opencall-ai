FROM python:3.11-slim
WORKDIR /app
RUN pip install --no-cache-dir poetry==2.1.2
COPY pyproject.toml README.md ./
COPY apps/api ./apps/api
COPY packages/agent-runtime ./packages/agent-runtime
RUN poetry config virtualenvs.create false && poetry install --only main --no-root
ENV PYTHONPATH="/app/apps/api/src:/app/packages/agent-runtime/src"
EXPOSE 8000
CMD ["uvicorn", "opencall_api.main:app", "--host", "0.0.0.0", "--port", "8000"]