#!/bin/sh
set -e

# Ensure runtime directories exist
mkdir -p /var/www/html/storage/framework/cache/data \
         /var/www/html/storage/framework/app \
         /var/www/html/storage/framework/sessions \
         /var/www/html/storage/framework/views \
         /var/www/html/storage/logs \
         /var/www/html/bootstrap/cache

# Adjust permissions for Linux developer workflow
if [ "$(id -u)" = "0" ]; then
    chown -R developer:developer /var/www/html/storage /var/www/html/bootstrap/cache 2>/dev/null || true
    find /var/www/html/storage /var/www/html/bootstrap/cache -type d -exec chmod 775 {} + 2>/dev/null || true
    find /var/www/html/storage /var/www/html/bootstrap/cache -type f -exec chmod 664 {} + 2>/dev/null || true
fi

# Trust repository directory in git across all users
git config --system --add safe.directory /var/www/html 2>/dev/null || true

exec "$@"
