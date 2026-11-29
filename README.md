<div align="center">

# 🏛️ Sistem Pengundian Gebyar Pajak Kendaraan Bermotor
### Pemerintah Kota Pekalongan — Badan Pendapatan Daerah (Bapenda)
**Bekerjasama dengan UPPD / SAMSAT Kota Pekalongan**

Platform Pengundian Panggung Interaktif Real-Time, Transparan, & Terverifikasi Hukum Berbasis Kriptografi CSPRNG

---

[![Laravel](https://img.shields.io/badge/Laravel-13.x-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)](https://laravel.com)
[![PHP](https://img.shields.io/badge/PHP-8.3%20%2F%208.5-777BB4?style=for-the-badge&logo=php&logoColor=white)](https://php.net)
[![Inertia.js](https://img.shields.io/badge/Inertia.js-v3-9553E9?style=for-the-badge&logo=inertia&logoColor=white)](https://inertiajs.com)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Docker](https://img.shields.io/badge/Docker-Supported-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com)
[![Tests](https://img.shields.io/badge/PHPUnit-23%20Passed-44CC11?style=for-the-badge&logo=php&logoColor=white)](https://phpunit.de)
[![Code Style](https://img.shields.io/badge/Code_Style-Laravel_Pint-black?style=for-the-badge)](https://laravel.com/docs/pint)

</div>

---

## 📋 Daftar Isi
1. [Tentang Sistem](#-tentang-sistem)
2. [Arsitektur & Alur Kerja](#-arsitektur--alur-kerja)
3. [Fitur Unggulan](#-fitur-unggulan)
4. [Hierarki Hadiah Resmi](#-hierarki-hadiah-resmi)
5. [Logika Pengundian Berkeadilan (CSPRNG)](#-logika-pengundian-berkeadilan-csprng)
6. [Navigasi Layar Panggung & Shortcut](#-navigasi-layar-panggung--shortcut)
7. [Dokumen Hukum & Kepatuhan Saksi](#-dokumen-hukum--kepatuhan-saksi)
8. [Panduan Instalasi & Menjalankan](#-panduan-instalasi--menjalankan)
9. [Instalasi Menggunakan Docker](#-instalasi-menggunakan-docker)
10. [Pengujian & Jaminan Kualitas](#-pengujian--jaminan-kualitas)

---

## 📖 Tentang Sistem

**Sistem Pengundian Gebyar Pajak Kendaraan Bermotor** adalah aplikasi web berkinerja tinggi yang dirancang khusus untuk memfasilitasi pelaksanaan pengundian hadiah secara langsung (*live stage event*) di hadapan publik, dewan saksi resmi, dan jajaran pimpinan daerah Pemerintah Kota Pekalongan.

Sistem ini memastikan kepatuhan penuh terhadap regulasi **Undian Gratis Berhadiah (UGB)** dari Kementerian Sosial RI dengan menggabungkan:
- **Pengacakan Kriptografis (CSPRNG):** Tidak dapat dimanipulasi atau ditebak (*non-deterministic*).
- **Integritas Rantai Audit HMAC:** Setiap nomor undian yang terpilih ditandatangani hash kriptografi SHA-256.
- **Tampilan Real-Time Multilayar:** Panel kontrol operator terpisah dari layar panggung LED dengan sinkronisasi instan berlatensi 0 milidetik.
- **Otomasi Dokumen Berita Acara & BAST:** Format hukum resmi siap cetak dan ekspor PDF lengkap dengan kolom tanda tangan Notaris, Kepolisian, dan Dinsos.

---

## 🏛️ Arsitektur & Alur Kerja

```
                           ┌──────────────────────────────────────────────┐
                           │      DATA ENTRY & PESERTA WAJIB PAJAK        │
                           │  Impor Excel/CSV (>50.000 Baris) OpenSpout   │
                           └──────────────────────┬───────────────────────┘
                                                  │
                                                  ▼
┌─────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                 CONTROL & VERIFICATION LAYER                                    │
│                                                                                                 │
│  ┌───────────────────────────────┐                  ┌────────────────────────────────────────┐  │
│  │   PANEL OPERATOR (/operator)  │                  │       CSPRNG DRAW SERVICE (Backend)    │  │
│  │   • Pemilihan Hadiah          │  HTTP / POST     │  • random_int() Entropy Generator      │  │
│  │   • Kontrol Roll / Hentikan   │ ───────────────> │  • HMAC-SHA256 Audit Signing Chain     │  │
│  │   • Verifikasi 4 Saksi Resmi  │                  │  • Multi-Tier State Machine (Opsi A)   │  │
│  │   • Pengesahan Pemenang       │ <─────────────── │  • Anti-Duplicate Winner Locking       │  │
│  └───────────────────────────────┘                  └───────────────────┬────────────────────┘  │
└─────────────────────────────────┬───────────────────────────────────────┼───────────────────────┘
                                  │ Server-Sent Events (SSE)              │
                                  │ + BroadcastChannel API (0ms Fallback) │
                                  ▼                                       ▼
┌─────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                   PUBLIC PRESENTATION LAYER                                     │
│                                                                                                 │
│  ┌─────────────────────────┐   ┌──────────────────────────┐   ┌──────────────────────────────┐  │
│  │  LAYAR PANGGUNG LED     │   │   DAFTAR PEMENANG PKB    │   │   PEMENANG RESTO/HOTEL/KKPD  │  │
│  │  (/stage)               │   │   (/stage/winners)       │   │   • /stage/resto-hotel       │  │
│  │  • Slot Machine Rolling │   │  • Tabel Layar Penuh     │   │   • /stage/kkpd              │  │
│  │  • Audio Synthesizer    │   │  • Paginasi 5 Data       │   │  • Fullscreen Bersih         │  │
│  │  • Confetti Celebration │   │  • Badge Tingkatan       │   │  • Shortcut Cepat (R / K)    │  │
│  └─────────────────────────┘   └──────────────────────────┘   └──────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## ✨ Fitur Unggulan

### 1. Dual-Screen Real-Time Zero Latency
- **Monitor 1 (Operator Console - `/operator`):**
  Antarmuka pengoperasian tertutup khusus operator untuk memilih unit hadiah, memicu putaran acak, menghentikan roll, memeriksa keabsahan STNK/KTP bersama dewan saksi resmi, dan mengesahkan (*lock*) pemenang ke database.
- **Monitor 2 (Layar Panggung Utama - `/stage`):**
  Tampilan layar penuh rasio 16:9 yang didesain estetik dan elegan untuk videotron/LED screen panggung. Dilengkapi plat nomor animasi *slot machine roll*, efek suara sintetis (*drumroll, suspense beep, celebratory fanfare* via Web Audio API), serta semburan *canvas confetti*.
- **Sinkronisasi Ganda:** Komunikasi antar-layar menggunakan **Server-Sent Events (SSE)** untuk koneksi server dan **BroadcastChannel API** untuk sinkronisasi lokal tanpa jeda jaringan (0ms latency).

### 2. Multi-Tier Lottery Logic (Opsi A - Selesaikan Per Unit)
Sesuai hasil koordinasi dan regulasi pengundian:
- **Hadiah Utama (`category = 'utama'`):** Setiap unit diundi sebanyak **3 kali** (1 Pemenang Utama + 2 Pemenang Cadangan: `utama`, `cadangan_1`, `cadangan_2`).
- **Hadiah Hiburan (`category = 'hiburan'`):** Setiap unit diundi sebanyak **2 kali** (1 Pemenang Utama + 1 Pemenang Cadangan: `utama`, `cadangan_1`).
- **Siklus Per-Unit:** Sistem menuntaskan pengundian Pemenang Utama beserta Cadangannya pada unit ke-1 terlebih dahulu sebelum beralih ke unit ke-2, ke-3, dan seterusnya.

### 3. Layar Khusus Publik & Pemenang Daerah
- **`/stage/winners`**: Menampilkan daftar pemenang sah Pajak Kendaraan Bermotor (PKB) dengan format 5 baris per halaman, pagination responsif, dan badge resmi (`PEMENANG UTAMA`, `CADANGAN 1`, `CADANGAN 2`).
- **`/stage/resto-hotel`**: Layar terpisah untuk daftar pemenang apresiasi Wajib Pajak Restoran & Hotel (dapat dibuka dengan menekan tombol `R` pada `/stage/winners`).
- **`/stage/kkpd`**: Layar terpisah untuk pemenang apresiasi Kartu Kredit Pemerintah Daerah bagi instansi/OPD di lingkungan Pemkot Pekalongan (dapat dibuka dengan menekan tombol `K` pada `/stage/winners`).
- Seluruh layar publik tampil bersih tanpa sidebar admin dan bebas dari teks instruksi teknis sehingga nyaman disaksikan audiens.

### 4. Streaming Impor Data Memory-Safe
- Didukung oleh pustaka **OpenSpout v5**, sistem mampu membaca berkas `.xlsx`, `.xls`, dan `.csv` berisi puluhan ribu wajib pajak secara *chunked streaming* dengan konsumsi memori kurang dari 15 MB RAM.
- Fitur pembersihan otomatis: normalisasi format spasi TNKB (contoh: `G1234AA` menjadi `G 1234 AA`), pemangkasan spasi liar, dan pencegahan duplikasi data.

### 5. Dokumen Hukum Siap Cetak
- Terintegrasi generator PDF resmi berbasis **DomPDF**.
- **Berita Acara Pengundian Hadiah:** Memuat nomor registrasi, rekapitulasi data pemenang per kategori, waktu putaran, dan kolom pengesahan Kepala Bapenda serta 3 saksi.
- **Berita Acara Serah Terima (BAST):** Draf penyerahan barang hadiah per pemenang (lengkap dengan kotak meterai Rp10.000) dan BAST Global.

---

## 🎁 Hierarki Hadiah Resmi

Total kuota hadiah yang disediakan adalah **23 Unit** yang terbagi dalam 8 jenis hadiah:

| No | Urutan | Nama Hadiah | Kategori | Total Unit | Putaran per Unit | Total Pengundian |
|:--:|:------:|:------------|:--------:|:----------:|:----------------:|:----------------:|
| 1  | 1      | **Sepeda Motor** | Utama | 1 Unit | 3x (1 Utama + 2 Cadangan) | 3 Undian |
| 2  | 2      | **Sepeda Listrik** | Hiburan | 1 Unit | 2x (1 Utama + 1 Cadangan) | 2 Undian |
| 3  | 3      | **Kulkas** | Hiburan | 1 Unit | 2x (1 Utama + 1 Cadangan) | 2 Undian |
| 4  | 4      | **Televisi** | Hiburan | 1 Unit | 2x (1 Utama + 1 Cadangan) | 2 Undian |
| 5  | 5      | **Mesin Cuci** | Hiburan | 1 Unit | 2x (1 Utama + 1 Cadangan) | 2 Undian |
| 6  | 6      | **Kompor Gas** | Hiburan | 6 Unit | 2x (1 Utama + 1 Cadangan) | 12 Undian |
| 7  | 7      | **Magic Com** | Hiburan | 6 Unit | 2x (1 Utama + 1 Cadangan) | 12 Undian |
| 8  | 8      | **Kipas Angin** | Hiburan | 6 Unit | 2x (1 Utama + 1 Cadangan) | 12 Undian |
| **Total** | | | | **23 Unit** | | **47 Undian** |

---

## 🔒 Logika Pengundian Berkeadilan (CSPRNG)

Pengundian menggunakan fungsi bawaan PHP `random_int(min, max)` yang mengambil *entropy pool* tingkat kernel Linux (`/dev/urandom`). Hal ini menjamin bahwa setiap wajib pajak yang terdaftar memiliki probabilitas statistik yang persis sama.

### Audit Signature Hash Chain
Setiap kandidat yang terpilih secara acak diverifikasi menggunakan signature HMAC-SHA256:
```
HMAC-SHA256(
    "winner_id : tnkb : prize_id : winner_type : unit_number : random_index : total_eligible : timestamp",
    APP_KEY
)
```
Tanda tangan ini memvalidasi integritas data:
1. Menjamin nomor kandidat tidak ditukar secara manual di sisi client.
2. Menjamin tingkatan pemenang (*Utama*, *Cadangan 1*, *Cadangan 2*) sah sesuai giliran putaran.
3. Mencatat jejak audit permanen pada tabel `draw_logs` dan `activity_logs`.

---

## ⌨️ Navigasi Layar Panggung & Shortcut

Untuk kenyamanan operator saat bertugas di panggung, navigasi dapat dikontrol sepenuhnya melalui keyboard:

### Di Layar Panggung Utama (`/stage`):
- `Space` / `Enter`: Memulai putaran roll (*PUTAR*) atau menghentikan roll (*BERHENTI*).
- `S`: Mengesahkan pemenang yang sedang terkunci (*SAHKAN*).
- `T`: Membatalkan calon pemenang jika tidak memenuhi syarat (*TIDAK SAH*).
- `Esc`: Menutup modal perayaan selebrasi pemenang.

### Di Layar Daftar Pemenang Audiens (`/stage/winners`):
- `R`: Beralih ke layar pemenang **Pajak Restoran & Hotel** (`/stage/resto-hotel`).
- `K`: Beralih ke layar pemenang **Undian KKPD** (`/stage/kkpd`).
- `←` / `→`: Berpindah halaman paginasi data pemenang.
- `Esc`: Kembali ke layar panggung undian (`/stage`).

### Di Layar Resto-Hotel & KKPD:
- `K`: Dari halaman Resto-Hotel, berpindah ke halaman KKPD.
- `R`: Dari halaman KKPD, berpindah ke halaman Resto-Hotel.
- `Esc`: Kembali ke daftar pemenang kendaraan bermotor (`/stage/winners`).

---

## ⚖️ Dokumen Hukum & Kepatuhan Saksi

Sistem memfasilitasi verifikasi langsung oleh **4 Unsur Saksi Resmi**:
1. **Dinas Sosial P2KP Kota Pekalongan**
2. **Notaris / PPAT Pengesah Undian**
3. **Kepolisian Resor Pekalongan Kota**
4. **Badan Pendapatan Daerah (Bapenda)**

Hasil pengundian dapat langsung dicetak atau diunduh:
- **Pratinjau Cetak Berita Acara:** [http://localhost:8000/berita-acara](http://localhost:8000/berita-acara)
- **Ekspor PDF Berita Acara:** [http://localhost:8000/berita-acara/pdf](http://localhost:8000/berita-acara/pdf)
- **Cetak BAST Satuan:** `/operator/winners/{id}/bast`
- **Cetak BAST Global:** `/operator/winners-bast-global`

---

## 🚀 Panduan Instalasi & Menjalankan

### Kebutuhan Sistem:
- PHP >= 8.3 (Disarankan PHP 8.5)
- Composer >= 2.5
- Node.js >= 20.x & NPM
- MySQL >= 8.0 atau MariaDB >= 10.5

### Langkah Instalasi:

1. **Clone Repository:**
   ```bash
   git clone https://github.com/rheatkhs/gebyar-pajak-kendaraan.git
   cd gebyar-pajak-kendaraan
   ```

2. **Pasang Dependensi PHP & JavaScript:**
   ```bash
   composer install
   npm install
   ```

3. **Konfigurasi Environment:**
   Salin `.env.example` menjadi `.env` lalu sesuaikan kredensial basis data:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Migrasi Database & Seeder:**
   ```bash
   php artisan migrate --seed
   ```

5. **Kompilasi Aset Frontend:**
   ```bash
   npm run build
   # atau untuk mode pengembangan (HMR):
   npm run dev
   ```

6. **Jalankan Aplikasi:**
   ```bash
   php artisan serve
   ```
   Aplikasi siap diakses pada `http://localhost:8000`.

---

## 🐳 Instalasi Menggunakan Docker

Proyek ini telah dilengkapi konfigurasi Docker Compose siap pakai untuk kemudahan setup terisolasi:

```bash
# 1. Salin environment docker
cp .env.docker.example .env

# 2. Jalankan container di latar belakang
docker compose up -d

# 3. Setup dependensi dan database dalam container
docker compose exec app composer install
docker compose exec app php artisan key:generate
docker compose exec app php artisan migrate --seed
docker compose exec app npm install
docker compose exec app npm run build
```

**Port Layanan Docker:**
- Web App (Nginx + PHP-FPM): [http://localhost:8000](http://localhost:8000)
- Vite HMR: [http://localhost:5173](http://localhost:5173)
- MySQL Server: Port `3306`

---

## 🧪 Pengujian & Jaminan Kualitas

Untuk memastikan integritas pengundian, algoritma CSPRNG, proteksi tamper signature, dan ekspor dokumen, jalankan pengujian otomatis:

```bash
# Menjalankan pengujian PHPUnit
php artisan test

# Memeriksa standardisasi kode PHP (Laravel Pint)
vendor/bin/pint --test

# Memeriksa tipe data TypeScript
npm run types:check
```

---

<div align="center">
  <sub>Dibangun dengan dedikasi untuk transparansi tata kelola pendapatan daerah Kota Pekalongan.</sub><br>
  <strong>© 2026 Badan Pendapatan Daerah (Bapenda) Kota Pekalongan</strong>
</div>
