# Product Requirement Document (PRD)
## Sistem Undian Gebyar Pajak Kendaraan Bermotor Kota Pekalongan

---

### 1. Deskripsi Produk
Sistem Undian Gebyar Pajak Kendaraan Bermotor Kota Pekalongan adalah aplikasi *web-based* interaktif yang dirancang khusus untuk pelaksanaan acara undian *live stage* (panggung). Sistem ini bertugas mengolah puluhan ribu data Wajib Pajak Kendaraan Bermotor Kota Pekalongan, melakukan pengacakan pemenang secara adil, serta menyajikan visualisasi undian yang interaktif di layar LED panggung secara *real-time*.

---

### 2. Teknologi & Architecture Stack

* **Backend Framework:** **Laravel 13**
  * Pengolahan data Wajib Pajak & impor Excel (`Spatie Simple Excel`).
  * Generasi dokumen Berita Acara PDF Notaris (`Browsershot` / `DomPDF`).
  * Logika pengacakan acak kriptografis adil (CSPRNG via `random_int()`).
* **Frontend Integration:** **Inertia.js + React 18+**
  * Menghubungkan Laravel & React tanpa kerumitan REST API/JWT.
  * *State management* interaktif untuk kontrol panggung & animasi roll pemenang.
* **Database:** **SQLite** (Embedded, *single-file*, ultra-cepat & ideal untuk *event day* tanpa *dependency* service terpisah) / **MySQL**.
* **Styling & UI:** **Tailwind CSS**.
* **Animasi & Visual Effects (Panggung):**
  * **GSAP / Framer Motion:** Animasi putaran acak (*slot machine roll*) TNKB, Nama Pemilik, dan Alamat.
  * **canvas-confetti:** Efek visual selebrasi saat pemenang terkunci.
  * **Howler.js:** Efek suara panggung (*drumroll*, *countdown*, *suspense*, dan *fanfare* pemenang).
* **Dual-Screen Real-Time Sync:**
  * **Satu Laptop Multi-Monitor:** `BroadcastChannel API` (0ms latency, tanpa jaringan).
  * **Beda Laptop / Multi-Device:** `Laravel Reverb` (WebSocket bawaan Laravel via LAN lokal).

---

### 3. Struktur Hadiah (Prize Allocation)

1. **Hadiah Utama:**
   * **1 Unit** Sepeda Motor
2. **Hadiah Hiburan:**
   * **1 Buah** Sepeda Listrik
   * **1 Buah** Televisi
   * **1 Buah** Almari Es
   * **1 Buah** Mesin Cuci
   * **6 Buah** Kompor Gas
   * **6 Buah** Kipas Angin
   * **6 Buah** Magic Com

---

### 4. Fitur & Spesifikasi Fungsional

#### A. Manajemen Data Wajib Pajak (Data Import)
* **Import File Excel (`.xlsx`/`.xls`):**
  * Struktur Kolom Acuan: `TNKB` (Plat Nomor), `NAMA PEMILIK`, dan `ALAMAT`.
  * Penanganan impor file besar via Web Worker / Background Queue Laravel tanpa *ui-freezing*.
* **Validasi & Duplikasi:**
  * Penyaringan otomatis untuk entri kosong, karakter ilegal, atau duplikasi TNKB.
* **Statistik Data:**
  * Dashboard menampilkan total jumlah kupon/wajib pajak yang memenuhi syarat undian.

#### B. Antarmuka Ganda (Dual-Screen Interface)
1. **Layar Operator / Control Panel (Monitor 1):**
   * Pemilihan kategori hadiah (Hadiah Utama / Jenis Hadiah Hiburan).
   * Tombol *Mulai Roll*, *Hentikan Roll / Lock Winner*, *Reset*, dan *Kirim ke Panggung*.
   * Panel verifikasi identitas pemenang untuk Saksi, Notaris, dan Dinsos.
   * Riwayat pemenang yang telah sah terkunci.
2. **Layar Panggung / LED Display (Monitor 2):**
   * Tampilan *full-screen* dengan layout responsif sesuai resolusi videotron/LED Display.
   * Visual animasi *slot machine* interaktif untuk pengacakan TNKB, Nama Pemilik, dan Alamat.
   * Efek audio interaktif (dikelola via Howler.js).
   * Tampilan *pop-up* selebrasi pemenang beserta rincian hadiah.

#### C. Keamanan & Algoritma Pengacakan (Fairness & Security)
* **Cryptographically Secure Pseudo-Random Number Generator (CSPRNG):**
  * Pengacakan dilakukan penuh di sisi Backend Laravel menggunakan `random_int()` untuk menjamin transparansi dan keterujian audit Notaris/Dinsos.
* **Proteksi Pemenang Ganda:**
  * Data TNKB yang sudah menang secara otomatis dieksklusi dari undian kategori/hadiah berikutnya.
* **Hardening Server & Keamanan Aplikasi:**
  * Menutup fungsi eksekusi sistem riskan pada `php.ini` (`disable_functions = exec, passthru, shell_exec, system, proc_open, popen`).
  * File uploads & eksekusi terbatas penuh pada `storage/app` di luar *web root* publik.
  * Sistem dapat dijalankan 100% *offline* di lingkungan LAN/Localhost panggung tanpa ketergantungan koneksi internet.

#### D. Pelaporan & Audit Trail (Export Berita Acara)
* **Pencatatan Real-time:** Setiap penguncian pemenang dicatat beserta *timestamp*, jenis hadiah, TNKB, Nama Pemilik, dan Alamat.
* **Export PDF Berita Acara:**
  * Penjanaan (*generation*) dokumen resmi Berita Acara Pengundian berformat PDF yang siap dicetak dan ditandatangani oleh Notaris, Kepolisian, Dinsos, dan Panitia.

---

### 5. Kebutuhan Non-Fungsional (Non-Functional Requirements)

* **Performa Visual:** Animasi roll dan transisi panggung stabil pada **60+ FPS** tanpa lag.
* **Respon Latensi Sync:** Perintah dari Layar Operator ke Layar Panggung tereksekusi dengan latensi **< 50ms**.
* **Keandalan (Reliability):** Bebas *crash* saat dijalankan nonstop selama durasi acara *live*.
* **Portabilitas:** Aplikasi dikemas dalam Docker / Environment Localhost yang mudah diinstalasi dan dijalankan di laptop panggung.