# Sistem Perencanaan Pembelajaran Mendalam (PPM) — SMA Negeri 1 Lampasio

Aplikasi penyusunan, pengelolaan, dan pencetakan **Perencanaan Pembelajaran Mendalam (PPM)** Kurikulum Merdeka berbasis Pendekatan *Deep Learning* (Berkesadaran, Bermakna, Menggembirakan) dan Taksonomi Bloom untuk **SMA Negeri 1 Lampasio, Kabupaten Tolitoli, Sulawesi Tengah**.

## Fitur Utama
- **Katalog 13 Mata Pelajaran (Fase E & F / Kelas X, XI, XII):** Dilengkapi modul siap pakai untuk Bahasa Inggris, Ekonomi, Bahasa Indonesia, Matematika, Biologi, Informatika, Fisika, Sejarah, Kimia, PJOK, Seni Budaya, Pendidikan Agama Islam, dan Pendidikan Agama Hindu.
- **Kelola Profil & Data Guru Otomatis:** Pilih atau tambah nama dan NIP guru pengampu serta Kepala Sekolah, lalu terapkan otomatis ke modul aktif maupun seluruh modul di katalog tanpa mengetik ulang.
- **Editor Modul Interaktif:** Edit identitas, tujuan pembelajaran, pengalaman belajar, asesmen formatif/sumatif, rubrik kognitif/proyek, dan LKPD secara langsung.
- **Generator PPM Berbasis AI:** Buat modul PPM baru untuk topik apa pun secara otomatis.
- **Ekspor & Cetak Resmi:** Unduh ke format **Microsoft Word (.doc)** siap edit atau cetak langsung ke **PDF / Kertas A4** lengkap dengan Kover Resmi dan Lembar Pengesahan.

---

## Cara Deploy Gratis ke Vercel (Dari GitHub)
1. Buka **[vercel.com](https://vercel.com)** dan masuk menggunakan akun **GitHub** Anda.
2. Klik **Add New...** -> **Project**, lalu pilih repositori ini (`ppm-sman1-lampasio`).
3. Pada bagian **Environment Variables**, tambahkan:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** *(Masukkan API Key Gemini Anda)*
4. Klik **Deploy**. Setelah selesai, bagikan tautan `.vercel.app` kepada seluruh guru SMA Negeri 1 Lampasio.
