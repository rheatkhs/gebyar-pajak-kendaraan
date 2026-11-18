FROM php:8.4-fpm-alpine

# Install system dependencies, Nginx, Supervisor, and image development libraries for GD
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
    freetype-dev \
    libjpeg-turbo-dev \
    libpng-dev \
    nodejs \
    npm

# Configure and install PHP extensions (including gd)
RUN docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install -j$(nproc) \
        bcmath \
        gd \
        intl \
        mbstring \
        opcache \
        pdo_mysql \
        pdo_sqlite \
        zip

# Trust git repository ownership inside container
RUN git config --system --add safe.directory /var/www/html

# Install Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

# Copy PHP, Nginx & Supervisor configuration
COPY docker/php/local.ini /usr/local/etc/php/conf.d/local.ini
COPY docker/single/nginx.conf /etc/nginx/http.d/default.conf
COPY docker/single/supervisord.conf /etc/supervisor/conf.d/supervisord.conf
COPY docker/single/entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod +x /usr/local/bin/entrypoint.sh

EXPOSE 80 5173

ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
CMD ["supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]
