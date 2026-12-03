import React, { useState } from 'react';
import { PpmDocument } from '../types/ppm';
import { SchoolLogo } from './SchoolLogo';
import { 
  CheckCircle2, 
  HelpCircle, 
  Smile, 
  Lightbulb, 
  Award, 
  BookOpen, 
  Compass, 
  Laptop, 
  Users, 
  BrainCircuit,
  FileCheck2,
  BookmarkCheck,
  Calendar,
  Clock,
  GraduationCap,
  Edit3,
  UserCheck,
  Share2
} from 'lucide-react';

interface PpmViewerProps {
  doc: PpmDocument;
  onOpenTeacherModal?: () => void;
  onOpenShareModal?: () => void;
}

export const PpmViewer: React.FC<PpmViewerProps> = ({ doc, onOpenTeacherModal, onOpenShareModal }) => {
  const [selectedEmoji, setSelectedEmoji] = useState<string>('😊');

  const emojiOptions = [
    { emoji: '😊', label: 'Senang & Paham' },
    { emoji: '💡', label: 'Dapat Ide Baru' },
    { emoji: '🤔', label: 'Sedang Berpikir' },
    { emoji: '😐', label: 'Biasa Saja' },
    { emoji: '😕', label: 'Perlu Bimbingan' }
  ];

  return (
    <div className="print-container bg-white max-w-4xl mx-auto shadow-md rounded-xl p-6 sm:p-10 border border-slate-200 text-slate-900 leading-relaxed font-sans">
      
      {/* ============================================================ */}
      {/* 1. COVER PAGE (Halaman Judul Resmi Sesuai Format PDF)        */}
      {/* ============================================================ */}
      <div id="sec-cover" className="cover-page text-center py-8 sm:py-14 border-b-4 border-double border-slate-300 mb-10 scroll-mt-24">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-wider text-slate-900 uppercase">
          PERENCANAAN PEMBELAJARAN MENDALAM
        </h1>
        <h2 className="text-lg sm:text-xl font-bold tracking-widest text-sky-800 uppercase mt-1">
          (PPM)
        </h2>

        {/* Emblem Sekolah */}
        <div className="my-8 flex justify-center">
          <div className="p-3 bg-slate-50 border-2 border-sky-200 rounded-full shadow-xs">
            <SchoolLogo size={110} />
          </div>
        </div>

        {/* Judul Materi / Topik */}
        <div className="max-w-2xl mx-auto space-y-2">
          <h3 className="text-lg sm:text-2xl font-black text-slate-900 uppercase tracking-wide">
            {doc.desainPembelajaran.topikPembelajaran}
          </h3>
          <p className="text-base sm:text-lg font-semibold text-slate-700">
            {doc.metadata.mataPelajaran} Kelas {doc.metadata.kelas} Fase {doc.metadata.fase}
          </p>
          <p className="text-sm sm:text-base text-slate-600">
            Semester {doc.metadata.semester} - Tahun Pelajaran {doc.metadata.tahunPelajaran}
          </p>
        </div>

        {/* Penyusun */}
        <div className="mt-12 sm:mt-16 space-y-1 relative group">
          <div className="flex items-center justify-center gap-2">
            <p className="text-xs sm:text-sm uppercase tracking-widest text-slate-500 font-semibold">Disusun Oleh:</p>
            {onOpenTeacherModal && (
              <button
                type="button"
                onClick={onOpenTeacherModal}
                className="no-print inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-sky-100 hover:bg-sky-200 text-sky-800 transition-colors cursor-pointer"
                title="Ganti nama & data guru pengampu (otomatis tanpa ketik manual)"
              >
                <Edit3 className="w-2.5 h-2.5" />
                <span>Ganti Guru</span>
              </button>
            )}
            {onOpenShareModal && (
              <button
                type="button"
                onClick={onOpenShareModal}
                className="no-print inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 hover:bg-emerald-200 text-emerald-800 transition-colors cursor-pointer"
                title="Bagikan tautan modul ini ke rekan guru lain"
              >
                <Share2 className="w-2.5 h-2.5 text-emerald-700" />
                <span>Bagikan Modul</span>
              </button>
            )}
          </div>
          <p className="text-base sm:text-lg font-bold text-slate-900 underline">
            {doc.metadata.guru}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 font-mono">
            NIP. {doc.metadata.nipGuru}
          </p>
        </div>

        {/* Satuan Pendidikan */}
        <div className="mt-10 sm:mt-14 space-y-1">
          <h4 className="text-base sm:text-lg font-extrabold uppercase text-slate-900 tracking-wide">
            {doc.metadata.satuanPendidikan}
          </h4>
          <p className="text-xs sm:text-sm font-semibold text-slate-600 uppercase">
            KABUPATEN TOLITOLI - PROVINSI SULAWESI TENGAH
          </p>
        </div>
      </div>

      <div className="page-break"></div>

      {/* ============================================================ */}
      {/* HEADER META TABLE                                            */}
      {/* ============================================================ */}
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold uppercase tracking-wide text-slate-900">
          PERENCANAAN PEMBELAJARAN MENDALAM
        </h2>
        <div className="w-24 h-1 bg-sky-600 mx-auto mt-1 rounded-full"></div>
      </div>

      <div className="bg-slate-50 rounded-lg p-4 border border-slate-200 mb-8 avoid-break">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm">
          <div className="flex">
            <span className="w-36 font-semibold text-slate-700">Satuan Pendidikan</span>
            <span className="mr-2">:</span>
            <span className="font-bold text-slate-900">{doc.metadata.satuanPendidikan}</span>
          </div>
          <div className="flex">
            <span className="w-36 font-semibold text-slate-700">Kelas / Fase</span>
            <span className="mr-2">:</span>
            <span className="font-bold text-slate-900">{doc.metadata.kelas} / {doc.metadata.fase}</span>
          </div>
          <div className="flex">
            <span className="w-36 font-semibold text-slate-700">Mata Pelajaran</span>
            <span className="mr-2">:</span>
            <span className="font-bold text-sky-800">{doc.metadata.mataPelajaran}</span>
          </div>
          <div className="flex">
            <span className="w-36 font-semibold text-slate-700">Alokasi Waktu</span>
            <span className="mr-2">:</span>
            <span className="font-bold text-slate-900">{doc.metadata.alokasiWaktu}</span>
          </div>
          <div className="flex col-span-1 md:col-span-2">
            <span className="w-36 font-semibold text-slate-700 shrink-0">Topik Pelajaran</span>
            <span className="mr-2 shrink-0">:</span>
            <span className="font-bold text-slate-900">{doc.desainPembelajaran.topikPembelajaran}</span>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* A. IDENTIFIKASI                                              */}
      {/* ============================================================ */}
      <section id="sec-identifikasi" className="mb-8 scroll-mt-24">
        <div className="bg-sky-500 text-white font-bold px-3 py-1.5 rounded text-sm sm:text-base tracking-wide flex items-center gap-2 mb-4">
          <GraduationCap className="w-5 h-5" />
          <span>A. IDENTIFIKASI</span>
        </div>

        {/* 1. Karakteristik Peserta Didik */}
        <div className="mb-4">
          <h3 className="font-bold text-slate-900 text-sm mb-1.5 flex items-center gap-1.5">
            <span className="w-5 h-5 rounded-full bg-sky-100 text-sky-800 inline-flex items-center justify-center text-xs font-bold">1</span>
            Karakteristik & Kesiapan Peserta Didik:
          </h3>
          <p className="text-sm text-slate-700 bg-slate-50/80 p-3 rounded-md border border-slate-200 text-justify">
            {doc.identifikasi.pesertaDidik}
          </p>
        </div>

        {/* 2. Materi Pelajaran */}
        <div className="mb-4">
          <h3 className="font-bold text-slate-900 text-sm mb-1.5 flex items-center gap-1.5">
            <span className="w-5 h-5 rounded-full bg-sky-100 text-sky-800 inline-flex items-center justify-center text-xs font-bold">2</span>
            Lingkup Materi Pelajaran:
          </h3>
          <p className="text-sm text-slate-700 bg-slate-50/80 p-3 rounded-md border border-slate-200 text-justify">
            {doc.identifikasi.materiPelajaran}
          </p>
        </div>

        {/* 3. Dimensi Profil Lulusan */}
        <div>
          <h3 className="font-bold text-slate-900 text-sm mb-2 flex items-center gap-1.5">
            <span className="w-5 h-5 rounded-full bg-sky-100 text-sky-800 inline-flex items-center justify-center text-xs font-bold">3</span>
            Dimensi Profil Lulusan yang dipilih:
          </h3>
          
          <div className="overflow-x-auto border border-slate-300 rounded-lg">
            <table className="w-full text-xs sm:text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold border-b border-slate-300">
                <tr>
                  <th className="py-2 px-3 w-12 text-center border-r border-slate-300">No</th>
                  <th className="py-2 px-3 border-r border-slate-300">Dimensi Profil Lulusan</th>
                  <th className="py-2 px-3 w-28 text-center border-r border-slate-300">Status</th>
                  <th className="py-2 px-3">Uraian Integrasi dalam Pembelajaran</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-800">
                {doc.identifikasi.dimensiProfilLulusan.map((item) => (
                  <tr key={item.id} className={item.selected ? 'bg-sky-50/40' : 'bg-white'}>
                    <td className="py-2 px-3 text-center font-bold text-slate-600 border-r border-slate-200">
                      {item.id}
                    </td>
                    <td className="py-2 px-3 font-semibold border-r border-slate-200">
                      {item.name}
                    </td>
                    <td className="py-2 px-3 text-center border-r border-slate-200">
                      {item.selected ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Terpilih
                        </span>
                      ) : (
                        <span className="text-slate-400 text-xs">-</span>
                      )}
                    </td>
                    <td className="py-2 px-3 text-xs text-slate-600">
                      {item.keterangan || (item.selected ? 'Terintegrasi dalam proses pembelajaran mendalam' : '-')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* B. KEGIATAN & DESAIN PEMBELAJARAN                            */}
      {/* ============================================================ */}
      <section id="sec-desain" className="mb-8 avoid-break scroll-mt-24">
        <div className="bg-sky-500 text-white font-bold px-3 py-1.5 rounded text-sm sm:text-base tracking-wide flex items-center gap-2 mb-4">
          <BrainCircuit className="w-5 h-5" />
          <span>B. KEGIATAN & DESAIN PEMBELAJARAN</span>
        </div>

        <div className="space-y-4 text-sm text-slate-800">
          {/* 1. CP */}
          <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-1 flex items-center gap-2">
              <BookmarkCheck className="w-4 h-4 text-sky-600" />
              1. Capaian Pembelajaran (CP):
            </h4>
            <p className="text-slate-700 text-justify pl-6">{doc.desainPembelajaran.capaianPembelajaran}</p>
          </div>

          {/* 2. TP */}
          <div className="bg-sky-50/60 p-3.5 rounded-lg border border-sky-200">
            <h4 className="font-bold text-sky-950 mb-1 flex items-center gap-2">
              <Award className="w-4 h-4 text-sky-700" />
              2. Tujuan Pembelajaran (TP) Berbasis Taksonomi Bloom:
            </h4>
            <p className="text-slate-800 font-medium text-justify pl-6">{doc.desainPembelajaran.tujuanPembelajaran}</p>
          </div>

          {/* 3. Topik */}
          <div className="pl-2">
            <p><strong>3. Topik Pembelajaran:</strong> <span className="font-semibold text-slate-900">{doc.desainPembelajaran.topikPembelajaran}</span></p>
          </div>

          {/* 4. Kerangka Pembelajaran */}
          <div>
            <h4 className="font-bold text-slate-900 mb-2">4. Kerangka Pembelajaran (Praktik Pedagogis & Prinsip Deep Learning):</h4>
            <div className="space-y-2 pl-4">
              <div className="flex items-start gap-2">
                <span className="w-2 h-2 rounded-full bg-sky-600 mt-1.5 shrink-0"></span>
                <div>
                  <strong className="text-slate-900">Praktik Pedagogis:</strong>{' '}
                  <span className="text-slate-700">{doc.desainPembelajaran.praktikPedagogis.metode}</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                <div>
                  <strong className="text-slate-900">Berkesadaran (Mindfulness):</strong>{' '}
                  <span className="text-slate-700">{doc.desainPembelajaran.praktikPedagogis.berkesadaran}</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-600 mt-1.5 shrink-0"></span>
                <div>
                  <strong className="text-slate-900">Bermakna (Meaningful):</strong>{' '}
                  <span className="text-slate-700">{doc.desainPembelajaran.praktikPedagogis.bermakna}</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-600 mt-1.5 shrink-0"></span>
                <div>
                  <strong className="text-slate-900">Menggembirakan (Joyful):</strong>{' '}
                  <span className="text-slate-700">{doc.desainPembelajaran.praktikPedagogis.menggembirakan}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 5. Kemitraan Pembelajaran */}
          <div>
            <h4 className="font-bold text-slate-900 mb-1 flex items-center gap-2">
              <Users className="w-4 h-4 text-sky-600" />
              5. Kemitraan Pembelajaran:
            </h4>
            <ul className="list-disc pl-8 space-y-1 text-slate-700">
              {doc.desainPembelajaran.kemitraanPembelajaran.map((mitra, i) => (
                <li key={i}>{mitra}</li>
              ))}
            </ul>
          </div>

          {/* 6. Lingkungan Pembelajaran */}
          <div>
            <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Compass className="w-4 h-4 text-sky-600" />
              6. Lingkungan Pembelajaran:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pl-4">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs">
                <p className="font-bold text-slate-800 mb-1">🏫 Ruang Kelas Fisik:</p>
                <p className="text-slate-600">{doc.desainPembelajaran.lingkunganPembelajaran.ruangKelas}</p>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs">
                <p className="font-bold text-slate-800 mb-1">🔬 Praktik / Outdoor:</p>
                <p className="text-slate-600">{doc.desainPembelajaran.lingkunganPembelajaran.laboratoriumAtauRuangPraktik}</p>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs">
                <p className="font-bold text-slate-800 mb-1">🌐 Ruang Virtual:</p>
                <p className="text-slate-600">{doc.desainPembelajaran.lingkunganPembelajaran.ruangVirtual}</p>
              </div>
            </div>

            {/* Budaya Belajar */}
            <div className="mt-3 pl-4">
              <p className="font-semibold text-xs text-slate-700 mb-1">Budaya Belajar yang Ditumbuhkan:</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                <div className="bg-sky-50/50 p-2 rounded border border-sky-100">
                  <strong className="text-sky-900">Penalaran Kritis:</strong>{' '}
                  <span className="text-slate-600">{doc.desainPembelajaran.lingkunganPembelajaran.budayaBelajar.penalaranKritis}</span>
                </div>
                <div className="bg-amber-50/50 p-2 rounded border border-amber-100">
                  <strong className="text-amber-900">Kreativitas:</strong>{' '}
                  <span className="text-slate-600">{doc.desainPembelajaran.lingkunganPembelajaran.budayaBelajar.kreativitas}</span>
                </div>
                <div className="bg-emerald-50/50 p-2 rounded border border-emerald-100">
                  <strong className="text-emerald-900">Komunikasi:</strong>{' '}
                  <span className="text-slate-600">{doc.desainPembelajaran.lingkunganPembelajaran.budayaBelajar.komunikasi}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 7. Pemanfaatan Digital & Lintas Disiplin */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-2 pt-1">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs">
              <h5 className="font-bold text-slate-800 mb-1 flex items-center gap-1.5">
                <Laptop className="w-3.5 h-3.5 text-sky-600" />
                7. Pemanfaatan Digital:
              </h5>
              <ul className="list-disc pl-4 space-y-0.5 text-slate-600">
                {doc.desainPembelajaran.pemanfaatanDigital.map((app, i) => (
                  <li key={i}>{app}</li>
                ))}
              </ul>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs">
              <h5 className="font-bold text-slate-800 mb-1 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-sky-600" />
                8. Lintas Disiplin Ilmu:
              </h5>
              <ul className="list-disc pl-4 space-y-0.5 text-slate-600">
                {doc.desainPembelajaran.lintasDisiplinIlmu.map((ld, i) => (
                  <li key={i}>{ld}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* C. PENGALAMAN BELAJAR (LANGKAH-LANGKAH PEMBELAJARAN)         */}
      {/* ============================================================ */}
      <section id="sec-langkah" className="mb-8 scroll-mt-24">
        <div className="bg-sky-500 text-white font-bold px-3 py-1.5 rounded text-sm sm:text-base tracking-wide flex items-center gap-2 mb-4">
          <Clock className="w-5 h-5" />
          <span>C. PENGALAMAN BELAJAR (LANGKAH-LANGKAH PEMBELAJARAN)</span>
        </div>

        <p className="text-xs text-slate-600 mb-3 italic">
          *Disusun sistematis dengan alokasi waktu per tatap muka, menerapkan prinsip Berkesadaran Penuh (Mindfulness), Bermakna (Meaningful), dan Menyenangkan (Joyful).
        </p>

        <div className="space-y-6">
          {doc.pengalamanBelajar.map((step, sIdx) => (
            <div key={sIdx} className="border border-slate-300 rounded-lg overflow-hidden avoid-break">
              {/* Header Pertemuan */}
              <div className="bg-slate-100 px-4 py-2.5 border-b border-slate-300 flex flex-wrap justify-between items-center gap-2">
                <span className="font-bold text-slate-900 text-sm sm:text-base">
                  {step.pertemuan}: {step.fokus}
                </span>
                <span className="bg-sky-100 text-sky-800 text-xs px-2.5 py-1 rounded-full font-bold">
                  {step.alokasi}
                </span>
              </div>

              {/* Tabel Tahapan Pembelajaran */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                    <tr>
                      <th className="py-2 px-3 w-32 border-r border-slate-200">Tahapan & Waktu</th>
                      <th className="py-2 px-3">Aktivitas Guru & Peserta Didik</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {/* Kegiatan Awal */}
                    <tr className="bg-white">
                      <td className="py-3 px-3 align-top font-bold text-slate-800 border-r border-slate-200">
                        Kegiatan Awal
                        <span className="block text-xs font-normal text-sky-700">({step.kegiatanAwal.durasi})</span>
                      </td>
                      <td className="py-3 px-3 space-y-2 text-slate-700">
                        <div>
                          <strong className="text-slate-900 block mb-1">Apersepsi & Kesiapan Emosional:</strong>
                          <ul className="list-disc pl-5 space-y-1">
                            {step.kegiatanAwal.apersepsi.map((ap, i) => (
                              <li key={i}>{ap}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <strong className="text-slate-900 block mb-1">Pertanyaan Pemantik:</strong>
                          <ul className="list-disc pl-5 space-y-1 text-slate-800">
                            {step.kegiatanAwal.pertanyaanPemantik.map((pem, i) => (
                              <li key={i} className="font-medium italic">{pem}</li>
                            ))}
                          </ul>
                        </div>
                      </td>
                    </tr>

                    {/* Kegiatan Inti (3 Tahap Deep Learning) */}
                    <tr className="bg-sky-50/20">
                      <td className="py-3 px-3 align-top font-bold text-slate-800 border-r border-slate-200">
                        Kegiatan Inti
                        <span className="block text-xs font-normal text-sky-700">({step.kegiatanInti.durasi})</span>
                      </td>
                      <td className="py-3 px-3 space-y-3 text-slate-700">
                        {/* 1. Memahami */}
                        <div className="bg-white p-2.5 rounded border border-slate-200">
                          <strong className="text-sky-900 text-xs sm:text-sm font-bold block mb-1">
                            1. Tahap Memahami (Mindful Observation & Basic Scaffolding):
                          </strong>
                          <ul className="list-disc pl-5 space-y-1">
                            {step.kegiatanInti.tahapMemahami.map((m, i) => (
                              <li key={i}>{m}</li>
                            ))}
                          </ul>
                        </div>

                        {/* 2. Mengaplikasi */}
                        <div className="bg-white p-2.5 rounded border border-slate-200">
                          <strong className="text-emerald-900 text-xs sm:text-sm font-bold block mb-1">
                            2. Tahap Mengaplikasi (Collaborative Task & Meaningful Practice):
                          </strong>
                          <ul className="list-disc pl-5 space-y-1">
                            {step.kegiatanInti.tahapMengaplikasi.map((a, i) => (
                              <li key={i}>{a}</li>
                            ))}
                          </ul>
                        </div>

                        {/* 3. Merefleksi */}
                        <div className="bg-white p-2.5 rounded border border-slate-200">
                          <strong className="text-amber-900 text-xs sm:text-sm font-bold block mb-1">
                            3. Tahap Merefleksi (Joyful Reflection & Formative Feedback):
                          </strong>
                          <ul className="list-disc pl-5 space-y-1">
                            {step.kegiatanInti.tahapMerefleksi.map((r, i) => (
                              <li key={i}>{r}</li>
                            ))}
                          </ul>
                        </div>
                      </td>
                    </tr>

                    {/* Kegiatan Penutup */}
                    <tr className="bg-white">
                      <td className="py-3 px-3 align-top font-bold text-slate-800 border-r border-slate-200">
                        Kegiatan Penutup
                        <span className="block text-xs font-normal text-sky-700">({step.kegiatanPenutup.durasi})</span>
                      </td>
                      <td className="py-3 px-3 text-slate-700">
                        <ul className="list-disc pl-5 space-y-1">
                          {step.kegiatanPenutup.langkah.map((pen, i) => (
                            <li key={i}>{pen}</li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        {/* Tabel Refleksi Pembelajaran */}
        <div className="mt-6 border border-slate-300 rounded-lg p-4 bg-slate-50 avoid-break">
          <h4 className="font-bold text-slate-900 text-sm mb-2 flex items-center gap-2">
            <Smile className="w-4 h-4 text-amber-500" />
            Refleksi Suasana & Konten Pembelajaran:
          </h4>

          {/* Emoji selector interactive */}
          <div className="mb-4">
            <p className="text-xs text-slate-700 mb-2">
              <strong>Refleksi Suasana:</strong> {doc.refleksiPembelajaran.refleksiSuasana}
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-500 text-xs">Pilih Emoji Anda:</span>
              {emojiOptions.map((opt) => (
                <button
                  type="button"
                  key={opt.emoji}
                  onClick={() => setSelectedEmoji(opt.emoji)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                    selectedEmoji === opt.emoji
                      ? 'bg-amber-100 border-amber-400 text-amber-900 font-bold scale-105 shadow-xs'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-base">{opt.emoji}</span>
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Refleksi Konten Tabel */}
          <div>
            <p className="text-xs font-semibold text-slate-700 mb-1.5">
              Refleksi konten dengan cara menuliskan skor / centang pemahaman:
            </p>
            <div className="overflow-x-auto border border-slate-300 rounded bg-white">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 font-bold text-slate-800 border-b border-slate-300">
                  <tr>
                    <th className="py-1.5 px-3 w-10 text-center border-r border-slate-300">No</th>
                    <th className="py-1.5 px-3 border-r border-slate-300">Pemahaman Materi</th>
                    <th className="py-1.5 px-3 w-20 text-center border-r border-slate-300">Bingung</th>
                    <th className="py-1.5 px-3 w-20 text-center border-r border-slate-300">Paham</th>
                    <th className="py-1.5 px-3 w-24 text-center">Sangat Paham</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {doc.refleksiPembelajaran.refleksiKonten.map((rk, idx) => (
                    <tr key={idx}>
                      <td className="py-1.5 px-3 text-center text-slate-600 font-bold border-r border-slate-200">
                        {idx + 1}
                      </td>
                      <td className="py-1.5 px-3 font-medium text-slate-800 border-r border-slate-200">
                        {rk.aspek}
                      </td>
                      <td className="py-1.5 px-3 text-center border-r border-slate-200">
                        {rk.bingung || ''}
                      </td>
                      <td className="py-1.5 px-3 text-center text-emerald-700 font-bold border-r border-slate-200">
                        {rk.paham || '✓'}
                      </td>
                      <td className="py-1.5 px-3 text-center text-sky-700 font-bold">
                        {rk.sangatPaham || ''}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <div className="page-break"></div>

      {/* ============================================================ */}
      {/* D. ASESMEN PEMBELAJARAN                                      */}
      {/* ============================================================ */}
      <section id="sec-asesmen" className="mb-8 scroll-mt-24">
        <div className="bg-sky-500 text-white font-bold px-3 py-1.5 rounded text-sm sm:text-base tracking-wide flex items-center gap-2 mb-4">
          <FileCheck2 className="w-5 h-5" />
          <span>D. ASESMEN PEMBELAJARAN</span>
        </div>

        {/* 1. Asesmen Awal */}
        <div className="mb-4 bg-slate-50 p-3.5 rounded-lg border border-slate-200 avoid-break">
          <h4 className="font-bold text-slate-900 text-sm mb-1.5">
            1. Asesmen pada Awal Pembelajaran (Diagnostik / Kesiapan):
          </h4>
          <p className="text-xs text-slate-600 mb-1">
            <strong>Teknik:</strong> {doc.asesmenPembelajaran.asesmenAwal.teknik}
          </p>
          <ul className="list-disc pl-5 space-y-0.5 text-xs sm:text-sm text-slate-700 font-medium">
            {doc.asesmenPembelajaran.asesmenAwal.daftarPertanyaan.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </div>

        {/* 2. Asesmen Proses */}
        <div className="mb-4 bg-slate-50 p-3.5 rounded-lg border border-slate-200 avoid-break">
          <h4 className="font-bold text-slate-900 text-sm mb-1.5">
            2. Asesmen dalam Proses Pembelajaran (Formatif):
          </h4>
          <p className="text-xs text-slate-600 mb-1">
            <strong>Teknik:</strong> {doc.asesmenPembelajaran.asesmenProses.teknik}
          </p>
          <p className="text-xs sm:text-sm text-slate-700">
            {doc.asesmenPembelajaran.asesmenProses.deskripsi}
          </p>
        </div>

        {/* 3. Asesmen Sumatif & Tabel Soal Lengkap dengan Kunci */}
        <div className="mb-6 avoid-break">
          <h4 className="font-bold text-slate-900 text-sm mb-1.5">
            3. Penilaian Ujian Sumatif Akhir Pembelajaran:
          </h4>
          <p className="text-xs text-slate-600 mb-2">
            Dilakukan setelah alokasi pertemuan tatap muka selesai untuk mengevaluasi pemahaman mendalam murid.
          </p>

          <div className="bg-sky-50/50 p-2.5 rounded-t-lg border border-sky-200 border-b-0">
            <span className="font-bold text-xs sm:text-sm text-sky-950 uppercase tracking-wide">
              Lampiran Soal Ujian Sumatif & Kunci Jawaban Lengkap:
            </span>
          </div>
          <div className="overflow-x-auto border border-slate-300 rounded-b-lg">
            <table className="w-full text-xs sm:text-sm text-left">
              <thead className="bg-slate-100 font-bold text-slate-800 border-b border-slate-300">
                <tr>
                  <th className="py-2 px-3 w-12 text-center border-r border-slate-300">No</th>
                  <th className="py-2 px-3 w-1/2 border-r border-slate-300">Soal Uraian</th>
                  <th className="py-2 px-3 w-1/2">Kunci Jawaban & Pembahasan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {doc.asesmenPembelajaran.asesmenSumatif.soalUraian.map((soal) => (
                  <tr key={soal.no} className="align-top">
                    <td className="py-3 px-3 text-center font-bold text-slate-700 border-r border-slate-200">
                      {soal.no}
                    </td>
                    <td className="py-3 px-3 space-y-1.5 border-r border-slate-200">
                      <span className="inline-block bg-sky-100 text-sky-800 text-[11px] font-bold px-2 py-0.5 rounded">
                        {soal.tingkatBloom}
                      </span>
                      <div className="text-slate-800 whitespace-pre-line text-justify leading-relaxed">
                        {soal.soal}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-slate-800 bg-slate-50/60 whitespace-pre-line text-justify leading-relaxed">
                      {soal.kunciJawaban}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4. Instrumen Penilaian: Rubrik & Checklist */}
        <div className="space-y-4">
          <h4 className="font-bold text-slate-900 text-sm">Instrumen Penilaian:</h4>

          {/* Rubrik Kognitif */}
          <div className="avoid-break">
            <p className="font-semibold text-xs text-slate-800 mb-1">
              1. Rubrik Penilaian Kognitif:
            </p>
            <div className="overflow-x-auto border border-slate-300 rounded-lg">
              <table className="w-full text-[11px] sm:text-xs text-left">
                <thead className="bg-slate-100 font-bold text-slate-800 border-b border-slate-300">
                  <tr>
                    <th className="py-2 px-2 border-r border-slate-300">Aspek</th>
                    <th className="py-2 px-2 border-r border-slate-300">Kriteria</th>
                    <th className="py-2 px-2 border-r border-slate-300">Skor 1 (Kurang)</th>
                    <th className="py-2 px-2 border-r border-slate-300">Skor 2 (Cukup)</th>
                    <th className="py-2 px-2 border-r border-slate-300">Skor 3 (Baik)</th>
                    <th className="py-2 px-2">Skor 4 (Sangat Baik)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {doc.asesmenPembelajaran.rubrikKognitif.map((rk, i) => (
                    <tr key={i} className="align-top">
                      <td className="py-2 px-2 font-semibold text-slate-900 border-r border-slate-200">{rk.aspek}</td>
                      <td className="py-2 px-2 text-slate-700 border-r border-slate-200">{rk.kriteria}</td>
                      <td className="py-2 px-2 text-slate-600 border-r border-slate-200">{rk.skor1}</td>
                      <td className="py-2 px-2 text-slate-600 border-r border-slate-200">{rk.skor2}</td>
                      <td className="py-2 px-2 text-slate-600 border-r border-slate-200">{rk.skor3}</td>
                      <td className="py-2 px-2 text-slate-900 font-medium bg-emerald-50/40">{rk.skor4}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Rubrik Mini Proyek / Praktik */}
          <div className="avoid-break">
            <p className="font-semibold text-xs text-slate-800 mb-1">
              2. Rubrik Penilaian Proyek Mini / Praktik Sederhana:
            </p>
            <div className="overflow-x-auto border border-slate-300 rounded-lg">
              <table className="w-full text-[11px] sm:text-xs text-left">
                <thead className="bg-slate-100 font-bold text-slate-800 border-b border-slate-300">
                  <tr>
                    <th className="py-2 px-2 border-r border-slate-300">Aspek</th>
                    <th className="py-2 px-2 border-r border-slate-300">Kriteria</th>
                    <th className="py-2 px-2 border-r border-slate-300">Skor 1 (Kurang)</th>
                    <th className="py-2 px-2 border-r border-slate-300">Skor 2 (Cukup)</th>
                    <th className="py-2 px-2 border-r border-slate-300">Skor 3 (Baik)</th>
                    <th className="py-2 px-2">Skor 4 (Sangat Baik)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {doc.asesmenPembelajaran.rubrikProyekAtauPraktik.map((rp, i) => (
                    <tr key={i} className="align-top">
                      <td className="py-2 px-2 font-semibold text-slate-900 border-r border-slate-200">{rp.aspek}</td>
                      <td className="py-2 px-2 text-slate-700 border-r border-slate-200">{rp.kriteria}</td>
                      <td className="py-2 px-2 text-slate-600 border-r border-slate-200">{rp.skor1}</td>
                      <td className="py-2 px-2 text-slate-600 border-r border-slate-200">{rp.skor2}</td>
                      <td className="py-2 px-2 text-slate-600 border-r border-slate-200">{rp.skor3}</td>
                      <td className="py-2 px-2 text-slate-900 font-medium bg-emerald-50/40">{rp.skor4}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Checklist Penilaian Observasi */}
          <div className="avoid-break">
            <p className="font-semibold text-xs text-slate-800 mb-1">
              3. Checklist Observasi Keterlibatan & Sikap Siswa:
            </p>
            <div className="overflow-x-auto border border-slate-300 rounded-lg">
              <table className="w-full text-[11px] sm:text-xs text-left">
                <thead className="bg-slate-100 font-bold text-slate-800 border-b border-slate-300">
                  <tr>
                    <th className="py-2 px-3 w-1/4 border-r border-slate-300">Aspek Penilaian</th>
                    <th className="py-2 px-3 w-1/3 border-r border-slate-300">Deskripsi</th>
                    <th className="py-2 px-3 w-1/4 border-r border-slate-300">Skor (1-4)</th>
                    <th className="py-2 px-3">Keterangan Guru</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {doc.asesmenPembelajaran.checklistObservasi.map((chk, i) => (
                    <tr key={i} className="align-top">
                      <td className="py-2 px-3 font-semibold text-slate-900 border-r border-slate-200">{chk.aspek}</td>
                      <td className="py-2 px-3 text-slate-700 border-r border-slate-200">{chk.deskripsi}</td>
                      <td className="py-2 px-3 font-mono text-slate-800 border-r border-slate-200">{chk.skorScale}</td>
                      <td className="py-2 px-3 text-slate-600">{chk.keterangan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Tanda Tangan Pengesahan Sesuai Format PDF */}
        <div className="mt-12 pt-6 border-t border-slate-300 avoid-break">
          <div className="grid grid-cols-2 text-center text-xs sm:text-sm text-slate-800">
            <div>
              <p>Mengetahui,</p>
              <p className="font-bold text-slate-900">Kepala {doc.metadata.satuanPendidikan}</p>
              <div className="h-20 sm:h-24"></div>
              <p className="font-bold underline text-slate-900">({doc.metadata.kepalaSekolah})</p>
              <p className="font-mono text-slate-600">NIP. {doc.metadata.nipKepalaSekolah}</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1.5">
                <p>{doc.metadata.kota}, {doc.metadata.tanggalDokumen}</p>
                {onOpenTeacherModal && (
                  <button
                    type="button"
                    onClick={onOpenTeacherModal}
                    className="no-print inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-sky-100 hover:bg-sky-200 text-sky-800 transition-colors cursor-pointer"
                    title="Ganti data guru & pengesahan"
                  >
                    <Edit3 className="w-2.5 h-2.5" />
                    <span>Ubah Guru</span>
                  </button>
                )}
              </div>
              <p className="font-bold text-slate-900">Guru Mata Pelajaran {doc.metadata.mataPelajaran}</p>
              <div className="h-20 sm:h-24"></div>
              <p className="font-bold underline text-slate-900">({doc.metadata.guru})</p>
              <p className="font-mono text-slate-600">NIP. {doc.metadata.nipGuru}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="page-break"></div>

      {/* ============================================================ */}
      {/* E. GLOSARIUM                                                 */}
      {/* ============================================================ */}
      <section id="sec-glosarium" className="mb-8 avoid-break scroll-mt-24">
        <div className="bg-sky-500 text-white font-bold px-3 py-1.5 rounded text-sm sm:text-base tracking-wide flex items-center gap-2 mb-4">
          <BookOpen className="w-5 h-5" />
          <span>E. GLOSARIUM</span>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-slate-800">
            {doc.glosarium.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                <strong className="text-slate-900">{item.istilah}:</strong>{' '}
                <span className="text-slate-700">{item.arti}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============================================================ */}
      {/* F. DAFTAR PUSTAKA                                            */}
      {/* ============================================================ */}
      <section className="mb-8 avoid-break">
        <div className="bg-sky-500 text-white font-bold px-3 py-1.5 rounded text-sm sm:text-base tracking-wide flex items-center gap-2 mb-4">
          <BookmarkCheck className="w-5 h-5" />
          <span>F. DAFTAR PUSTAKA</span>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700">
            {doc.daftarPustaka.map((pustaka, idx) => (
              <li key={idx} className="leading-relaxed">{pustaka}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="page-break"></div>

      {/* ============================================================ */}
      {/* LAMPIRAN: LEMBAR KERJA PESERTA DIDIK (LKPD)                 */}
      {/* ============================================================ */}
      <section id="sec-lkpd" className="mt-8 border-t-2 border-slate-300 pt-6 scroll-mt-24">
        <div className="text-center mb-6">
          <span className="inline-block bg-sky-100 text-sky-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
            Lampiran Dokumen Resmi
          </span>
          <h3 className="text-lg sm:text-xl font-black text-slate-900 uppercase">
            {doc.lkpd.judul}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            {doc.metadata.satuanPendidikan} - Tahun Pelajaran {doc.metadata.tahunPelajaran}
          </p>
        </div>

        {/* Petunjuk Belajar */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3.5 mb-6 text-xs sm:text-sm text-amber-950">
          <p className="font-bold mb-1 flex items-center gap-1.5">
            <Lightbulb className="w-4 h-4 text-amber-600" />
            Petunjuk Pengerjaan:
          </p>
          <div className="whitespace-pre-line text-slate-800 pl-5">
            {doc.lkpd.petunjuk}
          </div>
        </div>

        {/* Aktivitas 1: Memahami */}
        <div className="border border-slate-300 rounded-lg p-4 mb-5 bg-white avoid-break">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-6 rounded-full bg-sky-600 text-white inline-flex items-center justify-center text-xs font-bold">1</span>
            <h4 className="font-bold text-slate-900 text-sm sm:text-base">
              {doc.lkpd.aktivitas1.nama}
            </h4>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 italic mb-3">
            Instruksi: {doc.lkpd.aktivitas1.instruksi}
          </p>
          <div className="bg-slate-50 p-3 rounded border border-slate-200 font-mono text-xs sm:text-sm text-slate-800 whitespace-pre-line mb-3">
            {doc.lkpd.aktivitas1.konten}
          </div>
          {doc.lkpd.aktivitas1.kunci && (
            <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded text-xs text-emerald-950">
              <strong className="block mb-1 text-emerald-800">Kunci Jawaban / Pedoman Aktivitas 1:</strong>
              <div className="whitespace-pre-line font-mono text-[11px] text-slate-800">
                {doc.lkpd.aktivitas1.kunci}
              </div>
            </div>
          )}
        </div>

        {/* Aktivitas 2: Mengaplikasi */}
        <div className="border border-slate-300 rounded-lg p-4 mb-5 bg-white avoid-break">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-6 rounded-full bg-emerald-600 text-white inline-flex items-center justify-center text-xs font-bold">2</span>
            <h4 className="font-bold text-slate-900 text-sm sm:text-base">
              {doc.lkpd.aktivitas2.nama}
            </h4>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 italic mb-3">
            Instruksi: {doc.lkpd.aktivitas2.instruksi}
          </p>
          <div className="bg-slate-50 p-3 rounded border border-slate-200 text-xs sm:text-sm text-slate-800 whitespace-pre-line mb-3">
            {doc.lkpd.aktivitas2.konten}
          </div>
          {doc.lkpd.aktivitas2.kunci && (
            <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded text-xs text-emerald-950">
              <strong className="block mb-1 text-emerald-800">Kunci Jawaban / Rubrik Aktivitas 2:</strong>
              <div className="whitespace-pre-line font-mono text-[11px] text-slate-800">
                {doc.lkpd.aktivitas2.kunci}
              </div>
            </div>
          )}
        </div>

        {/* Aktivitas 3: Merefleksi */}
        <div className="border border-slate-300 rounded-lg p-4 bg-white avoid-break">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-6 rounded-full bg-amber-600 text-white inline-flex items-center justify-center text-xs font-bold">3</span>
            <h4 className="font-bold text-slate-900 text-sm sm:text-base">
              {doc.lkpd.aktivitas3.nama}
            </h4>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 italic mb-3">
            Instruksi: {doc.lkpd.aktivitas3.instruksi}
          </p>
          <div className="bg-slate-50 p-3 rounded border border-slate-200 text-xs sm:text-sm text-slate-800 whitespace-pre-line">
            {doc.lkpd.aktivitas3.konten}
          </div>
        </div>
      </section>

    </div>
  );
};
