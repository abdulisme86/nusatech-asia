# NusaTech — nusatech.asia

Situs company profile NusaTech (PT. Palapa Nusatech Asia), dibuat dengan
Next.js (App Router) dan dikonfigurasi sebagai static export agar bisa
di-deploy langsung di Cloudflare Pages.

## Menjalankan di lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Build statis

```bash
npm run build
```

Hasilnya ada di folder `out/` — inilah yang di-deploy ke Cloudflare Pages.

## Deploy ke Cloudflare Pages (via GitHub)

1. Push folder ini ke sebuah repo GitHub baru.
2. Di dashboard Cloudflare → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git**, pilih repo tersebut.
3. Isi pengaturan build:
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
4. Deploy. Cloudflare akan memberi domain `*.pages.dev` gratis.
5. Di tab **Custom domains**, tambahkan `nusatech.asia` dan `www.nusatech.asia`,
   lalu ikuti instruksi DNS (otomatis jika domain juga dikelola di Cloudflare).

## Struktur halaman

- `/` — beranda: hero, lima kelompok bisnis, produk NUSA Business Copilot, proses kerja
- `/services` — rincian lima kelompok bisnis
- `/about` — tentang NusaTech / PT. Palapa Nusatech Asia
- `/contact` — kontak (email + checklist informasi)

## Yang masih perlu diisi

- Logo final (saat ini memakai `public/logo.jpg` dengan badge putih — ganti
  dengan versi latar transparan bila tersedia, untuk hasil lebih rapi).
- Alamat email dan nomor kontak resmi.
- Form kontak saat ini hanya `mailto:` — hubungkan ke Cloudflare Pages
  Functions atau layanan form pihak ketiga bila ingin form terkirim langsung.
