import React, { useState } from 'react';
import { PpmDocument, TeacherProfile } from '../types/ppm';
import { 
  Save, 
  RotateCcw, 
  Plus, 
  Trash2, 
  FileEdit, 
  Check,
  Award,
  BookOpen,
  Calendar,
  School,
  UserCheck,
  BookmarkPlus
} from 'lucide-react';
import { getTeacherProfiles, saveOrUpdateTeacherProfile } from '../utils/teacherStorage';

interface PpmEditorProps {
  document: PpmDocument;
  onSave: (updatedDoc: PpmDocument) => void;
  onCancel: () => void;
}

export const PpmEditor: React.FC<PpmEditorProps> = ({
  document: initialDoc,
  onSave,
  onCancel
}) => {
  const [doc, setDoc] = useState<PpmDocument>(JSON.parse(JSON.stringify(initialDoc)));
  const [activeTab, setActiveTab] = useState<'identitas' | 'desain' | 'langkah' | 'asesmen' | 'lkpd'>('identitas');
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);
  const [teacherProfiles, setTeacherProfiles] = useState<TeacherProfile[]>(() => getTeacherProfiles());
  const [profileSaveSuccess, setProfileSaveSuccess] = useState<boolean>(false);

  const handleSelectTeacherProfile = (profileId: string) => {
    const found = teacherProfiles.find((t) => t.id === profileId);
    if (found) {
      setDoc({
        ...doc,
        metadata: {
          ...doc.metadata,
          guru: found.nama,
          nipGuru: found.nip,
          satuanPendidikan: found.satuanPendidikan || doc.metadata.satuanPendidikan,
          kepalaSekolah: found.kepalaSekolah || doc.metadata.kepalaSekolah,
          nipKepalaSekolah: found.nipKepalaSekolah || doc.metadata.nipKepalaSekolah,
          kota: found.kota || doc.metadata.kota
        }
      });
    }
  };

  const handleSaveCurrentTeacherAsProfile = () => {
    if (!doc.metadata.guru.trim()) return;
    const newProfile: TeacherProfile = {
      id: `guru-${Date.now()}`,
      nama: doc.metadata.guru.trim(),
      nip: doc.metadata.nipGuru.trim() || '-',
      mataPelajaran: doc.metadata.mataPelajaran || '',
      satuanPendidikan: doc.metadata.satuanPendidikan || 'SMA Negeri 1 Lampasio',
      kepalaSekolah: doc.metadata.kepalaSekolah || 'Amri, S.Pd, M.Pd',
      nipKepalaSekolah: doc.metadata.nipKepalaSekolah || '197212222003121004',
      kota: doc.metadata.kota || 'Lampasio'
    };
    const updated = saveOrUpdateTeacherProfile(newProfile);
    setTeacherProfiles(updated);
    setProfileSaveSuccess(true);
    setTimeout(() => setProfileSaveSuccess(false), 2500);
  };

  const handleMetadataChange = (field: keyof typeof doc.metadata, val: string) => {
    setDoc({
      ...doc,
      metadata: { ...doc.metadata, [field]: val }
    });
  };

  const handleDesainChange = (field: keyof typeof doc.desainPembelajaran, val: any) => {
    setDoc({
      ...doc,
      desainPembelajaran: { ...doc.desainPembelajaran, [field]: val }
    });
  };

  const handleSave = () => {
    onSave(doc);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden max-w-5xl mx-auto mb-10">
      {/* Editor Header */}
      <div className="bg-slate-900 text-white p-4 sm:p-5 flex flex-wrap justify-between items-center gap-3">
        <div className="flex items-center gap-2">
          <FileEdit className="w-5 h-5 text-sky-400" />
          <h2 className="font-bold text-base sm:text-lg">
            Editor Dokumen PPM: {doc.metadata.mataPelajaran} Kelas {doc.metadata.kelas}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Tutup Editor
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            {saveSuccess ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            <span>{saveSuccess ? 'Tersimpan!' : 'Simpan Perubahan'}</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 bg-slate-50 overflow-x-auto text-xs sm:text-sm font-medium">
        <button
          type="button"
          onClick={() => setActiveTab('identitas')}
          className={`px-4 py-3 border-b-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'identitas'
              ? 'border-sky-600 text-sky-700 font-bold bg-white'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          1. Identitas & Profil Lulusan
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('desain')}
          className={`px-4 py-3 border-b-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'desain'
              ? 'border-sky-600 text-sky-700 font-bold bg-white'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          2. Desain & Pedagogis
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('langkah')}
          className={`px-4 py-3 border-b-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'langkah'
              ? 'border-sky-600 text-sky-700 font-bold bg-white'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          3. Pengalaman Belajar
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('asesmen')}
          className={`px-4 py-3 border-b-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'asesmen'
              ? 'border-sky-600 text-sky-700 font-bold bg-white'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          4. Asesmen & Kunci Soal
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('lkpd')}
          className={`px-4 py-3 border-b-2 whitespace-nowrap cursor-pointer ${
            activeTab === 'lkpd'
              ? 'border-sky-600 text-sky-700 font-bold bg-white'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          5. Lembar Kerja (LKPD)
        </button>
      </div>

      {/* Tab Content */}
      <div className="p-5 sm:p-6 space-y-5 text-sm text-slate-800">
        
        {/* TAB 1: IDENTITAS */}
        {activeTab === 'identitas' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Satuan Pendidikan</label>
                <input
                  type="text"
                  value={doc.metadata.satuanPendidikan}
                  onChange={(e) => handleMetadataChange('satuanPendidikan', e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg text-xs sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Mata Pelajaran</label>
                <input
                  type="text"
                  value={doc.metadata.mataPelajaran}
                  onChange={(e) => handleMetadataChange('mataPelajaran', e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg text-xs sm:text-sm font-bold text-sky-900"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Kelas & Fase</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={doc.metadata.kelas}
                    onChange={(e) => handleMetadataChange('kelas', e.target.value)}
                    placeholder="XI"
                    className="w-1/2 p-2 border border-slate-300 rounded-lg text-xs sm:text-sm"
                  />
                  <input
                    type="text"
                    value={doc.metadata.fase}
                    onChange={(e) => handleMetadataChange('fase', e.target.value)}
                    placeholder="F"
                    className="w-1/2 p-2 border border-slate-300 rounded-lg text-xs sm:text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Alokasi Waktu</label>
                <input
                  type="text"
                  value={doc.metadata.alokasiWaktu}
                  onChange={(e) => handleMetadataChange('alokasiWaktu', e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg text-xs sm:text-sm"
                />
              </div>
              {/* Profil Guru Cepat */}
              <div className="sm:col-span-2 bg-sky-50/70 border border-sky-200 rounded-lg p-3 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <UserCheck className="w-4 h-4 text-sky-600 shrink-0" />
                  <span className="text-xs font-bold text-sky-950">Pilih Profil Guru Tersimpan:</span>
                  <select
                    onChange={(e) => handleSelectTeacherProfile(e.target.value)}
                    disabled={teacherProfiles.length === 0}
                    className="text-xs py-1 px-2 border border-sky-300 rounded bg-white font-medium text-slate-800 focus:ring-1 focus:ring-sky-500 disabled:opacity-60"
                  >
                    <option value="">
                      {teacherProfiles.length === 0
                        ? '-- Belum ada profil tersimpan --'
                        : '-- Pilih Guru Pengampu --'}
                    </option>
                    {teacherProfiles.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.nama} ({t.mataPelajaran || 'Umum'})
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="button"
                  onClick={handleSaveCurrentTeacherAsProfile}
                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-white hover:bg-sky-100 border border-sky-300 text-sky-800 rounded text-xs font-semibold transition-colors cursor-pointer"
                  title="Simpan nama guru ini ke daftar profil untuk modul lainnya"
                >
                  <BookmarkPlus className="w-3.5 h-3.5 text-sky-600" />
                  <span>{profileSaveSuccess ? 'Tersimpan ke Profil!' : 'Simpan Nama ke Daftar Profil'}</span>
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Guru Pengampu</label>
                <input
                  type="text"
                  value={doc.metadata.guru}
                  onChange={(e) => handleMetadataChange('guru', e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg text-xs sm:text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">NIP Guru</label>
                <input
                  type="text"
                  value={doc.metadata.nipGuru}
                  onChange={(e) => handleMetadataChange('nipGuru', e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg text-xs sm:text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Kepala Sekolah</label>
                <input
                  type="text"
                  value={doc.metadata.kepalaSekolah}
                  onChange={(e) => handleMetadataChange('kepalaSekolah', e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg text-xs sm:text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">NIP Kepala Sekolah</label>
                <input
                  type="text"
                  value={doc.metadata.nipKepalaSekolah}
                  onChange={(e) => handleMetadataChange('nipKepalaSekolah', e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg text-xs sm:text-sm font-mono"
                />
              </div>
            </div>

            {/* Karakteristik Peserta Didik */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Karakteristik & Tingkat Kesiapan Peserta Didik
              </label>
              <textarea
                rows={3}
                value={doc.identifikasi.pesertaDidik}
                onChange={(e) =>
                  setDoc({
                    ...doc,
                    identifikasi: { ...doc.identifikasi, pesertaDidik: e.target.value }
                  })
                }
                className="w-full p-2 border border-slate-300 rounded-lg text-xs sm:text-sm"
              />
            </div>

            {/* Lingkup Materi */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Lingkup Materi Pelajaran
              </label>
              <textarea
                rows={3}
                value={doc.identifikasi.materiPelajaran}
                onChange={(e) =>
                  setDoc({
                    ...doc,
                    identifikasi: { ...doc.identifikasi, materiPelajaran: e.target.value }
                  })
                }
                className="w-full p-2 border border-slate-300 rounded-lg text-xs sm:text-sm"
              />
            </div>
          </div>
        )}

        {/* TAB 2: DESAIN PEMBELAJARAN */}
        {activeTab === 'desain' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Topik Pembelajaran
              </label>
              <input
                type="text"
                value={doc.desainPembelajaran.topikPembelajaran}
                onChange={(e) => handleDesainChange('topikPembelajaran', e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg text-xs sm:text-sm font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Capaian Pembelajaran (CP)
              </label>
              <textarea
                rows={3}
                value={doc.desainPembelajaran.capaianPembelajaran}
                onChange={(e) => handleDesainChange('capaianPembelajaran', e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg text-xs sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tujuan Pembelajaran (TP) Terintegrasi Taksonomi Bloom
              </label>
              <textarea
                rows={3}
                value={doc.desainPembelajaran.tujuanPembelajaran}
                onChange={(e) => handleDesainChange('tujuanPembelajaran', e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg text-xs sm:text-sm"
              />
            </div>

            {/* Prinsip Deep Learning */}
            <div className="bg-sky-50/60 p-4 rounded-xl border border-sky-200 space-y-3">
              <h4 className="font-bold text-sky-950 text-xs uppercase">
                Praktik Pedagogis & Prinsip Deep Learning
              </h4>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Metode Pembelajaran</label>
                <input
                  type="text"
                  value={doc.desainPembelajaran.praktikPedagogis.metode}
                  onChange={(e) =>
                    setDoc({
                      ...doc,
                      desainPembelajaran: {
                        ...doc.desainPembelajaran,
                        praktikPedagogis: { ...doc.desainPembelajaran.praktikPedagogis, metode: e.target.value }
                      }
                    })
                  }
                  className="w-full p-2 border border-slate-300 rounded-lg text-xs sm:text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Prinsip Berkesadaran (Mindfulness)</label>
                <input
                  type="text"
                  value={doc.desainPembelajaran.praktikPedagogis.berkesadaran}
                  onChange={(e) =>
                    setDoc({
                      ...doc,
                      desainPembelajaran: {
                        ...doc.desainPembelajaran,
                        praktikPedagogis: { ...doc.desainPembelajaran.praktikPedagogis, berkesadaran: e.target.value }
                      }
                    })
                  }
                  className="w-full p-2 border border-slate-300 rounded-lg text-xs sm:text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Prinsip Bermakna (Meaningful)</label>
                <input
                  type="text"
                  value={doc.desainPembelajaran.praktikPedagogis.bermakna}
                  onChange={(e) =>
                    setDoc({
                      ...doc,
                      desainPembelajaran: {
                        ...doc.desainPembelajaran,
                        praktikPedagogis: { ...doc.desainPembelajaran.praktikPedagogis, bermakna: e.target.value }
                      }
                    })
                  }
                  className="w-full p-2 border border-slate-300 rounded-lg text-xs sm:text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Prinsip Menggembirakan (Joyful)</label>
                <input
                  type="text"
                  value={doc.desainPembelajaran.praktikPedagogis.menggembirakan}
                  onChange={(e) =>
                    setDoc({
                      ...doc,
                      desainPembelajaran: {
                        ...doc.desainPembelajaran,
                        praktikPedagogis: { ...doc.desainPembelajaran.praktikPedagogis, menggembirakan: e.target.value }
                      }
                    })
                  }
                  className="w-full p-2 border border-slate-300 rounded-lg text-xs sm:text-sm bg-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PENGALAMAN BELAJAR */}
        {activeTab === 'langkah' && (
          <div className="space-y-6">
            <p className="text-xs text-slate-600">
              Edit alokasi waktu dan rangkaian aktivitas pada setiap pertemuan pembelajaran:
            </p>

            {doc.pengalamanBelajar.map((step, idx) => (
              <div key={idx} className="border border-slate-300 rounded-xl p-4 bg-slate-50/50 space-y-3">
                <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-200 pb-2">
                  <span className="font-bold text-slate-900 text-sm">
                    {step.pertemuan}
                  </span>
                  <input
                    type="text"
                    value={step.alokasi}
                    onChange={(e) => {
                      const updated = [...doc.pengalamanBelajar];
                      updated[idx].alokasi = e.target.value;
                      setDoc({ ...doc, pengalamanBelajar: updated });
                    }}
                    className="p-1 border border-slate-300 rounded text-xs w-32 bg-white"
                    placeholder="45 Menit"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Fokus Pertemuan</label>
                  <input
                    type="text"
                    value={step.fokus}
                    onChange={(e) => {
                      const updated = [...doc.pengalamanBelajar];
                      updated[idx].fokus = e.target.value;
                      setDoc({ ...doc, pengalamanBelajar: updated });
                    }}
                    className="w-full p-2 border border-slate-300 rounded-lg text-xs sm:text-sm bg-white font-medium"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-700">Tahap Memahami (Observasi & Scaffolding):</label>
                  <textarea
                    rows={2}
                    value={step.kegiatanInti.tahapMemahami.join('\n')}
                    onChange={(e) => {
                      const updated = [...doc.pengalamanBelajar];
                      updated[idx].kegiatanInti.tahapMemahami = e.target.value.split('\n').filter(Boolean);
                      setDoc({ ...doc, pengalamanBelajar: updated });
                    }}
                    className="w-full p-2 border border-slate-300 rounded-lg text-xs bg-white"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-700">Tahap Mengaplikasi (Praktik Kolaboratif):</label>
                  <textarea
                    rows={2}
                    value={step.kegiatanInti.tahapMengaplikasi.join('\n')}
                    onChange={(e) => {
                      const updated = [...doc.pengalamanBelajar];
                      updated[idx].kegiatanInti.tahapMengaplikasi = e.target.value.split('\n').filter(Boolean);
                      setDoc({ ...doc, pengalamanBelajar: updated });
                    }}
                    className="w-full p-2 border border-slate-300 rounded-lg text-xs bg-white"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-700">Tahap Merefleksi (Refleksi Suasana & Konten):</label>
                  <textarea
                    rows={2}
                    value={step.kegiatanInti.tahapMerefleksi.join('\n')}
                    onChange={(e) => {
                      const updated = [...doc.pengalamanBelajar];
                      updated[idx].kegiatanInti.tahapMerefleksi = e.target.value.split('\n').filter(Boolean);
                      setDoc({ ...doc, pengalamanBelajar: updated });
                    }}
                    className="w-full p-2 border border-slate-300 rounded-lg text-xs bg-white"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: ASESMEN & KUNCI SOAL */}
        {activeTab === 'asesmen' && (
          <div className="space-y-6">
            <h3 className="font-bold text-slate-900 text-sm">Lampiran Butir Soal Ujian Sumatif & Kunci Jawaban</h3>
            {doc.asesmenPembelajaran.asesmenSumatif.soalUraian.map((soal, sIdx) => (
              <div key={sIdx} className="border border-slate-300 rounded-xl p-4 bg-slate-50/50 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-800 text-xs">Soal No. {soal.no}</span>
                  <input
                    type="text"
                    value={soal.tingkatBloom}
                    onChange={(e) => {
                      const updated = [...doc.asesmenPembelajaran.asesmenSumatif.soalUraian];
                      updated[sIdx].tingkatBloom = e.target.value;
                      setDoc({
                        ...doc,
                        asesmenPembelajaran: {
                          ...doc.asesmenPembelajaran,
                          asesmenSumatif: { ...doc.asesmenPembelajaran.asesmenSumatif, soalUraian: updated }
                        }
                      });
                    }}
                    className="p-1 border border-slate-300 rounded text-xs w-48 bg-white font-semibold text-sky-800"
                    placeholder="C2 - Pemahaman"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Pertanyaan Soal</label>
                  <textarea
                    rows={3}
                    value={soal.soal}
                    onChange={(e) => {
                      const updated = [...doc.asesmenPembelajaran.asesmenSumatif.soalUraian];
                      updated[sIdx].soal = e.target.value;
                      setDoc({
                        ...doc,
                        asesmenPembelajaran: {
                          ...doc.asesmenPembelajaran,
                          asesmenSumatif: { ...doc.asesmenPembelajaran.asesmenSumatif, soalUraian: updated }
                        }
                      });
                    }}
                    className="w-full p-2 border border-slate-300 rounded-lg text-xs bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-emerald-800 mb-1">Kunci Jawaban & Pembahasan</label>
                  <textarea
                    rows={4}
                    value={soal.kunciJawaban}
                    onChange={(e) => {
                      const updated = [...doc.asesmenPembelajaran.asesmenSumatif.soalUraian];
                      updated[sIdx].kunciJawaban = e.target.value;
                      setDoc({
                        ...doc,
                        asesmenPembelajaran: {
                          ...doc.asesmenPembelajaran,
                          asesmenSumatif: { ...doc.asesmenPembelajaran.asesmenSumatif, soalUraian: updated }
                        }
                      });
                    }}
                    className="w-full p-2 border border-emerald-300 rounded-lg text-xs bg-emerald-50/30 font-mono"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: LKPD */}
        {activeTab === 'lkpd' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Judul LKPD</label>
              <input
                type="text"
                value={doc.lkpd.judul}
                onChange={(e) => setDoc({ ...doc, lkpd: { ...doc.lkpd, judul: e.target.value } })}
                className="w-full p-2 border border-slate-300 rounded-lg text-xs sm:text-sm font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Petunjuk Pengerjaan</label>
              <textarea
                rows={3}
                value={doc.lkpd.petunjuk}
                onChange={(e) => setDoc({ ...doc, lkpd: { ...doc.lkpd, petunjuk: e.target.value } })}
                className="w-full p-2 border border-slate-300 rounded-lg text-xs"
              />
            </div>

            {/* Aktivitas 1 */}
            <div className="border border-slate-300 p-3 rounded-lg bg-slate-50 space-y-2">
              <span className="font-bold text-xs text-sky-900">Aktivitas 1 (Tahap Memahami)</span>
              <input
                type="text"
                value={doc.lkpd.aktivitas1.nama}
                onChange={(e) =>
                  setDoc({
                    ...doc,
                    lkpd: {
                      ...doc.lkpd,
                      aktivitas1: { ...doc.lkpd.aktivitas1, nama: e.target.value }
                    }
                  })
                }
                className="w-full p-1.5 border border-slate-300 rounded text-xs font-semibold bg-white"
              />
              <textarea
                rows={3}
                value={doc.lkpd.aktivitas1.konten}
                onChange={(e) =>
                  setDoc({
                    ...doc,
                    lkpd: {
                      ...doc.lkpd,
                      aktivitas1: { ...doc.lkpd.aktivitas1, konten: e.target.value }
                    }
                  })
                }
                className="w-full p-2 border border-slate-300 rounded text-xs bg-white font-mono"
              />
            </div>

            {/* Aktivitas 2 */}
            <div className="border border-slate-300 p-3 rounded-lg bg-slate-50 space-y-2">
              <span className="font-bold text-xs text-emerald-900">Aktivitas 2 (Tahap Mengaplikasi)</span>
              <input
                type="text"
                value={doc.lkpd.aktivitas2.nama}
                onChange={(e) =>
                  setDoc({
                    ...doc,
                    lkpd: {
                      ...doc.lkpd,
                      aktivitas2: { ...doc.lkpd.aktivitas2, nama: e.target.value }
                    }
                  })
                }
                className="w-full p-1.5 border border-slate-300 rounded text-xs font-semibold bg-white"
              />
              <textarea
                rows={3}
                value={doc.lkpd.aktivitas2.konten}
                onChange={(e) =>
                  setDoc({
                    ...doc,
                    lkpd: {
                      ...doc.lkpd,
                      aktivitas2: { ...doc.lkpd.aktivitas2, konten: e.target.value }
                    }
                  })
                }
                className="w-full p-2 border border-slate-300 rounded text-xs bg-white font-mono"
              />
            </div>
          </div>
        )}

      </div>

      {/* Footer Controls */}
      <div className="bg-slate-50 p-4 border-t border-slate-200 flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
        >
          Batal
        </button>
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-colors cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>Simpan Perubahan Dokumen</span>
        </button>
      </div>

    </div>
  );
};
