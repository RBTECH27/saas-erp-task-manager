# =========================
# BASE IMAGE
# =========================
FROM python:3.11-slim

# =========================
# WORKING DIRECTORY
# =========================
WORKDIR /app

# =========================
# DEPENDENCIES INSTALLATION
# =========================
# Copy only requirements first (better Docker cache usage)
COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

# =========================
# APPLICATION CODE
# =========================
COPY . .

# =========================
# APPLICATION CONFIGURATION
# =========================
EXPOSE 8000

# =========================
# START COMMAND
# =========================
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]