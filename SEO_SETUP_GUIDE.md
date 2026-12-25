# Panduan Google Search Console & Indexing — TaniBeras.com

Panduan ini disiapkan untuk memverifikasi, memantau, dan membantu Google merayapi website multi-page bilingual **TaniBeras.com** (`taniberas.com`).
Catatan: favicon, metadata, sitemap, dan konten terstruktur membantu keterbacaan mesin pencari, tetapi proses indexing dan posisi peringkat sepenuhnya mengikuti kebijakan serta sistem Google. Jangan menganggap halaman sudah terindeks sebelum diverifikasi di Google Search Console.

## 1. Verifikasi Domain `taniberas.com`
1. Buka **Google Search Console** dan pilih **Add property**.
2. Pilih tipe **Domain** lalu masukkan `taniberas.com` (tanpa `https://` atau `www`).
3. Salin record **DNS TXT** yang diberikan oleh Google.

## 2. Tambahkan DNS TXT Record
1. Masuk ke panel DNS domain `taniberas.com` (registrar atau Cloudflare).
2. Tambahkan record baru:
   - **Type**: `TXT`
   - **Name / Host**: `@`
   - **Value**: tempel string `google-site-verification=...` dari Search Console
3. Simpan perubahan, tunggu propagasi DNS, lalu klik **Verify** di Google Search Console.

## 3. Submit `sitemap.xml`
1. Pastikan variabel environment produksi menggunakan `APP_URL=https://taniberas.com`.
2. Di menu **Sitemaps** pada Search Console, masukkan `sitemap.xml` (`https://taniberas.com/sitemap.xml`) lalu klik **Submit**.
3. Sitemap mencakup seluruh **26 URL kanonis**:
   - Indonesia (`/id`): beranda, `/id/tentang-kami`, `/id/produk`, `/id/harga-beras`, `/id/pertanian`, `/id/artikel`, 6 artikel detail, `/id/kontak`.
   - English (`/en`): home, `/en/about-us`, `/en/products`, `/en/rice-prices`, `/en/agriculture`, `/en/articles`, 6 article details, `/en/contact`.

## 4. Periksa Homepage
1. Gunakan fitur **URL Inspection** pada `https://taniberas.com/id` dan `https://taniberas.com/en`.
2. Pastikan status fetch berhasil, canonical mengarah ke URL sendiri, dan HTML utama (judul, H1, link navigasi) terbaca.

## 5. Periksa Halaman Produk
- Uji `https://taniberas.com/id/produk` dan `https://taniberas.com/en/products` di **URL Inspection**.
- Pastikan hanya menampilkan **Beras Medium** dengan structured data `Product` tanpa harga estimasi yang ditandai sebagai `Offer` resmi.

## 6. Periksa Halaman Harga Beras
- Uji `https://taniberas.com/id/harga-beras` dan `https://taniberas.com/en/rice-prices`.
- Perbarui `pricePerKg` dan `priceUpdatedAt` di `businessConfig.js` setiap kali memperbarui estimasi harga.

## 7. Request Indexing
- Setelah pemeriksaan **URL Inspection** menunjukkan URL dapat diindeks, klik **Request Indexing** untuk halaman prioritas:
  - `/id` dan `/en`
  - `/id/produk` dan `/id/harga-beras`
  - `/id/tentang-kami`, `/id/pertanian`, `/id/artikel`, `/id/kontak`

## 8. Periksa Laporan Indexing
- Pantau menu **Indexing → Pages** secara berkala.
- Pastikan tidak ada halaman penting yang masuk kategori `Excluded by noindex`, `Duplicate canonical`, `Redirect error`, atau `Not found (404)`.

## 9. Periksa Core Web Vitals
- Buka menu **Experience → Core Web Vitals** (Mobile dan Desktop).
- Website sudah menggunakan aset `.avif`/`.webp`, ukuran gambar eksplisit (`width`/`height`), lazy loading untuk gambar di bawah lipatan, dan header cache aset statis.

## 10. Pantau Keyword Melalui Performance Report
- Buka menu **Performance → Search results** dan pantau query non-merek wilayah Malang, seperti:
  - `beras murah malang`
  - `toko beras murah malang`
  - `jual beras medium malang`
  - `harga beras medium malang`
  - `supplier beras malang`
- Perbarui artikel dan halaman edukasi berdasarkan pertanyaan nyata yang muncul di laporan Search Console.

## Checklist Pra-Publikasi
- [x] Favicon SVG, ICO (16/32/48), PNG (32/48/180/192/512), dan `site.webmanifest` aktif
- [x] Gambar Open Graph & Twitter Card 1200×630 tersedia (`/images/og-taniberas.png`, `/images/og-taniberas-en.png`)
- [x] Multi-page penuh dengan URL terpisah (tanpa anchor `#` sebagai pengganti halaman)
- [x] Hanya satu produk: **Beras Medium**
- [x] Email lama `hallo@taniberas.com` sudah dihapus dari seluruh website
- [x] Wilayah layanan hanya **Kota Malang dan Kabupaten Malang**
- [x] WhatsApp resmi `6285190861712` (`085190861712`)
- [x] Redirect permanen (308) untuk slug lama berbahasa Indonesia di bawah `/en/...`
- [ ] Set `APP_URL=https://taniberas.com` pada server produksi / HomeDroid
- [ ] Set `PORT=3001` pada HomeDroid agar tidak bentrok dengan console di port `3000`
