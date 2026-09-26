import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json({ limit: '10mb' }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', school: 'SMA Negeri 1 Lampasio' });
});

// Gemini AI PPM Generation endpoint
app.post('/api/generate-ppm', async (req, res) => {
  try {
    const {
      schoolName = 'SMA Negeri 1 Lampasio',
      subject = 'Bahasa Inggris',
      grade = 'XI',
      fase = 'F',
      duration = '3 x Tatap Muka (3 x 45 Menit = 135 Menit)',
      studentLevel = 'Sangat Dasar / Basic',
      learningObjectives = 'Murid mampu memahami ide pokok dan detail penting dari teks lisan atau tulisan berbahasa Inggris terkait dunia pariwisata (misalnya percakapan turis, panduan wisata, atau promosi destinasi).',
      topic = 'Dunia Pariwisata (Tourism & Destination Guide)',
      selectedDimensions = [1, 3, 4, 5, 8],
      teacherName = 'Guru Mata Pelajaran, S.Pd.',
      teacherNip = '198501012010011005',
      principalName = 'Drs. H. Syamsuddin, M.Pd.',
      principalNip = '196805121994031008',
      semester = 'Ganjil',
      academicYear = '2025/2026',
      city = 'Lampasio',
      customPrompt = ''
    } = req.body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY tidak ditemukan di environment server.'
      });
    }

    const ai = new GoogleGenAI({ apiKey });

    const systemInstruction = `Anda adalah pakar kurikulum SMA Negeri 1 Lampasio, Kabupaten Tolitoli, Sulawesi Tengah, Indonesia.
Tugas Anda adalah merancang dokumen resmi "PERENCANAAN PEMBELAJARAN MENDALAM (PPM)" standar Kurikulum Merdeka yang mengintegrasikan Pendekatan Mendalam (Deep Learning) dan Taksonomi BLOOM (C1-C6).
Gunakan bahasa Indonesia baku yang sistematis, inspiratif, dan siap langsung diimplementasikan guru di kelas.
PENTING: Kondisikan materi agar cocok untuk kemampuan peserta didik yang "${studentLevel}", berikan scaffolding bertahap, analogi kontekstual kearifan lokal Tolitoli/Sulawesi Tengah (misalnya wisata Pantai Lalos, Tanjung Batu, kepulauan Simatang, perkebunan cengkeh Tolitoli) dan petunjuk yang jelas.

Format luaran WAJIB berupa objek JSON valid dengan struktur data berikut:
{
  "title": "Judul PPM lengkap",
  "metadata": {
    "satuanPendidikan": "${schoolName}",
    "mataPelajaran": "${subject}",
    "kelas": "${grade}",
    "fase": "${fase}",
    "semester": "${semester}",
    "tahunPelajaran": "${academicYear}",
    "alokasiWaktu": "${duration}",
    "guru": "${teacherName}",
    "nipGuru": "${teacherNip}",
    "kepalaSekolah": "${principalName}",
    "nipKepalaSekolah": "${principalNip}",
    "kota": "${city}",
    "tanggalDokumen": "1 Juli 2025"
  },
  "identifikasi": {
    "pesertaDidik": "Deskripsi mendalam karakteristik murid, tingkat kesiapan ${studentLevel}, scaffolding yang diberikan, serta gaya belajar",
    "materiPelajaran": "Uraian lingkup materi pokok secara terstruktur",
    "dimensiProfilLulusan": [
      { "id": 1, "name": "Keimanan dan Ketakwaan Terhadap Tuhan YME", "selected": true, "keterangan": "Uraian integrasi" },
      { "id": 2, "name": "Kewargaan", "selected": false, "keterangan": "" },
      { "id": 3, "name": "Penalaran Kritis", "selected": true, "keterangan": "Uraian integrasi" },
      { "id": 4, "name": "Kreativitas", "selected": true, "keterangan": "Uraian integrasi" },
      { "id": 5, "name": "Kolaborasi", "selected": true, "keterangan": "Uraian integrasi" },
      { "id": 6, "name": "Kemandirian", "selected": false, "keterangan": "" },
      { "id": 7, "name": "Kesehatan", "selected": false, "keterangan": "" },
      { "id": 8, "name": "Komunikasi", "selected": true, "keterangan": "Uraian integrasi" }
    ]
  },
  "desainPembelajaran": {
    "capaianPembelajaran": "Rumusan Capaian Pembelajaran (CP) resmi sesuai Fase",
    "tujuanPembelajaran": "Tujuan Pembelajaran (TP) berbasis Taksonomi Bloom berjenjang",
    "topikPembelajaran": "${topic}",
    "lintasDisiplinIlmu": ["Disiplin 1 (alasan integrasi)", "Disiplin 2 (alasan integrasi)"],
    "praktikPedagogis": {
      "metode": "Metode spesifik yang berpusat pada siswa",
      "berkesadaran": "Aktivitas berkesadaran (mindfulness) untuk siswa",
      "bermakna": "Konteks dunia nyata & makna pembelajaran bagi siswa",
      "menggembirakan": "Aktivitas joyful & interaktif tanpa beban kecemasan"
    },
    "kemitraanPembelajaran": ["Mitra 1", "Mitra 2", "Mitra 3"],
    "lingkunganPembelajaran": {
      "ruangKelas": "Pengaturan ruang kelas fisik",
      "laboratoriumAtauRuangPraktik": "Pemanfaatan ruang praktik/outdoor",
      "ruangVirtual": "Media digital/video/audio",
      "budayaBelajar": {
        "penalaranKritis": "Bagaimana dilatih",
        "kreativitas": "Bagaimana dirangsang",
        "komunikasi": "Bagaimana diasah"
      }
    },
    "pemanfaatanDigital": ["Aplikasi/Tools 1", "Aplikasi/Tools 2"]
  },
  "pengalamanBelajar": [
    {
      "pertemuan": "Pertemuan 1",
      "alokasi": "45 Menit",
      "fokus": "Eksplorasi Konsep & Scaffolding Kosa Kata Dasar",
      "kegiatanAwal": {
        "durasi": "10 Menit",
        "apersepsi": ["Poin apersepsi 1", "Poin apersepsi 2"],
        "pertanyaanPemantik": ["Pertanyaan 1", "Pertanyaan 2", "Pertanyaan 3"]
      },
      "kegiatanInti": {
        "durasi": "30 Menit",
        "tahapMemahami": ["Langkah memahami 1", "Langkah memahami 2"],
        "tahapMengaplikasi": ["Langkah mengaplikasi 1", "Langkah mengaplikasi 2"],
        "tahapMerefleksi": ["Langkah merefleksi 1", "Langkah merefleksi 2"]
      },
      "kegiatanPenutup": {
        "durasi": "5 Menit",
        "langkah": ["Poin penutup 1", "Poin penutup 2"]
      }
    }
  ],
  "refleksiPembelajaran": {
    "refleksiSuasana": "Panduan refleksi suasana menggunakan kartu emoji perasaan (😊, 🤔, 😟, 💡)",
    "refleksiKonten": [
      { "aspek": "Konsep Dasar materi...", "bingung": "", "paham": "", "sangatPaham": "" }
    ]
  },
  "asesmenPembelajaran": {
    "asesmenAwal": {
      "teknik": "Pertanyaan Pemantik Lisan & Pengecekan Kesiapan Awal",
      "daftarPertanyaan": ["Pertanyaan diagnostik 1", "Pertanyaan diagnostik 2", "Pertanyaan diagnostik 3"]
    },
    "asesmenProses": {
      "teknik": "Observasi Keterlibatan & Diskusi Kolaboratif",
      "deskripsi": "Pengamatan keaktifan murid selama tahap memahami dan mengaplikasi"
    },
    "asesmenSumatif": {
      "teknik": "Tes Tertulis / Unjuk Kerja Akhir Pembelajaran",
      "soalUraian": [
        {
          "no": 1,
          "tingkatBloom": "C2 - Pemahaman",
          "soal": "Soal uraian nomor 1...",
          "kunciJawaban": "Kunci jawaban lengkap dan terperinci nomor 1..."
        },
        {
          "no": 2,
          "tingkatBloom": "C3 - Aplikasi",
          "soal": "Soal uraian nomor 2...",
          "kunciJawaban": "Kunci jawaban lengkap nomor 2..."
        }
      ]
    },
    "rubrikKognitif": [
      {
        "aspek": "Pemahaman Konsep",
        "kriteria": "Memahami konsep esensial materi",
        "skor1": "Deskripsi Skor 1 (Kurang)",
        "skor2": "Deskripsi Skor 2 (Cukup)",
        "skor3": "Deskripsi Skor 3 (Baik)",
        "skor4": "Deskripsi Skor 4 (Sangat Baik)"
      }
    ],
    "rubrikProyekAtauPraktik": [
      {
        "aspek": "Kreativitas & Kolaborasi",
        "kriteria": "Orisinalitas hasil karya dan kerjasama kelompok",
        "skor1": "Skor 1",
        "skor2": "Skor 2",
        "skor3": "Skor 3",
        "skor4": "Skor 4"
      }
    ],
    "checklistObservasi": [
      {
        "aspek": "Keaktifan Berdiskusi",
        "deskripsi": "Partisipasi aktif dalam diskusi kelompok",
        "skorScale": "1 = Tidak aktif, 2 = Kadang aktif, 3 = Aktif, 4 = Sangat aktif",
        "keterangan": "Observasi guru selama sesi interaktif"
      }
    ]
  },
  "glosarium": [
    { "istilah": "Istilah 1", "arti": "Definisi ramah pelajar" }
  ],
  "daftarPustaka": [
    "Buku referensi 1",
    "Buku referensi 2"
  ],
  "lkpd": {
    "judul": "LEMBAR KERJA PESERTA DIDIK (LKPD)",
    "petunjuk": "Petunjuk pengerjaan ramah siswa pemula",
    "aktivitas1": {
      "nama": "Aktivitas 1: Memahami (Scaffolding & Guided Exploration)",
      "instruksi": "Instruksi langkah demi langkah",
      "konten": "Materi soal latihan aktivitas 1",
      "kunci": "Kunci jawaban aktivitas 1"
    },
    "aktivitas2": {
      "nama": "Aktivitas 2: Mengaplikasi (Collaborative Task & Mini Project)",
      "instruksi": "Instruksi kerja kelompok kontekstual",
      "konten": "Lembar kerja aktivitas 2",
      "kunci": "Pedoman penilaian aktivitas 2"
    },
    "aktivitas3": {
      "nama": "Aktivitas 3: Refleksi & Penilaian Diri",
      "instruksi": "Instruksi evaluasi diri murid",
      "konten": "Daftar ceklis refleksi diri"
    }
  }
}`;

    const promptText = `Hasilkan modul PERENCANAAN PEMBELAJARAN MENDALAM (PPM) komprehensif untuk:
Sekolah: ${schoolName}
Mata Pelajaran: ${subject}
Kelas / Fase: ${grade} / ${fase}
Semester: ${semester}, Tahun Ajaran: ${academicYear}
Alokasi Waktu: ${duration}
Karakteristik Siswa: ${studentLevel} (harus disesuaikan agar mudah dipahami, tidak membuat siswa minder, menggunakan scaffolding bertahap)
Topik: ${topic}
Tujuan Pembelajaran: ${learningObjectives}
Dimensi Profil Lulusan yang diprioritaskan: ${selectedDimensions.join(', ')}
${customPrompt ? `Catatan Khusus Pengguna: ${customPrompt}` : ''}

Pastikan isi modul lengkap, mendalam, kaya contoh konkret, dan langsung siap dipakai serta dicetak oleh guru di SMAN 1 Lampasio.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: promptText,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        temperature: 0.3
      }
    });

    const outputText = response.text || '';
    const parsed = JSON.parse(outputText);
    return res.json({ success: true, data: parsed });
  } catch (error: any) {
    console.error('PPM Generation Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Gagal menghasilkan Perencanaan Pembelajaran Mendalam.'
    });
  }
});

// Setup Vite middleware in dev or static serving
async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';
  
  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const host = '0.0.0.0';
  app.listen(Number(port), host, () => {
    console.log(`PPM Generator Server running on http://${host}:${port}`);
  });
}

startServer();
