# KataNusa v0.1.0 — Laporan fondasi

Tanggal: 13 Desember 2026

## Hasil
Fondasi aplikasi web independen dibuat dengan HTML, CSS dan JavaScript ES modules tanpa backend atau dependensi runtime. Arsitektur terinspirasi Siap Ausbildung, namun implementasi dan materi ditulis baru. Identitas KataNusa memakai warna merah tanah, krem, dan hijau. Bahasa pengantar awal adalah Inggris (usulan desain produk).

Konten nyata: A1 Unit 1, empat pelajaran, 35 entri kosakata, 17 baris dialog, dan 12 soal. Roadmap seluruh level 64 unit dan target 256 pelajaran. A1 Unit 2 dan seterusnya tidak tersedia dan ditampilkan sebagai rencana. Kuis, kartu kosakata, penyimpanan lokal, ekspor progres JSON, serta PWA manifest/service worker diimplementasikan. Fitur audio membutuhkan suara bahasa Indonesia yang terpasang pada perangkat; belum ada rekaman. Impor progres, autentikasi, dan sinkronisasi antarperangkat belum diimplementasikan.

## Verifikasi
- PASS: 9 tes Node.js (struktur kurikulum, ID, kunci jawaban, kosakata, hasil kuis, data progres dan kartu, kegagalan penyimpanan dan normalisasi data).
- PASS: sintaks modul aplikasi dan service worker (`node --check`).
- PASS: server HTTP lokal memuat 8 aset offline; manifest berscope relatif dan referensi HTML tersedia.
- BLOCKED: smoke test Chromium/Playwright tidak dapat meluncurkan browser karena `/usr/bin/chromium` merupakan wrapper yang mengarah ke binary `/usr/lib/chromium/chromium` yang tidak ada di workspace. Skrip yang mencakup navigasi, kuis, kartu, progres, unduhan, roadmap C2, cache offline, dan overflow enam rute ponsel disertakan, tetapi belum berhasil dijalankan. Tidak ada klaim verifikasi visual atau PWA runtime.
- NOT RUN: audit aksesibilitas end-to-end, validasi konten oleh pengajar BIPA, dan GitHub Actions (konfigurasi disertakan, tetapi belum dipublikasikan).

## Langkah berikutnya
1. Konfirmasi lisensi proyek dan visibilitas repo serta cek nama/merek.
2. Buat repo GitHub independen, jalankan CI dan smoke test browser pada lingkungan yang lengkap.
3. Audit UI/aksesibilitas dan validasi Unit 1. Lengkapi kurikulum A1 dengan matriks CEFR/BIPA dan review penutur asli/pengajar.
4. Lanjutkan A2–C2 bertahap, tanpa mengklaim tersedia sebelum lulus quality gate.

Tidak ada perubahan pada Siap Ausbildung. Tidak ada repositori remote atau deployment publik yang dibuat dalam tahap ini.
