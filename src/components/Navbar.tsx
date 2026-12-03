import React from 'react';
import { 
  Sparkles, 
  FileDown, 
  BookOpen, 
  Edit3, 
  Eye, 
  Copy, 
  Check, 
  Printer, 
  Compass, 
  FileText, 
  ChevronDown,
  UserCheck,
  Share2,
  Calendar,
  CalendarRange
} from 'lucide-react';
import { AppDocumentView, PpmDocument } from '../types/ppm';

interface NavbarProps {
  doc: PpmDocument;
  activeView: AppDocumentView;
  onChangeView: (view: AppDocumentView) => void;
  onOpenGenerator: () => void;
  onOpenBrowser: () => void;
  onOpenEditor: () => void;
  onOpenTeacherModal: () => void;
  onOpenShareModal: () => void;
  isEditing: boolean;
  onPrint: () => void;
  onExportWord: () => void;
  onCopyText: () => void;
  copied: boolean;
  savedCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  doc,
  activeView,
  onChangeView,
  onOpenGenerator,
  onOpenBrowser,
  onOpenEditor,
  onOpenTeacherModal,
  onOpenShareModal,
  isEditing,
  onPrint,
  onExportWord,
  onCopyText,
  copied,
  savedCount
}) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs no-print">
      
      {/* 1. Baris Informasi Resmi Lembaga (Kemdikbudristek / SMAN 1 Lampasio) */}
      <div className="bg-slate-900 text-white px-4 py-1.5 text-xs flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400"></span>
          <span className="font-semibold tracking-wide">
            Perencanaan Pembelajaran Mendalam (PPM), Prota &amp; Promes
          </span>
          <span className="text-slate-500 hidden sm:inline">|</span>
          <span className="text-slate-300 hidden sm:inline">
            @copyright 2026 by hamdani
          </span>
        </div>
        <div className="flex items-center gap-2 text-slate-300">
          <span className="bg-slate-800 px-2 py-0.5 rounded text-[11px] text-sky-300 border border-slate-700">
            Kurikulum Merdeka
          </span>
        </div>
      </div>

      {/* 2. Baris Identitas Sekolah & Rincian Modul Aktif */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100">
        
        {/* Identitas Brand / Generator */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 flex items-center justify-center text-white shadow-xs shrink-0 ring-1 ring-sky-200/50">
            <Sparkles className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-slate-900 text-base sm:text-lg leading-tight tracking-tight">
                Modul Generator By Hamdani
              </h1>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Perencanaan Pembelajaran Mendalam (PPM) &bull; Kurikulum Merdeka
            </p>
          </div>
        </div>

        {/* Badge Modul Sedang Dibuka */}
        <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200 px-3.5 py-1.5 rounded-xl shadow-2xs">
          <div className="w-2.5 h-2.5 rounded-full bg-sky-600"></div>
          <div className="text-left">
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-slate-500 font-medium">Modul Aktif:</span>
              <strong className="text-xs font-bold text-slate-900">
                {doc.metadata.mataPelajaran}
              </strong>
              <span className="bg-sky-100 text-sky-800 text-[10px] px-1.5 py-0.5 rounded font-bold">
                Kelas {doc.metadata.kelas} ({doc.metadata.fase})
              </span>
            </div>
            <p className="text-[11px] text-slate-600 truncate max-w-xs sm:max-w-sm">
              Topik: {doc.desainPembelajaran.topikPembelajaran} ({doc.metadata.alokasiWaktu})
            </p>
          </div>
        </div>

      </div>

      {/* 3. Baris Menu & Kontrol Aksi Terpusat (Sangat Rapi & Terstruktur Sesuai Fungsi) */}
      <div className="bg-slate-50/90 border-b border-slate-200 px-4 sm:px-6 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-y-2 gap-x-4">
          
          {/* Sisi Kiri: Kelompok Aksi Dokumen (Buat, Cari, Edit) */}
          <div className="flex items-center flex-wrap gap-2">
            
            {/* Tombol Generate AI Baru */}
            <button
              type="button"
              onClick={onOpenGenerator}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white text-xs font-bold shadow-xs hover:shadow transition-all cursor-pointer"
              title="Buat Modul PPM Baru Menggunakan AI"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Generate AI Baru</span>
            </button>

            {/* Tombol Katalog Semua Mapel */}
            <button
              type="button"
              onClick={onOpenBrowser}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 hover:text-slate-900 text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
              title="Buka Katalog Seluruh Mata Pelajaran SMA"
            >
              <BookOpen className="w-3.5 h-3.5 text-sky-600" />
              <span>Katalog Mapel</span>
              <span className="ml-0.5 px-1.5 py-0.2 text-[10px] bg-sky-100 text-sky-800 rounded-full font-bold">
                {savedCount}
              </span>
            </button>

            {/* Garis Pemisah Visual */}
            <div className="hidden sm:block h-6 w-px bg-slate-300 mx-1"></div>

            {/* Tombol Mode Edit / Pratinjau Dokumen */}
            {activeView !== 'promes' && (
              <button
                type="button"
                onClick={onOpenEditor}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isEditing
                    ? 'bg-amber-500 border-amber-600 text-white shadow-xs'
                    : 'bg-white border-slate-300 hover:bg-amber-50/50 text-slate-700 hover:text-amber-800'
                }`}
                title={
                  activeView === 'prota'
                    ? isEditing
                      ? 'Selesai edit tabel Prota'
                      : 'Edit baris unit, JP, dan TP pada Prota'
                    : isEditing
                      ? 'Selesai edit dan lihat dokumen'
                      : 'Ubah narasi materi, langkah, dan soal'
                }
              >
                {isEditing ? <Eye className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5 text-amber-600" />}
                <span>
                  {activeView === 'prota'
                    ? isEditing
                      ? 'Selesai Edit Prota'
                      : 'Edit Prota'
                    : isEditing
                      ? 'Lihat Tampilan Dokumen'
                      : 'Edit Modul'}
                </span>
              </button>
            )}

            {/* Tombol Data Guru & Pengesahan */}
            <button
              type="button"
              onClick={onOpenTeacherModal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-sky-400 hover:bg-sky-50 text-slate-700 hover:text-sky-900 text-xs font-semibold shadow-2xs transition-all cursor-pointer"
              title="Atur Nama & Profil Guru Pengampu (Otomatis tanpa ketik manual)"
            >
              <UserCheck className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span className="text-slate-500 hidden sm:inline">Guru:</span>
              <span className="font-bold text-slate-900 max-w-[120px] sm:max-w-[160px] truncate">
                {doc.metadata.guru && doc.metadata.guru !== 'Guru Mata Pelajaran'
                  ? doc.metadata.guru
                  : 'Atur Guru'}
              </span>
            </button>

          </div>

          {/* Sisi Kanan: Kelompok Ekspor & Cetak (Prioritas Pengunduhan) */}
          <div className="flex items-center flex-wrap gap-2">
            
            {/* Tombol Bagikan Link ke Guru Lain */}
            <button
              type="button"
              onClick={onOpenShareModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs hover:shadow transition-all cursor-pointer"
              title="Bagikan modul ini atau aplikasi ke guru lain via link / WhatsApp / Barcode QR"
            >
              <Share2 className="w-3.5 h-3.5 text-emerald-200" />
              <span>Bagikan Link</span>
            </button>

            {/* Tombol Unduh Word (.doc) 1:1 Persis */}
            <button
              type="button"
              onClick={onExportWord}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs hover:shadow transition-all cursor-pointer"
              title="Unduh dokumen Microsoft Word (.doc) persis seperti yang ditampilkan"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Unduh Word (.doc)</span>
              <span className="hidden sm:inline-block px-1.5 py-0.2 text-[9px] bg-blue-500 text-white rounded font-bold uppercase tracking-wider">
                1:1 Persis
              </span>
            </button>

            {/* Tombol Cetak / Simpan PDF */}
            <button
              type="button"
              onClick={onPrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
              title="Cetak langsung atau simpan sebagai berkas PDF resmi (A4)"
            >
              <Printer className="w-3.5 h-3.5 text-slate-300" />
              <span>Cetak / PDF</span>
            </button>

            {/* Tombol Salin Teks */}
            <button
              type="button"
              onClick={onCopyText}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-medium transition-colors cursor-pointer"
              title="Salin ringkasan dokumen ke clipboard"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
              <span className="hidden md:inline">{copied ? 'Tersalin' : 'Salin Teks'}</span>
            </button>

          </div>

        </div>
      </div>

      {/* 4. Baris Pemilih Perangkat Pembelajaran (Modul PPM | Prota | Promes) */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 gap-0.5 overflow-x-auto max-w-full">
            <button
              type="button"
              onClick={() => onChangeView('ppm')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                activeView === 'ppm'
                  ? 'bg-white text-sky-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span>Modul Pembelajaran (PPM)</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeView('prota')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                activeView === 'prota'
                  ? 'bg-white text-sky-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span>Program Tahunan (Prota)</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeView('promes')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                activeView === 'promes'
                  ? 'bg-white text-sky-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CalendarRange className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span>Program Semester (Promes)</span>
            </button>
          </div>

          <span className="text-[11px] text-slate-500 hidden md:inline">
            Terintegrasi otomatis dengan mata pelajaran, guru, dan alokasi JP modul aktif
          </span>
        </div>
      </div>

      {/* 5. Baris Navigasi Cepat Bab Dokumen (Quick Section Jump untuk Modul PPM) */}
      {activeView === 'ppm' && !isEditing && (
        <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-1.5 overflow-x-auto scrollbar-none">
          <div className="max-w-7xl mx-auto flex items-center gap-1.5 text-xs text-slate-600">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 mr-1 shrink-0">
              <Compass className="w-3 h-3 text-sky-600" />
              Lompat Bab:
            </span>
            <button
              type="button"
              onClick={() => scrollToSection('sec-cover')}
              className="px-2.5 py-1 rounded-md hover:bg-slate-100 hover:text-sky-700 whitespace-nowrap transition-colors cursor-pointer"
            >
              Kover Resmi
            </button>
            <span className="text-slate-300">&bull;</span>
            <button
              type="button"
              onClick={() => scrollToSection('sec-identifikasi')}
              className="px-2.5 py-1 rounded-md hover:bg-slate-100 hover:text-sky-700 whitespace-nowrap transition-colors cursor-pointer"
            >
              A. Identifikasi & Dimensi
            </button>
            <span className="text-slate-300">&bull;</span>
            <button
              type="button"
              onClick={() => scrollToSection('sec-desain')}
              className="px-2.5 py-1 rounded-md hover:bg-slate-100 hover:text-sky-700 whitespace-nowrap transition-colors cursor-pointer"
            >
              B. Desain & Pedagogis
            </button>
            <span className="text-slate-300">&bull;</span>
            <button
              type="button"
              onClick={() => scrollToSection('sec-langkah')}
              className="px-2.5 py-1 rounded-md hover:bg-slate-100 hover:text-sky-700 whitespace-nowrap transition-colors cursor-pointer"
            >
              C. Langkah Pembelajaran (3 TM)
            </button>
            <span className="text-slate-300">&bull;</span>
            <button
              type="button"
              onClick={() => scrollToSection('sec-asesmen')}
              className="px-2.5 py-1 rounded-md hover:bg-slate-100 hover:text-sky-700 whitespace-nowrap transition-colors cursor-pointer"
            >
              D. Asesmen, Soal & Rubrik
            </button>
            <span className="text-slate-300">&bull;</span>
            <button
              type="button"
              onClick={() => scrollToSection('sec-glosarium')}
              className="px-2.5 py-1 rounded-md hover:bg-slate-100 hover:text-sky-700 whitespace-nowrap transition-colors cursor-pointer"
            >
              E & F. Glosarium & Pustaka
            </button>
            <span className="text-slate-300">&bull;</span>
            <button
              type="button"
              onClick={() => scrollToSection('sec-lkpd')}
              className="px-2.5 py-1 rounded-md bg-sky-50 text-sky-800 font-bold hover:bg-sky-100 whitespace-nowrap transition-colors cursor-pointer"
            >
              Lampiran: Lembar LKPD & Kunci
            </button>
          </div>
        </div>
      )}

    </header>
  );
};
