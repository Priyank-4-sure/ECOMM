.PHONY: help install dev backend frontend test lint format clean docker-build docker-up docker-down

help:
	@echo "Available commands:"
	@echo "  make install       - Install all dependencies"
	@echo "  make dev           - Start development servers (requires 2 terminals)"
	@echo "  make backend       - Start backend only"
	@echo "  make frontend      - Start frontend only"
	@echo "  make test          - Run all tests"
	@echo "  make test-backend  - Run backend tests"
	@echo "  make test-frontend - Run frontend tests"
	@echo "  make lint          - Run linters"
	@echo "  make format        - Format code"
	@echo "  make clean         - Clean up generated files"
	@echo "  make docker-build  - Build Docker images"
	@echo "  make docker-up     - Start Docker containers"
	@echo "  make docker-down   - Stop Docker containers"

install:
	python -m venv venv
	./venv/Scripts/pip install -r backend/requirements.txt
	cd frontend && npm install

backend:
	python backend/run.py

frontend:
	cd frontend && npm run dev

dev:
	@echo "Starting backend... (in a separate terminal, run: make backend)"
	@echo "Then run: make frontend"

test: test-backend test-frontend

test-backend:
	python -m pytest backend/tests -v

test-frontend:
	cd frontend && npm run test

lint:
	cd frontend && npm run lint
	python -m flake8 backend/app
	python -m black --check backend/app

format:
	cd frontend && npm run format
	python -m black backend/app

clean:
	find . -type d -name __pycache__ -exec rm -rf {} + 2>/dev/null || true
	find . -type d -name .pytest_cache -exec rm -rf {} + 2>/dev/null || true
	rm -rf backend/.coverage backend/htmlcov
	rm -rf frontend/dist frontend/.vite
	find . -name "*.pyc" -delete

docker-build:
	docker-compose build

docker-up:
	docker-compose up -d

docker-down:
	docker-compose down

docker-logs:
	docker-compose logs -f

# Development helpers
db-reset:
	rm -f db.sqlite3
	@echo "Database reset. Restart backend to reseed."

db-shell:
	python -c "from backend.app.database import SessionLocal; db = SessionLocal(); print('Database session available as db')"

requirements-freeze:
	pip freeze > backend/requirements.txt

npm-update:
	cd frontend && npm update
