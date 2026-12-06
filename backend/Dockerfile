FROM ghcr.io/astral-sh/uv:python3.12-bookworm-slim

WORKDIR /app

# Copier les fichiers de dépendances uv
COPY pyproject.toml uv.lock ./

# Installer les dépendances dans l'environnement virtuel du conteneur
RUN uv sync --frozen --no-dev

# Copier le code applicatif
COPY app ./app

EXPOSE 8080

CMD ["sh", "-c", "uv run uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8080}"]

