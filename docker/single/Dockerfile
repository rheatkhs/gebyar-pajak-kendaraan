FROM php:8.4-fpm-alpine

# Install Nginx, Supervisor, and required PHP extensions / tools
RUN apk add --no-cache \
    nginx \
    supervisor \
    curl \
    git \
    unzip \
    libzip-dev \
    oniguruma-dev \
    icu-dev \
    sqlite-dev \
    nodejs \
    npm

# Install PHP extensions
RUN docker-php-ext-install bcmath intl mbstring opcache pdo_mysql pdo_sqlite zip

# Install Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

# Copy Nginx & Supervisor configuration
COPY docker/single/nginx.conf /etc/nginx/http.d/default.conf
COPY docker/single/supervisord.conf /etc/supervisor/conf.d/supervisord.conf

EXPOSE 80 5173

CMD ["supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]
