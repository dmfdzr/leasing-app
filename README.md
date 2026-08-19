# IMS Finance

Aplikasi leasing kendaraan berbasis Next.js untuk membuat kontrak pembiayaan, menghasilkan jadwal angsuran, mencatat pembayaran penuh, serta menghitung laporan jatuh tempo dan denda.

## Menjalankan mode demo

Mode demo menggunakan repository in-memory dan tidak memerlukan Supabase. Data kembali ke seed setiap proses server dimulai ulang.

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Seed awal berisi kontrak `AGR00001 / SUGUS`, jadwal 18 bulan, dan pembayaran Januari–Mei 2024.

## Konfigurasi

Salin `.env.example` menjadi `.env.local`.

```env
DATA_SOURCE="memory"
APP_TIME_ZONE="Asia/Jakarta"
```

Nilai sumber data:

- `memory`: demo volatil tanpa database, termasuk untuk preview production seperti Vercel;
- `prisma`: PostgreSQL melalui Prisma untuk data production yang persisten.

Pada production, `DATA_SOURCE` wajib diatur secara eksplisit. Untuk demo Vercel, tambahkan environment variable `DATA_SOURCE=memory`. Setiap instance serverless memiliki memory sendiri, sehingga kontrak atau pembayaran baru dapat hilang saat cold start dan tidak dijamin konsisten antar-request.

Untuk Supabase, isi `DATABASE_URL` dengan pooled runtime connection dan `DIRECT_URL` dengan direct connection untuk Prisma CLI. Jangan memakai prefix `NEXT_PUBLIC_` pada kredensial database.

```bash
npm run prisma:generate
npm run prisma:migrate:deploy
npm run prisma:seed
```

## Verifikasi

```bash
npm run lint
npm run typecheck
npm run test
npm run prisma:validate
npm run build
```

Regression test memastikan kasus assessment menghasilkan:

- tujuh angsuran jatuh tempo senilai Rp90.349.000 per 14 Agustus 2024;
- keterlambatan 50 dan 20 hari untuk angsuran ke-6 dan ke-7;
- total denda Rp903.490.

## Struktur utama

- `app/`: route, Server Components, loading/error states;
- `features/`: domain finansial dan application services;
- `repositories/memory/`: adapter demo serta seed;
- `repositories/prisma/`: adapter Supabase PostgreSQL;
- `prisma/`: schema, migration, dan seed production;
- `components/`: UI primitives dan komponen fitur.

Keputusan arsitektur dan implementasi terdokumentasi di `docs/superpowers/`.
