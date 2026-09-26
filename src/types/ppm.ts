export interface DimensionItem {
  id: number;
  name: string;
  selected: boolean;
  keterangan?: string;
}

export interface LearningStepSession {
  pertemuan: string;
  alokasi: string;
  fokus: string;
  kegiatanAwal: {
    durasi: string;
    apersepsi: string[];
    pertanyaanPemantik: string[];
  };
  kegiatanInti: {
    durasi: string;
    tahapMemahami: string[];
    tahapMengaplikasi: string[];
    tahapMerefleksi: string[];
  };
  kegiatanPenutup: {
    durasi: string;
    langkah: string[];
  };
}

export interface SoalSumatif {
  no: number;
  tingkatBloom: string; // e.g. "C2 - Pemahaman", "C3 - Aplikasi", "C4 - Analisis"
  soal: string;
  kunciJawaban: string;
}

export interface RubrikKognitifItem {
  aspek: string;
  kriteria: string;
  skor1: string;
  skor2: string;
  skor3: string;
  skor4: string;
}

export interface RubrikProyekItem {
  aspek: string;
  kriteria: string;
  skor1: string;
  skor2: string;
  skor3: string;
  skor4: string;
}

export interface ChecklistObservasiItem {
  aspek: string;
  deskripsi: string;
  skorScale: string;
  keterangan: string;
}

export interface RefleksiKontenItem {
  aspek: string;
  bingung?: string;
  paham?: string;
  sangatPaham?: string;
}

export interface GlosariumItem {
  istilah: string;
  arti: string;
}

export interface TeacherProfile {
  id: string;
  nama: string;
  nip: string;
  mataPelajaran?: string;
  satuanPendidikan?: string;
  kepalaSekolah?: string;
  nipKepalaSekolah?: string;
  kota?: string;
  isDefault?: boolean;
}

export interface LkpdActivity {
  nama: string;
  instruksi: string;
  konten: string;
  kunci?: string;
}

export interface LkpdData {
  judul: string;
  petunjuk: string;
  aktivitas1: LkpdActivity;
  aktivitas2: LkpdActivity;
  aktivitas3: LkpdActivity;
}

export interface PpmDocument {
  id: string;
  title: string;
  subjectCategory: 'Bahasa' | 'MIPA' | 'IPS' | 'Kejuruan/Umum' | 'Kesenian & PJOK';
  metadata: {
    satuanPendidikan: string;
    mataPelajaran: string;
    kelas: string;
    fase: string;
    semester: string;
    tahunPelajaran: string;
    alokasiWaktu: string;
    guru: string;
    nipGuru: string;
    kepalaSekolah: string;
    nipKepalaSekolah: string;
    kota: string;
    tanggalDokumen: string;
  };
  identifikasi: {
    pesertaDidik: string;
    materiPelajaran: string;
    dimensiProfilLulusan: DimensionItem[];
  };
  desainPembelajaran: {
    capaianPembelajaran: string;
    tujuanPembelajaran: string;
    topikPembelajaran: string;
    lintasDisiplinIlmu: string[];
    praktikPedagogis: {
      metode: string;
      berkesadaran: string;
      bermakna: string;
      menggembirakan: string;
    };
    kemitraanPembelajaran: string[];
    lingkunganPembelajaran: {
      ruangKelas: string;
      laboratoriumAtauRuangPraktik: string;
      ruangVirtual: string;
      budayaBelajar: {
        penalaranKritis: string;
        kreativitas: string;
        komunikasi: string;
      };
    };
    pemanfaatanDigital: string[];
  };
  pengalamanBelajar: LearningStepSession[];
  refleksiPembelajaran: {
    refleksiSuasana: string;
    refleksiKonten: RefleksiKontenItem[];
  };
  asesmenPembelajaran: {
    asesmenAwal: {
      teknik: string;
      daftarPertanyaan: string[];
    };
    asesmenProses: {
      teknik: string;
      deskripsi: string;
    };
    asesmenSumatif: {
      teknik: string;
      soalUraian: SoalSumatif[];
    };
    rubrikKognitif: RubrikKognitifItem[];
    rubrikProyekAtauPraktik: RubrikProyekItem[];
    checklistObservasi: ChecklistObservasiItem[];
  };
  glosarium: GlosariumItem[];
  daftarPustaka: string[];
  lkpd: LkpdData;
  updatedAt?: string;
  isAiGenerated?: boolean;
}
