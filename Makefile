.PHONY: help up down restart build logs bash tinker migrate seed test init lazy

help: ## Show available commands
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-15s\033[0m %s\n", $$1, $$2}'

up: ## Start lightweight single container in background
	docker compose up -d

down: ## Stop container
	docker compose down

restart: ## Restart container
	docker compose restart

build: ## Build lightweight container image
	docker compose build

logs: ## Tail container logs
	docker compose logs -f

bash: ## Open interactive shell inside app container
	docker compose exec -it app sh

tinker: ## Open Laravel Tinker REPL
	docker compose exec -it app php artisan tinker

migrate: ## Run database migrations
	docker compose exec app php artisan migrate

seed: ## Run database seeders
	docker compose exec app php artisan db:seed

test: ## Run test suite inside container
	docker compose exec app php artisan test --compact

init: ## First-time setup: install dependencies, create sqlite db, migrate & seed
	touch database/database.sqlite
	docker compose exec app composer install
	docker compose exec app php artisan key:generate
	docker compose exec app php artisan migrate --seed

lazy: ## Launch lazydocker TUI
	lazydocker
