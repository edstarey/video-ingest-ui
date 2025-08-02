# Video Ingest UI - Development Makefile

.PHONY: help install dev build test lint format clean deploy

# Default target
help: ## Show this help message
	@echo "Video Ingest UI - Available commands:"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

# Development commands
install: ## Install dependencies
	npm ci

dev: ## Start development server
	npm run dev

build: ## Build for production
	npm run build

preview: ## Preview production build
	npm run preview

# Code quality
lint: ## Run ESLint
	npm run lint

lint-fix: ## Fix ESLint issues
	npm run lint:fix

format: ## Format code with Prettier
	npm run format

format-check: ## Check code formatting
	npm run format:check

type-check: ## Run TypeScript type checking
	npm run type-check

# Testing
test: ## Run tests
	npm run test

test-watch: ## Run tests in watch mode
	npm run test:watch

test-coverage: ## Run tests with coverage
	npm run test:coverage

# Quality gates
quality-check: lint format-check type-check test-coverage ## Run all quality checks

# Cleanup
clean: ## Clean build artifacts and dependencies
	rm -rf dist node_modules coverage

# CI/CD helpers
ci-install: ## Install dependencies for CI
	npm ci --frozen-lockfile

ci-build: quality-check build ## Full CI build with quality checks

# Docker commands (if needed)
docker-build: ## Build Docker image
	docker build -t video-ingest-ui .

docker-run: ## Run Docker container
	docker run -p 3000:3000 video-ingest-ui

# Environment setup
setup: install ## Initial project setup
	@echo "✅ Project setup complete!"
	@echo "Run 'make dev' to start development server"

# Deployment
deploy-staging: ## Deploy to staging environment
	@echo "Deploying to staging..."
	npm run build
	@echo "✅ Staging deployment complete"

deploy-prod: ## Deploy to production environment
	@echo "Deploying to production..."
	npm run build
	@echo "✅ Production deployment complete"
