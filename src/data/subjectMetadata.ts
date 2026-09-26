export interface SubjectInfo {
  name: string;
  category: 'Bahasa' | 'MIPA' | 'IPS' | 'Kejuruan/Umum' | 'Kesenian & PJOK';
  defaultFase: 'E' | 'F';
  defaultClass: 'X' | 'XI' | 'XII';
  suggestedTopics: string[];
  defaultCp: string;
  defaultTp: string;
}

export const SMA_SUBJECTS: SubjectInfo[] = [
  {
    name: 'Bahasa Inggris',
    category: 'Bahasa',
    defaultFase: 'F',
    defaultClass: 'XI',
    suggestedTopics: [
      'Dunia Pariwisata (Tourism & Destination Guide)',
      'Analytical Exposition on Environmental Issues',
      'Hortatory Exposition in Digital Era',
      'Narrative Folktales and Cultural Legends',
      'Procedure Text: Local Culinary Recipes'
    ],
    defaultCp: 'Pada akhir Fase F, peserta didik menggunakan teks lisan, tulisan dan visual dalam bahasa Inggris untuk berkomunikasi sesuai dengan situasi, tujuan, dan pemirsa/pembacanya dalam konteks pariwisata, lingkungan, dan kehidupan sosial kemasyarakatan.',
    defaultTp: 'Murid mampu memahami ide pokok dan detail penting dari teks lisan atau tulisan berbahasa Inggris terkait dunia pariwisata (misalnya percakapan turis, panduan wisata, atau promosi destinasi).'
  },
  {
    name: 'Kimia',
    category: 'MIPA',
    defaultFase: 'F',
    defaultClass: 'XII',
    suggestedTopics: [
      'Sifat Koligatif Larutan',
      'Reaksi Redoks dan Elektrokimia',
      'Kinetika Reaksi Kimia',
      'Termokimia dan Entalpi',
      'Senyawa Karbon dan Makromolekul'
    ],
    defaultCp: 'Pada akhir Fase F, peserta didik memiliki kemampuan memahami konsep kimia dasar hingga terapan mencakup stoikiometri, energetika, laju reaksi, sifat koligatif larutan, elektrokimia, dan kimia organik melalui pendekatan inkuiri dan praktikum.',
    defaultTp: 'Setelah melalui proses pembelajaran, murid mampu menjelaskan fenomena daya hantar listrik dan penurunan titik beku pada sifat koligatif larutan serta memodelkan penerapannya dalam kehidupan sehari-hari.'
  },
  {
    name: 'Biologi',
    category: 'MIPA',
    defaultFase: 'E',
    defaultClass: 'X',
    suggestedTopics: [
      'Keanekaragaman Hayati Hutan Tropis Tolitoli',
      'Ekosistem Pesisir & Mangrove Lampasio',
      'Perubahan Lingkungan & Pengelolaan Sampah',
      'Bioteknologi Konvensional Produk Fermentasi',
      'Virus dan Peranannya dalam Kehidupan'
    ],
    defaultCp: 'Pada akhir Fase E, peserta didik memiliki kemampuan mengidentifikasi keanekaragaman hayati, menganalisis interaksi komponen ekosistem, serta merancang solusi atas permasalahan lingkungan lokal.',
    defaultTp: 'Murid mampu mengidentifikasi tipe keanekaragaman hayati gen, jenis, dan ekosistem di wilayah Lampasio serta merumuskan upaya pelestariannya secara kolaboratif.'
  },
  {
    name: 'Fisika',
    category: 'MIPA',
    defaultFase: 'F',
    defaultClass: 'XI',
    suggestedTopics: [
      'Termodinamika dan Konversi Energi',
      'Fluida Statis dan Dinamis dalam Kehidupan',
      'Gelombang Mekanik & Akustik',
      'Gerak Melingkar & Gravitasi Newton',
      'Energi Terbarukan Berbasis Potensi Lokal'
    ],
    defaultCp: 'Pada akhir Fase F, peserta didik mampu menerapkan prinsip-prinsip mekanika, termodinamika, gelombang, dan listrik untuk menganalisis fenomena alamiah dan teknologi di lingkungan sekitarnya.',
    defaultTp: 'Murid mampu menganalisis hukum-hukum termodinamika serta mengevaluasi efisiensi konversi energi panas menjadi kerja mekanik dalam sistem mesin pendingin atau motor bakar.'
  },
  {
    name: 'Matematika',
    category: 'MIPA',
    defaultFase: 'F',
    defaultClass: 'XI',
    suggestedTopics: [
      'Transformasi Geometri dalam Ornamen Budaya Tolitoli',
      'Fungsi Komposisi dan Fungsi Invers',
      'Statistika dan Analisis Data Kependudukan',
      'Peluang Kejadian Majemuk',
      'Barisan dan Deret Geometri'
    ],
    defaultCp: 'Pada akhir Fase F, peserta didik dapat memodelkan fenomena nyata dengan fungsi, matriks, transformasi geometri, serta menafsirkan data statistik untuk pengambilan keputusan.',
    defaultTp: 'Murid mampu menentukan hasil translasi, refleksi, rotasi, dan dilatasi pada bidang koordinat serta menerapkannya dalam menganalisis motif tenun atau arsitektur tradisional.'
  },
  {
    name: 'Bahasa Indonesia',
    category: 'Bahasa',
    defaultFase: 'E',
    defaultClass: 'X',
    suggestedTopics: [
      'Teks Laporan Hasil Observasi (LHO) Lingkungan Alam',
      'Teks Eksposisi Isu Lingkungan dan Pesisir',
      'Teks Anekdot Kritik Sosial Beradab',
      'Teks Negosiasi Perdagangan Hasil Bumi',
      'Teks Biografi Tokoh Inspiratif Daerah'
    ],
    defaultCp: 'Pada akhir Fase E, peserta didik mampu mengevaluasi dan mengkreasi informasi berupa gagasan, pikiran, perasaan, atau pesan yang akurat dari berbagai tipe teks lisan dan tulis.',
    defaultTp: 'Murid mampu menganalisis struktur dan kaidah kebahasaan teks Laporan Hasil Observasi (LHO) berdasarkan objek lingkungan sekolah SMA Negeri 1 Lampasio.'
  },
  {
    name: 'Ekonomi',
    category: 'IPS',
    defaultFase: 'F',
    defaultClass: 'XI',
    suggestedTopics: [
      'Pendapatan Nasional dan Kesejahteraan Masyarakat',
      'Ketenagakerjaan dan Upah Minimum Regional',
      'Inflasi dan Kebijakan Moneter',
      'APBN dan APBD dalam Pembangunan Daerah',
      'Koperasi dan Pemberdayaan UMKM Tolitoli'
    ],
    defaultCp: 'Pada akhir Fase F, peserta didik memahami konsep ekonomi makro dan mikro, kebijakan fiskal moneter, serta mampu merancang simulasi usaha ekonomi kreatif berbasis potensi lokal.',
    defaultTp: 'Murid mampu menghitung pendapatan nasional dengan pendekatan produksi, pendapatan, dan pengeluaran serta menganalisis distribusinya bagi masyarakat pedesaan.'
  },
  {
    name: 'Geografi',
    category: 'IPS',
    defaultFase: 'F',
    defaultClass: 'XI',
    suggestedTopics: [
      'Posisi Strategis Indonesia & Poros Maritim',
      'Flora dan Fauna Endemik Wallacea Sulawesi',
      'Mitigasi Bencana Gempa Bumi dan Tsunami Pesisir',
      'Dinamika Kependudukan dan Bonus Demografi',
      'Pengelolaan Sumber Daya Alam Berkelanjutan'
    ],
    defaultCp: 'Pada akhir Fase F, peserta didik mampu menganalisis fenomena geosfer secara spasial dan ekologis serta merumuskan strategi adaptasi dan mitigasi kebencanaan.',
    defaultTp: 'Murid mampu mengidentifikasi karakteristik kerawanan bencana pesisir di Sulawesi Tengah dan merancang jalur evakuasi mandiri berbasis peta lingkungan sekitar.'
  },
  {
    name: 'Sosiologi',
    category: 'IPS',
    defaultFase: 'F',
    defaultClass: 'XI',
    suggestedTopics: [
      'Kelompok Sosial dan Dinamika Komunitas',
      'Permasalahan Sosial Akibat Eksklusi dan Kemiskinan',
      'Harmoni Sosial dan Integrasi Antarsuku Tolitoli',
      'Konflik dan Resolusi Berbasis Kearifan Lokal',
      'Globalisasi dan Ketahanan Budaya Lokal'
    ],
    defaultCp: 'Pada akhir Fase F, peserta didik mampu memahami pembentukan kelompok sosial, memetakan potensi konflik, dan mendorong terbentuknya harmoni sosial inklusif.',
    defaultTp: 'Murid mampu mengidentifikasi ragam ikatan sosial di masyarakat Lampasio serta menganalisis faktor penguat integrasi antarkelompok masyarakat.'
  },
  {
    name: 'Sejarah',
    category: 'IPS',
    defaultFase: 'F',
    defaultClass: 'XI',
    suggestedTopics: [
      'Perlawanan Rakyat Tolitoli Terhadap Kolonialisme',
      'Jejak Kerajaan di Sulawesi Tengah',
      'Pergerakan Nasional dan Lahirnya Sumpah Pemuda',
      'Proklamasi Kemerdekaan dan Pembentukan NKRI',
      'Peristiwa Perjuangan Mempertahankan Kemerdekaan'
    ],
    defaultCp: 'Pada akhir Fase F, peserta didik mampu menganalisis peristiwa sejarah dari masa kolonialisme hingga kemerdekaan dengan keterampilan berpikir kritis dan kesadaran sejarah.',
    defaultTp: 'Murid mampu menganalisis latar belakang dan dampak perlawanan rakyat Tolitoli terhadap monopoli kolonial Belanda dengan perspektif empati sejarah.'
  },
  {
    name: 'Pendidikan Pancasila',
    category: 'Kejuruan/Umum',
    defaultFase: 'F',
    defaultClass: 'XI',
    suggestedTopics: [
      'Demokrasi Berdasarkan Pancasila dan Musyawarah Mufakat',
      'Harmoni Hak dan Kewajiban Warga Negara',
      'Bhinneka Tunggal Ika dalam Kehidupan Bermasyarakat',
      'Pencegahan Pelanggaran Hak Asasi Manusia',
      'Kedaulatan Wilayah NKRI di Daerah Terluar'
    ],
    defaultCp: 'Pada akhir Fase F, peserta didik menganalisis dinamika demokrasi dan penegakan hukum berdasarkan UUD NRI Tahun 1945 serta berkomitmen menjaga keutuhan bangsa.',
    defaultTp: 'Murid mampu mengevaluasi penerapan musyawarah mufakat dalam pengambilan keputusan di lingkungan sekolah dan komunitas warga Lampasio.'
  },
  {
    name: 'Informatika',
    category: 'MIPA',
    defaultFase: 'E',
    defaultClass: 'X',
    suggestedTopics: [
      'Berpikir Komputasional: Algoritma Pencarian & Pengurutan',
      'Literasi Digital dan Keamanan Data Pribadi',
      'Analisis Data dengan Spreadsheet Kolaboratif',
      'Pemrograman Sederhana Blok / Python Pemula',
      'Dampak Sosial Informatika di Masyarakat Pedesaan'
    ],
    defaultCp: 'Pada akhir Fase E, peserta didik mampu menerapkan berpikir komputasional dalam menyelesaikan persoalan serta memanfaatkan perangkat teknologi informasi secara produktif dan aman.',
    defaultTp: 'Murid mampu mendekomposisi masalah sehari-hari dan menyusun langkah algoritma penyelesaian yang sistematis menggunakan diagram alir (flowchart).'
  },
  {
    name: 'PJOK',
    category: 'Kesenian & PJOK',
    defaultFase: 'E',
    defaultClass: 'X',
    suggestedTopics: [
      'Kebugaran Jasmani dan Pola Hidup Sehat',
      'Permainan Bola Besar: Sepak Bola dan Bola Voli',
      'Atletik: Lari Jarak Pendek dan Lompat Jauh',
      'Senam Irama dan Koordinasi Gerak',
      'Pencegahan Cedera Olahraga dan Pertolongan Pertama'
    ],
    defaultCp: 'Pada akhir Fase E, peserta didik mempraktikkan keterampilan gerak spesifik, memelihara kebugaran jasmani, dan menjunjung nilai sportivitas serta keselamatan.',
    defaultTp: 'Murid mampu menganalisis dan mempraktikkan keterampilan teknik dasar passing dan servis dalam permainan bola voli dengan koordinasi tubuh yang baik.'
  },
  {
    name: 'Seni Budaya',
    category: 'Kesenian & PJOK',
    defaultFase: 'E',
    defaultClass: 'X',
    suggestedTopics: [
      'Apresiasi Karya Seni Rupa Daerah Tolitoli',
      'Musik Tradisional Sulawesi Tengah & Instrumen Lokal',
      'Ragam Gerak Tari Tradisional Etnis Tolitoli',
      'Eksplorasi Warna Alami dan Motif Tenun Lokal',
      'Pameran Mini Karya Seni Ramah Lingkungan'
    ],
    defaultCp: 'Pada akhir Fase E, peserta didik mampu mengapresiasi dan menciptakan karya seni yang mencerminkan identitas budaya lokal dan nilai-nilai estetika.',
    defaultTp: 'Murid mampu mengidentifikasi unsur visual, bahan, dan makna filosofis ragam ornamen tradisional Tolitoli serta membuat sketsa motif kreasi baru.'
  }
];

