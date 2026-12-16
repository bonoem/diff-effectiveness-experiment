FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir Flask>=3.0.0 gunicorn>=22.0.0

COPY app.py scenarios.py ./
COPY templates/ ./templates/
COPY static/ ./static/

RUN mkdir -p /app/data
ENV PORT=8080
EXPOSE 8080

CMD ["gunicorn", "--bind", "0.0.0.0:8080", "--workers", "1", "--threads", "4", "app:app"]
