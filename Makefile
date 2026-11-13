.PHONY: help up down restart build logs bash tinker migrate seed test init lazy

help: ## Show available commands
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-15s\033[0m %s\n", $$1, $$2}'

up: ## Start all Docker containers in background
	docker compose up -d

down: ## Stop all Docker containers
	docker compose down

restart: ## Restart all Docker containers
	docker compose restart

build: ## Build or rebuild Docker containers
	docker compose build

logs: ## Tail logs for all containers
	docker compose logs -f

bash: ## Open interactive shell inside app container
	docker compose exec -it -u developer app bash

tinker: ## Open Laravel Tinker REPL
	docker compose exec -it -u developer app php artisan tinker

migrate: ## Run database migrations
	docker compose exec -u developer app php artisan migrate

seed: ## Run database seeders
	docker compose exec -u developer app php artisan db:seed

test: ## Run test suite inside container
	docker compose exec -u developer app php artisan test --compact

init: ## First-time setup: install dependencies and seed database
	docker compose exec -u developer app composer install
	docker compose exec -u developer app php artisan key:generate
	docker compose exec -u developer app php artisan migrate --seed

lazy: ## Launch lazydocker TUI
	lazydocker
