# Product

<!-- uizze:product-schema 1 -->

## Platform

web

## Users

Pengguna utama adalah staf finance atau admin yang membuat kontrak pembiayaan kendaraan, memeriksa jadwal angsuran, mencatat pembayaran penuh, dan menyiapkan laporan jatuh tempo serta keterlambatan. Dalam konteks awal, aplikasi juga harus mudah dievaluasi dan dijelaskan saat technical assessment.

## Product Purpose

IMS Finance mengubah input kontrak menjadi snapshot pembiayaan dan jadwal angsuran yang konsisten, lalu menjaga hubungan yang dapat ditelusuri antara kontrak, kewajiban terjadwal, dan pembayaran. Produk berhasil ketika pengguna dapat memverifikasi nilai finansial, mencatat pembayaran, dan menghasilkan laporan historis dengan hasil yang tepat dan dapat direproduksi.

## Positioning

IMS Finance memusatkan kalkulasi finansial yang presisi dan status berbasis tanggal di domain server yang sama untuk mode demo maupun produksi. Data demo bukan hasil hardcode UI; alur kontrak, pembayaran, dan laporan tetap melewati use case yang sama dengan adapter PostgreSQL.

## Operating Context

Alur utama terdiri dari pembuatan kontrak, pemeriksaan ringkasan finansial, penelusuran jadwal bulanan, pencatatan pembayaran penuh per angsuran, dan pembuatan laporan berdasarkan tanggal acuan eksplisit. Mata uang operasional adalah Rupiah dan tanggal bisnis diperlakukan sebagai tanggal kalender tanpa waktu.

Mode demo memuat kontrak `AGR00001` untuk klien `SUGUS`, jadwal 18 bulan mulai 25 Januari 2024, serta pembayaran angsuran Januari–Mei. Data demo bersifat volatil dan kembali ke seed ketika proses server dimulai ulang.

## Capabilities and Constraints

- Membuat dan melihat kontrak pembiayaan kendaraan.
- Menghitung DP, pokok utang, bunga tahunan berdasarkan tenor, total bunga, total pembiayaan, dan angsuran.
- Membentuk satu jadwal per bulan tenor dengan rekonsiliasi angsuran terakhir.
- Mencatat tepat satu pembayaran penuh per angsuran.
- Menghasilkan laporan angsuran terjadwal yang jatuh tempo dan laporan angsuran belum dibayar yang terlambat.
- Menurunkan status dari pembayaran, tanggal jatuh tempo, dan tanggal acuan; status tidak disimpan permanen.
- Menggunakan Next.js App Router, TypeScript/TSX, Tailwind CSS, shadcn/ui, Prisma, dan Supabase PostgreSQL.
- Menggunakan adapter in-memory untuk demo dan Prisma untuk produksi.
- Tidak mencakup autentikasi kompleks, partial payment, payment gateway, credit scoring, approval workflow, accounting ledger, multi-currency, notification, atau public API.

## Brand Commitments

Nama produk adalah IMS Finance. Bahasa antarmuka adalah Bahasa Indonesia dengan register profesional, langsung, dan operasional. Pengguna harus dapat membedakan data demo yang volatil dari data produksi.

## Evidence on Hand

- Ketentuan produk: `PRD.md`.
- Aturan bisnis dan definition of done: `RULES.md`.
- Arsitektur aplikasi: `ARCHITECTURE.md`.
- Model data dan query assessment: `SCHEME.md`.
- Kebutuhan interface: `DESIGN.md`.
- Design spec yang disetujui: `docs/superpowers/specs/2026-08-18-ims-finance-application-design.md`.
- Kasus regression SUGUS: tujuh angsuran jatuh tempo senilai Rp90.349.000 dan total denda Rp903.490 per 14 Agustus 2024.
- Tidak ada logo, fotografi, testimonial, benchmark komersial, atau aset bukti lain yang boleh difabrikasi.

## Product Principles

1. Angka finansial harus tepat, dapat ditelusuri ke input, dan dapat direproduksi.
2. Tanggal laporan harus eksplisit agar hasil historis tidak berubah diam-diam.
3. Satu aturan domain melayani demo dan produksi agar kedua mode tidak menyimpang.
4. Alur admin harus ringkas dan mengutamakan keterbacaan dibanding dekorasi.
5. Batas MVP harus tetap jelas agar aplikasi mudah dirawat dan dijelaskan.

## Accessibility & Inclusion

Seluruh input memiliki label terlihat, status tidak hanya dibedakan dengan warna, tabel memakai struktur semantik, interaksi dapat digunakan dengan keyboard, fokus tetap terlihat, dan halaman tetap dapat digunakan pada layar mobile tanpa menyembunyikan data finansial penting.