export const BLOOM_LEVELS = [
  { code: 'C1', name: 'Mengingat (Remembering)', verbs: 'Mengenali, menyebutkan, mendaftar, mengulang, mencocokkan' },
  { code: 'C2', name: 'Memahami (Understanding)', verbs: 'Menjelaskan, menerangkan, merangkum, mengelompokkan, mengidentifikasi ide pokok' },
  { code: 'C3', name: 'Mengaplikasikan (Applying)', verbs: 'Menggunakan, mempraktikkan, mensimulasikan, menghitung, mendemonstrasikan' },
  { code: 'C4', name: 'Menganalisis (Analyzing)', verbs: 'Membandingkan, menghubungkan, menelaah, membedakan, mendekomposisi' },
  { code: 'C5', name: 'Mengevaluasi (Evaluating)', verbs: 'Menilai, mengkritisi, menyimpulkan, memutuskan, memberi argumen' },
  { code: 'C6', name: 'Mencipta (Creating)', verbs: 'Merancang, menyusun, membuat, memproduksi, memodifikasi solusi' }
];

export const PROFIL_PELAJAR_DIMENSIONS = [
  { id: 1, name: 'Keimanan dan Ketakwaan Terhadap Tuhan YME' },
  { id: 2, name: 'Kewargaan' },
  { id: 3, name: 'Penalaran Kritis' },
  { id: 4, name: 'Kreativitas' },
  { id: 5, name: 'Kolaborasi' },
  { id: 6, name: 'Kemandirian' },
  { id: 7, name: 'Kesehatan' },
  { id: 8, name: 'Komunikasi' }
];
