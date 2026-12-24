# Panduan Konfigurasi Google Search Console & Google Business Profile — TaniBeras.com

> Catatan penting: Website **belum otomatis terindeks** sebelum domain utama (`https://taniberas.com`) aktif, diverifikasi di Google Search Console, dan `sitemap.xml` disubmit. Tidak ada jaminan peringkat #1 otomatis — fokus utama adalah kualitas konten, crawlability, relevansi lokal Malang, dan pengalaman pengguna.

## A. Langkah Setup Google Search Console (GSC)

1. **Tambahkan Domain Property `taniberas.com`**
   - Buka [Google Search Console](https://search.google.com/search-console).
   - Pilih **Domain** → masukkan `taniberas.com` (tanpa `https://` dan tanpa `www`).

2. **Verifikasi Kepemilikan via DNS TXT Record**
   - Salin record `google-site-verification=...` yang diberikan GSC.
   - Masuk ke panel DNS domain Anda (Cloudflare, Niagahoster, DomaiNesia, dll.).
   - Tambahkan record baru:
     - **Type**: `TXT`
     - **Name / Host**: `@`
     - **Value**: kode `google-site-verification=...`
   - Tunggu propagasi DNS (biasanya beberapa menit hingga 24 jam), lalu klik **Verify** di GSC.

3. **Submit `sitemap.xml`**
   - Setelah terverifikasi, buka menu **Sitemaps** di panel kiri.
   - Masukkan `sitemap.xml` → klik **Submit**.
   - Pastikan status berubah menjadi **Success** dan URL berikut terbaca:
     - `/id`, `/en`
     - `/id/produk`, `/en/produk`
     - `/id/tentang-kami`, `/en/tentang-kami`
     - `/id/kontak`, `/en/kontak`
     - `/id/artikel`, `/en/artikel`
     - 12 URL artikel bilingual (6 ID + 6 EN)

4. **Periksa URL Homepage (URL Inspection)**
   - Gunakan kolom **URL Inspection** untuk mengecek `https://taniberas.com/id` dan `https://taniberas.com/en`.
   - Pastikan muncul status HTTP 200, canonical sesuai, tidak ada `noindex`, dan mobile-friendly.

5. **Request Indexing untuk Halaman Utama**
   - Klik **Request Indexing** pada:
     - `https://taniberas.com/id`
     - `https://taniberas.com/en`
     - `https://taniberas.com/id/produk`
     - `https://taniberas.com/id/artikel`

6. **Pantau Laporan Page Indexing**
   - Cek secara berkala menu **Indexing → Pages** untuk memastikan tidak ada halaman penting yang masuk kategori *Excluded*, *Duplicate*, atau *Redirect error*.

7. **Validasi Rich Results & Core Web Vitals**
   - Uji URL dengan [Google Rich Results Test](https://search.google.com/test/rich-results) untuk memastikan markup `Organization`, `WebSite`, `BreadcrumbList`, `Product` (tanpa harga estimasi sebagai Offer resmi), `FAQPage`, dan `Article` valid tanpa error.
   - Pantau **Core Web Vitals** (LCP, INP, CLS) untuk mobile dan desktop di GSC.

8. **Pantau Performa Keyword Lokal Malang**
   - Di menu **Performance → Search results**, pantau impressions, clicks, CTR, dan posisi rata-rata untuk keyword target seperti:
     - `jual beras Malang`, `toko beras Malang`, `beras murah Malang`, `supplier beras Malang`, `harga beras Malang`, `jual beras 5 kg Malang`, `jual beras 10 kg Malang`.

---

## B. Rekomendasi Google Business Profile (Service-Area Business)

Jika TaniBeras memenuhi persyaratan bisnis Google (memiliki operasional aktif dan melayani pelanggan secara langsung di area Malang):

- **Pilih jenis: Service-Area Business (Bisnis Area Layanan)** apabila tidak menerima kunjungan walk-in pelanggan di alamat kantor fisik.
- **Jangan membuat pin alamat kantor palsu** atau mencantumkan alamat yang tidak dapat diverifikasi oleh Google.
- Tetapkan **Area Layanan**:
  - `Kota Malang, Jawa Timur`
  - `Kabupaten Malang, Jawa Timur`
- Gunakan informasi konsisten dengan website:
  - Nama bisnis: `TaniBeras`
  - Nomor WhatsApp / Telepon resmi: `+62 851-9086-1712`
  - Website: `https://taniberas.com/id`
  - Kategori utama: *Rice Wholesaler* / *Grocery Delivery Service* (sesuaikan dengan operasional aktual).
- Lengkapi profil hanya dengan **data asli**: foto produk asli, foto kemasan 5 kg / 10 kg asli, dan jam layanan aktual saat sudah ditetapkan.
