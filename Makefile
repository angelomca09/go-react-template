.PHONY: help dev prod build clean logs test

# Default target
help:
	@echo "Available commands:"
	@echo "  dev      - Start development environment"
	@echo "  prod     - Start production environment"
	@echo "  build    - Build all containers"
	@echo "  clean    - Clean up containers and images"
	@echo "  logs     - Show logs from all services"
	@echo "  test     - Run tests"
	@echo "  stop     - Stop all services"

# Development environment
dev:
	docker-compose up --build

dev-d:
	docker-compose up --build -d

# Production environment
prod:
	docker-compose -f docker-compose.prod.yml up --build -d

# Build containers
build:
	docker-compose build

build-prod:
	docker-compose -f docker-compose.prod.yml build

# Stop services
stop:
	docker-compose down

stop-prod:
	docker-compose -f docker-compose.prod.yml down

# Clean up
clean:
	docker-compose down --rmi all --volumes --remove-orphans
	docker system prune -f

# Show logs
logs:
	docker-compose logs -f

logs-backend:
	docker-compose logs -f backend

logs-frontend:
	docker-compose logs -f frontend

# Test endpoints
test:
	@echo "Testing backend health endpoint..."
	@curl -s http://localhost:8080/api/health | jq '.' || echo "Backend not responding"
	@echo "\nTesting backend hello endpoint..."
	@curl -s http://localhost:8080/api/hello | jq '.' || echo "Backend not responding"

# Setup
setup:
	cp .env.example .env
	@echo "Environment file created. Please edit .env as needed."

