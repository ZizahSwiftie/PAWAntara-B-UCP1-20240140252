# Toko Sembako Ariesta — Website & REST API

**Nama:** _Nur Azizah Ulinnuha_
**NIM:** _20240140252_
**Mata Kuliah:** Pemrograman Aplikasi Web (PAW) — UCP 1

## Deskripsi Singkat

Website toko sembako milik "Ibu Aries" yang memungkinkan admin/kasir login untuk
mengelola data produk (tambah/edit/hapus stok & harga) lewat dashboard, serta
menyediakan fitur **Tanya AI** — chatbot dengan logika balasan dummy (keyword
matching) yang 100% berjalan di backend Express, **tanpa** memanggil API AI
eksternal apa pun.

Dibangun dengan Node.js + Express.js, view engine EJS + partials, REST API
penuh (CRUD), autentikasi berbasis session, dan frontend yang mengonsumsi API
lewat Fetch API (async/await) tanpa reload halaman.

## Cara Menjalankan Secara Lokal

1. Install dependency:
   ```bash
   npm install
   ```
2. (Opsional) salin `.env.example` menjadi `.env` dan sesuaikan nilainya:
   ```bash
   cp .env.example .env
   ```
   Kalau `.env` tidak dibuat, aplikasi tetap jalan dengan default:
   - `PORT=3001`
   - `ADMIN_USERNAME=admin`
   - `ADMIN_PASSWORD=admin123`
3. Jalankan server (auto-restart pakai nodemon):
   ```bash
   npm run dev
   ```
   atau tanpa nodemon:
   ```bash
   npm start
   ```
4. Buka browser ke `http://localhost:3001`.

**Kredensial admin untuk pengecekan:** username `admin`, password `admin123`
(bisa diganti lewat `.env`, lihat `ADMIN_USERNAME` / `ADMIN_PASSWORD`).

## Struktur Folder

```
app.js                  # entry point Express
data/products.js        # "database" in-memory produk (dipakai bersama halaman & API)
data/users.js            # seed akun admin/kasir (password di-hash pakai bcrypt)
middleware/logger.js     # custom middleware: log method + endpoint + waktu
middleware/auth.js       # custom middleware: proteksi dashboard & endpoint mutasi
routes/pages.js          # route halaman (render EJS)
routes/api.js            # route REST API (/api/...)
views/                   # template EJS + partials (navbar, footer)
public/css/style.css     # styling (custom CSS, tanpa framework)
public/js/               # main.js, produk.js, chat.js, login.js, dashboard.js
```

## Daftar Endpoint REST API

| Method | Endpoint             | Deskripsi                                       | Akses  |
|--------|-----------------------|--------------------------------------------------|--------|
| POST   | `/api/login`          | Login admin/kasir dengan username & password     | Publik |
| POST   | `/api/logout`         | Logout, menghapus sesi login                     | Login  |
| GET    | `/api/products`       | Ambil semua produk (mendukung `?kategori=` & `?search=`) | Publik |
| GET    | `/api/products/:id`   | Ambil satu produk berdasarkan ID                 | Publik |
| POST   | `/api/products`       | Tambah produk baru                               | Login  |
| PUT    | `/api/products/:id`   | Update produk (harga/stok/dll) berdasarkan ID    | Login  |
| DELETE | `/api/products/:id`   | Hapus produk berdasarkan ID                      | Login  |
| POST   | `/api/chat`           | Kirim pertanyaan, terima balasan AI dummy        | Publik |

Semua response API konsisten dalam format `{ status, message, data }`.
Endpoint ber-akses "Login" akan menolak request tanpa sesi login dengan
response `401` dan body `{ "status": "error", "message": "Unauthorized, silakan login terlebih dahulu" }`.

## Halaman & Tampilan (UI)

- **Beranda (`/`)** — hero section berisi ajakan belanja + kartu "tiket harga"
  bergaya struk pasar, dan preview 4 produk terbaru.
- **Produk (`/produk`)** — daftar seluruh produk dalam bentuk kartu, dengan
  form filter kategori & pencarian nama (query string `?kategori=` /
  `?search=`, diproses di server saat load pertama, lalu di-fetch ulang lewat
  Fetch API saat filter diganti tanpa reload halaman).
- **Detail Produk (`/produk/:id`)** — route dinamis menampilkan detail satu
  produk; kalau ID tidak ditemukan, tampil halaman "Produk tidak ditemukan"
  yang rapi (bukan crash).
- **Tanya AI (`/tanya-ai`)** — antarmuka chat dengan bubble pelanggan & AI;
  pertanyaan dikirim ke `POST /api/chat` lewat Fetch API dan balasan
  ditampilkan secara dinamis di DOM.
- **Login (`/login`)** — form login admin/kasir, submit lewat Fetch API ke
  `POST /api/login`, redirect ke dashboard jika berhasil.
- **Dashboard (`/dashboard`, wajib login)** — form tambah/edit produk +
  tabel seluruh produk dengan aksi Edit/Hapus, semuanya lewat Fetch API ke
  endpoint CRUD produk. Halaman ini di-redirect ke `/login` kalau diakses
  tanpa sesi login.

Desain visual bertema "pasar segar": kanvas krem, hijau tua ala terpal
warung, aksen kuning kunyit & merah cabai, dengan kartu produk berbentuk
"tiket harga" (ada notch bundar di kanan atas) dan harga ditulis dengan font
monospace ala struk kasir. Navbar punya menu hamburger fungsional (vanilla
JS) di layar mobile, dengan breakpoint responsif di 1024px dan 640px.

## Catatan Implementasi

- Fitur "AI" **bukan** integrasi API pihak ketiga — balasan dihasilkan dari
  pencocokan keyword sederhana di `routes/api.js` (`generateDummyReply`).
- Password admin di-hash dengan `bcryptjs`, tidak disimpan sebagai teks
  polos.
- Data produk memakai array in-memory (`data/products.js`) yang dipakai
  bersama oleh halaman EJS maupun REST API — sehingga perubahan lewat
  dashboard langsung terlihat di halaman Produk publik tanpa restart server
  (data akan reset lagi kalau server di-restart, karena bukan database
  persisten).
