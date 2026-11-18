#!/bin/sh
set -e

# Ensure storage and bootstrap/cache directories and permissions
mkdir -p /var/www/html/storage/app/private/imports \
         /var/www/html/storage/framework/cache \
         /var/www/html/storage/framework/sessions \
         /var/www/html/storage/framework/views \
         /var/www/html/bootstrap/cache

chmod -R 777 /var/www/html/storage /var/www/html/bootstrap/cache 2>/dev/null || true

exec "$@"
