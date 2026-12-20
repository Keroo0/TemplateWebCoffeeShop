# TemplateWebCoffeeShop

Bricks adalah demo situs kafe di Gading Serpong dengan bahasa Indonesia dan Inggris. Dibuat dengan Next.js App Router, React, TypeScript, CSS, serta font Poppins dan Figtree lokal.

## Menjalankan proyek

Gunakan Node.js 22 dan Bun 1.2.23 atau versi kompatibel. Di Windows, gunakan `bun.cmd` bila PowerShell memblokir skrip Bun.

```sh
bun install --frozen-lockfile
bun run dev
```

Buka [localhost](http://localhost:3000). Rute awal mengarah ke `/id`. Halaman bahasa Inggris ada di `/en`.

## Memeriksa versi produksi

```sh
bun run build
bun run typecheck
bun run test
bun run start
```

Playwright memerlukan Google Chrome dan menjalankan server sementara di port 3217. Jalankan build kembali setelah mengubah kode sebelum menjalankan tes.

## Mengubah demo

- Edit [data katalog](app/data.ts) untuk harga rupiah, terjemahan, urutan produk unggulan dan profil kuis. Setiap profil berisi indeks pilihan suhu, kemanisan, dan rasa sesuai urutan di fungsi preferences.
- Atur warna dan ukuran di [CSS](app/style.css). Impor gambar produk di [UI](app/ui.tsx). Sesuaikan komposisi hero jika tiga minuman unggulan berubah.
- Sesuaikan cerita, fasilitas, FAQ, serta informasi kunjungan di [halaman](app/%5Blang%5D/%5B%5B...path%5D%5D/page.tsx). Versi ini menampilkan satu lokasi.
- Kuis menyimpan pilihan di memori halaman. Tidak ada akun, pembayaran, pemesanan, atau basis data.

## Sebelum publikasi

Harga, resep, profil rasa, menu nonkopi dan makanan, fasilitas, serta visual adalah contoh. Pastikan isinya sesuai dengan kafe. Alamat lengkap, jam operasional, kontak, dan tautan peta belum tersedia. Gambar ruang, bar, dan hero dibuat dengan AI. Seri gelas memakai foto Unsplash yang disunting menggunakan AI. Lihat [catatan aset](assets/drinks/README.md). Arsip foto sumber dan file FigCraft disimpan lokal.
