# King Massage Jakarta Pusat — Blog & Landing Page SEO (`massage.my.id`)

Landing page dan blog resmi **King Massage Jakarta Pusat** yang dirancang sebagai subdomain dari domain utama **`massage.my.id`**, dengan optimasi SEO lokal untuk 5 wilayah DKI Jakarta.

- **Subdomain Utama**: `https://jakartapusat.massage.my.id`
- **Jaringan Wilayah**: Jakarta Pusat, Jakarta Selatan, Jakarta Timur, Jakarta Barat, dan Jakarta Utara
- **Operasional**: Buka 24 Jam Setiap Hari
- **Keunggulan**: Gratis Transportasi & Bebas Pilih Foto Terapis
- **WhatsApp Resmi**: `0882-9779-9597` (`https://wa.me/6288297799597`)
- **Penulis Blog**: Doni Manason

---

## Fitur Utama

- **Optimasi SEO Lokal & Schema.org JSON-LD**
  - Meta tag lengkap (`title`, `description`, `keywords`, `canonical`, `geo.region: ID-JK`, `geo.placename: Jakarta Pusat`).
  - OpenGraph & Twitter Card untuk pratinjau tautan yang rapi saat dibagikan.
  - Data terstruktur `WebSite`, `HealthAndBeautyBusiness`, `Blog`, dan `FAQPage`.
  - Judul & deskripsi halaman otomatis mengikuti wilayah Jakarta atau artikel yang sedang dibuka.
- **Layanan & Tarif Transparan** — 4 paket pijat (Traditional Full Body, Pijat Relaksasi & Reflexology, Deep Tissue & Totok Wajah, Aromatherapy Spa & Lulur) sudah termasuk gratis transportasi.
- **Bebas Pilih Foto Terapis** — Galeri profil terapis dengan filter berdasarkan 5 wilayah Jakarta, pratinjau foto, dan tombol pemilihan langsung ke formulir pemesanan.
- **Jaringan 5 Subdomain Wilayah Jakarta**
  - `jakartapusat.massage.my.id`
  - `jakartaselatan.massage.my.id`
  - `jakartatimur.massage.my.id`
  - `jakartabarat.massage.my.id`
  - `jakartautara.massage.my.id`
- **Blog & Artikel Berita** — 6 artikel panduan relaksasi dan informasi area oleh **Doni Manason**, lengkap dengan filter kategori, pencarian kata kunci, dan tampilan baca artikel.
- **Formulir Pemesanan WhatsApp** — Validasi otomatis, penyalinan pesan, dan tautan langsung ke `wa.me/6288297799597` berisi detail paket, wilayah, alamat/hotel, dan pilihan terapis.

---

## Struktur Proyek

```text
├── .github/workflows/
│   └── deploy.yml          # CI & deployment otomatis ke GitHub Pages
├── index.html              # Metadata SEO, font Google, dan JSON-LD
├── metadata.json           # Nama & deskripsi aplikasi
├── package.json            # Dependensi & skrip npm
├── vite.config.ts          # Konfigurasi Vite + salin aset src/assets ke dist
└── src/
    ├── assets/images/      # Aset foto spa & terapis
    ├── components/         # Komponen UI (Header, Hero, Services, Therapists, Areas, Blog, Booking, FAQ, Footer)
    ├── data/content.ts     # Data wilayah, layanan, terapis, artikel Doni Manason, FAQ
    ├── utils/massage.ts    # Logika format harga, validasi form, URL WhatsApp, filter
    └── utils/massage.test.ts # Unit test dengan node:test
```

---

## Pengembangan Lokal

Pastikan Node.js **20+** sudah terpasang.

```bash
# 1. Install dependensi
npm install

# 2. Jalankan server pengembangan (port 3000)
npm run dev

# 3. Pemeriksaan tipe TypeScript
npm run lint

# 4. Jalankan unit test
npx tsx --test src/utils/massage.test.ts

# 5. Build produksi ke folder dist/
npm run build
```

---

## Deployment Subdomain (`jakartapusat.massage.my.id`) via GitHub Pages

Repository ini dilengkapi workflow GitHub Actions di `.github/workflows/deploy.yml` yang otomatis menjalankan pengecekan kode, unit test, build, serta deploy ke GitHub Pages setiap kali ada push ke branch `main`.

1. Push kode ini ke repository GitHub Anda.
2. Buka **Settings → Pages** pada repository GitHub.
3. Pada **Build and deployment → Source**, pilih **GitHub Actions**.
4. Pada **Custom domain**, masukkan `jakartapusat.massage.my.id` lalu aktifkan **Enforce HTTPS**.
5. Pada panel DNS domain `massage.my.id`, tambahkan record **CNAME**:
   - **Host / Name**: `jakartapusat`
   - **Value / Target**: `<username-github-anda>.github.io`

Untuk subdomain wilayah lain (`jakartaselatan`, `jakartatimur`, `jakartabarat`, `jakartautara`), Anda dapat mengarahkan record DNS ke deployment atau repository masing-masing subdomain.

---

## Kontak & Kepemilikan Konten

- **WhatsApp Resmi (24 Jam)**: `0882-9779-9597`
- **Penulis & Editor Blog**: Doni Manason
- **Domain Induk**: `massage.my.id`
