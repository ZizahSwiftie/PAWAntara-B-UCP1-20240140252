# Toko Sembako Ariesta — Website & REST API

**Nama:** _(isi nama kamu)_
**NIM:** _(isi NIM kamu)_
**Mata Kuliah:** Pemrograman Aplikasi Web (PAW) — UCP 1

## Deskripsi Singkat

Fondasi website toko sembako "Ariesta": struktur halaman (EJS + partials),
styling responsif, server Express dasar, dan endpoint baca-saja
`GET /api/products` sebagai fondasi REST API. Fitur login, CRUD penuh, dan
Tanya AI akan menyusul di Sprint 2 (take-home).

## Cara Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka browser ke `http://localhost:3000`.

## Struktur Folder

```
app.js                  # entry point Express
data/products.js        # data produk dummy (array in-memory)
middleware/logger.js     # custom middleware: log method + endpoint + waktu
routes/pages.js          # route halaman (render EJS)
routes/api.js             # route REST API read-only (/api/products)
views/                   # template EJS + partials (navbar, footer)
public/css/style.css     # styling (custom CSS)
public/js/main.js        # hamburger menu mobile
```

## Endpoint API (Sprint 1)

| Method | Endpoint             | Deskripsi                        | Akses  |
|--------|-----------------------|-----------------------------------|--------|
| GET    | `/api/products`       | Ambil semua produk (read-only)    | Publik |
| GET    | `/api/products/:id`   | Ambil satu produk berdasarkan ID  | Publik |

## Halaman

- **Beranda (`/`)** — hero + preview produk terbaru.
- **Produk (`/produk`)** — daftar produk + filter `?kategori=`/`?search=` (diproses server).
- **Detail Produk (`/produk/:id`)** — route dinamis, menangani ID tidak ditemukan.
- **Tanya AI (`/tanya-ai`)** — tampilan chat (logic balasan menyusul Sprint 2).

_Catatan: login admin, CRUD produk, dan fitur Tanya AI akan ditambahkan di Sprint 2._
