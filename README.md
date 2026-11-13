# Sistem Undian Gebyar Pajak Kendaraan Bermotor Kota Pekalongan

Aplikasi *web-based* interaktif untuk pelaksanaan undian *live stage* (panggung) Gebyar Hadiah Pajak Kendaraan Bermotor Kota Pekalongan.

## 🚀 Fitur Utama

- **Dual-Screen Real-Time Sync:**
  - **Monitor 1 (Operator Panel - `/operator`):** Pemilihan hadiah, kontrol roll (Mulai Roll, Stop/Kunci Pemenang, Reset, Sahkan), verifikasi saksi (Notaris, Kepolisian, Dinsos), impor Excel, dan riwayat pemenang.
  - **Monitor 2 (Layar Panggung LED - `/stage`):** Tampilan layar penuh 16:9, animasi putaran acak *slot machine roll* (TNKB, Nama Pemilik, Alamat), efek suara panggung (*drumroll, suspense, fanfare*), dan selebrasi *confetti*.
  - **Sinkronisasi 0ms Latency:** Menggunakan `BroadcastChannel API` + Storage event fallback.
- **Fairness & Security (CSPRNG):** Pengacakan murni di sisi backend menggunakan `random_int()` dengan proteksi pemenang ganda dan audit trail HMAC SHA-256.
- **Manajemen Data Wajib Pajak:** Impor file `.xlsx`/`.xls`/`.csv` via OpenSpout (streaming memory-safe hingga puluhan ribu data).
- **Berita Acara Resmi:** Generasi dokumen Berita Acara Pengundian siap cetak dan ekspor PDF resmi lengkap dengan tanda tangan Notaris, Saksi Kepolisian, Dinas Sosial, dan Panitia.

## 🛠️ Tech Stack

- **Backend:** Laravel 13, PHP 8.5+
- **Database:** MySQL
- **Frontend:** Inertia.js + React 18+ (TypeScript / TSX)
- **Styling:** Tailwind CSS v4
- **Audio & Visual:** Web Audio API Synthesizer Engine, Canvas Confetti
- **Document Export:** DomPDF (`barryvdh/laravel-dompdf`)
- **Excel Reader:** OpenSpout v5

## 📦 Setup & Instalasi

1. **Clone & Install Dependencies:**
   ```bash
   composer install
   npm install
   ```

2. **Konfigurasi Database (.env):**
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=gebyar_pajak_kendaraan
   DB_USERNAME=root
   DB_PASSWORD=
   ```

3. **Migrasi & Seeder Hadiah:**
   ```bash
   php artisan migrate --seed
   ```

4. **Build Frontend:**
   ```bash
   npm run build
   ```

5. **Jalankan Server:**
   ```bash
   php artisan serve
   ```
   Akses di browser:
   - Panel Operator: [http://localhost:8000/operator](http://localhost:8000/operator)
   - Layar Panggung: [http://localhost:8000/stage](http://localhost:8000/stage)
   - Berita Acara: [http://localhost:8000/berita-acara](http://localhost:8000/berita-acara)

---

## 🐳 Docker Setup (Linux / Omarchy)

Untuk pengembangan lokal menggunakan Docker Compose:

### 1. Salin Environment
```bash
cp .env.docker.example .env
```

### 2. Jalankan Container
```bash
docker compose up -d
```
*Catatan Linux Omarchy:* Jika socket docker memerlukan izin akses non-root:
```bash
sudo usermod -aG docker $USER && newgrp docker
```

### 3. Install Dependensi & Setup Aplikasi
```bash
# Install PHP dependencies
docker compose exec app composer install

# Generate application key
docker compose exec app php artisan key:generate

# Migrasi database dan seeder data awal
docker compose exec app php artisan migrate --seed

# Link storage publik (jika diperlukan)
docker compose exec app php artisan storage:link
```

### 4. Layanan Aktif
- **Aplikasi Web / Nginx:** [http://localhost:8000](http://localhost:8000)
- **Vite Dev Server (HMR):** [http://localhost:5173](http://localhost:5173)
- **MySQL 8.4:** Port `3306` (host: `db` dalam docker network)
- **Redis:** Port `6379` (host: `redis` dalam docker network)

### Perintah Penting:
```bash
# Masuk ke shell container app
docker compose exec -it app bash

# Menjalankan tes
docker compose exec app php artisan test

# Menghentikan container
docker compose down
```
