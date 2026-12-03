import React, { useState } from 'react';
import {
  PpmDocument,
  ProtaPromesPlan,
  ProtaUnitItem,
  SemesterType
} from '../types/ppm';
import { SchoolLogo } from './SchoolLogo';
import {
  BookOpen,
  CalendarRange,
  CheckCircle2,
  Edit3,
  ExternalLink,
  Plus,
  RefreshCw,
  Save,
  Sparkles,
  Trash2,
  X
} from 'lucide-react';

interface ProtaViewerProps {
  plan: ProtaPromesPlan;
  activeDoc: PpmDocument;
  allModules: PpmDocument[];
  isEditMode: boolean;
  onToggleEditMode: () => void;
  onUpdatePlan: (updatedPlan: ProtaPromesPlan) => void;
  onResetSync: () => void;
  onOpenModule: (moduleId: string) => void;
  onCreateModuleFromUnit: (unit: ProtaUnitItem) => void;
  onGoToPromes: (semester: SemesterType) => void;
}

export const ProtaViewer: React.FC<ProtaViewerProps> = ({
  plan,
  activeDoc,
  allModules,
  isEditMode,
  onToggleEditMode,
  onUpdatePlan,
  onResetSync,
  onOpenModule,
  onCreateModuleFromUnit,
  onGoToPromes
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSemester, setNewSemester] = useState<SemesterType>('Ganjil');
  const [newKodeAtp, setNewKodeAtp] = useState('');
  const [newTopik, setNewTopik] = useState('');
  const [newTp, setNewTp] = useState('');
  const [newJp, setNewJp] = useState<number>(plan.jpPerMinggu * 2 || 6);
  const [newTm, setNewTm] = useState<number>(3);
  const [newKet, setNewKet] = useState('Rencana ATP Kurikulum Merdeka');

  const ganjilUnits = plan.protaUnits.filter((u) => u.semester === 'Ganjil');
  const genapUnits = plan.protaUnits.filter((u) => u.semester === 'Genap');

  const totalJpGanjil = ganjilUnits.reduce((sum, u) => sum + (Number(u.alokasiJp) || 0), 0);
  const totalJpGenap = genapUnits.reduce((sum, u) => sum + (Number(u.alokasiJp) || 0), 0);
  const totalJpSetahun = totalJpGanjil + totalJpGenap;
  const linkedCount = plan.protaUnits.filter(
    (u) => u.linkedModuleId && allModules.some((m) => m.id === u.linkedModuleId)
  ).length;

  const handleFieldChange = (
    unitId: string,
    field: keyof ProtaUnitItem,
    value: string | number
  ) => {
    const nextUnits = plan.protaUnits.map((u) => {
      if (u.id !== unitId) return u;
      return {
        ...u,
        [field]: value
      };
    });
    onUpdatePlan({
      ...plan,
      protaUnits: nextUnits
    });
  };

  const handleDeleteUnit = (unitId: string) => {
    const nextUnits = plan.protaUnits.filter((u) => u.id !== unitId);
    onUpdatePlan({
      ...plan,
      protaUnits: nextUnits
    });
  };

  const handleAddUnit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopik.trim()) return;
    const prefix = plan.kelas === 'X' ? '10' : plan.kelas === 'XI' ? '11' : '12';
    const nextIdx = plan.protaUnits.length + 1;
    const created: ProtaUnitItem = {
      id: `prota-${Date.now()}`,
      semester: newSemester,
      kodeAtp: newKodeAtp.trim() || `${prefix}.${nextIdx}`,
      topik: newTopik.trim(),
      tujuanPembelajaran:
        newTp.trim() ||
        `Murid mampu memahami, menganalisis, dan menerapkan konsep ${newTopik.trim()} secara kontekstual.`,
      alokasiJp: Math.max(1, Number(newJp) || 6),
      jumlahPertemuan: Math.max(1, Number(newTm) || 3),
      keterangan: newKet.trim() || 'Rencana ATP Kurikulum Merdeka'
    };

    onUpdatePlan({
      ...plan,
      protaUnits: [...plan.protaUnits, created]
    });

    setNewTopik('');
    setNewTp('');
    setNewKodeAtp('');
    setShowAddForm(false);
  };

  const handleJpPerMingguChange = (val: number) => {
    const clean = Math.max(1, Math.min(12, Number(val) || 2));
    onUpdatePlan({
      ...plan,
      jpPerMinggu: clean
    });
  };

  const renderSemesterRows = (
    units: ProtaUnitItem[],
    semester: SemesterType,
    semesterTitle: string,
    totalJp: number
  ) => {
    return (
      <>
        <tr className="bg-sky-50/90">
          <td colSpan={6} className="px-3 py-2 border border-slate-300">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-900">
                {semesterTitle}
              </span>
              <button
                type="button"
                onClick={() => onGoToPromes(semester)}
                className="no-print inline-flex items-center gap-1.5 text-[11px] font-semibold text-sky-800 hover:text-sky-950 bg-white border border-sky-200 px-2.5 py-1 rounded-md shadow-2xs transition-colors whitespace-nowrap cursor-pointer"
              >
                <CalendarRange className="w-3.5 h-3.5 text-sky-600" />
                <span>Buka Promes {semester}</span>
              </button>
            </div>
          </td>
        </tr>

        {units.length === 0 ? (
          <tr>
            <td
              colSpan={6}
              className="px-4 py-6 text-center text-xs text-slate-500 italic border border-slate-300"
            >
              Belum ada unit pembelajaran di Semester {semester}. Gunakan tombol Tambah Unit untuk menambahkan materi.
            </td>
          </tr>
        ) : (
          units.map((unit, idx) => {
            const linkedMod = unit.linkedModuleId
              ? allModules.find((m) => m.id === unit.linkedModuleId)
              : undefined;
            const isActiveModule = linkedMod?.id === activeDoc.id;

            return (
              <tr
                key={unit.id}
                className={`${
                  isActiveModule ? 'bg-sky-50/40' : 'bg-white hover:bg-slate-50/60'
                } transition-colors`}
              >
                <td className="px-2.5 py-2.5 text-center font-semibold text-xs border border-slate-300 tabular-nums align-top">
                  {idx + 1}
                </td>
                <td className="px-2.5 py-2.5 text-center border border-slate-300 align-top">
                  {isEditMode ? (
                    <div className="space-y-1">
                      <input
                        type="text"
                        value={unit.kodeAtp}
                        onChange={(e) => handleFieldChange(unit.id, 'kodeAtp', e.target.value)}
                        className="w-16 text-center font-mono text-xs font-bold border border-slate-300 rounded px-1 py-0.5 bg-white"
                      />
                      <select
                        value={unit.semester}
                        onChange={(e) =>
                          handleFieldChange(unit.id, 'semester', e.target.value as SemesterType)
                        }
                        className="w-full text-[11px] border border-slate-300 rounded px-1 py-0.5 bg-white"
                      >
                        <option value="Ganjil">Ganjil</option>
                        <option value="Genap">Genap</option>
                      </select>
                    </div>
                  ) : (
                    <span className="font-mono text-xs font-bold text-sky-800 tabular-nums">
                      {unit.kodeAtp}
                    </span>
                  )}
                </td>
                <td className="px-3 py-2.5 border border-slate-300 align-top">
                  {isEditMode ? (
                    <div className="space-y-1.5">
                      <input
                        type="text"
                        value={unit.topik}
                        onChange={(e) => handleFieldChange(unit.id, 'topik', e.target.value)}
                        className="w-full text-xs font-bold text-slate-900 border border-slate-300 rounded px-2 py-1 bg-white"
                        placeholder="Topik / Materi Pokok"
                      />
                      <textarea
                        rows={2}
                        value={unit.tujuanPembelajaran}
                        onChange={(e) =>
                          handleFieldChange(unit.id, 'tujuanPembelajaran', e.target.value)
                        }
                        className="w-full text-xs text-slate-700 border border-slate-300 rounded px-2 py-1 bg-white"
                        placeholder="Tujuan Pembelajaran"
                      />
                    </div>
                  ) : (
                    <div>
                      <div className="font-bold text-xs sm:text-sm text-slate-900 leading-snug">
                        {unit.topik}
                      </div>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {unit.tujuanPembelajaran}
                      </p>
                    </div>
                  )}
                </td>
                <td className="px-2.5 py-2.5 text-center border border-slate-300 tabular-nums align-top">
                  {isEditMode ? (
                    <div className="space-y-1">
                      <label className="block text-[10px] text-slate-500">JP</label>
                      <input
                        type="number"
                        min={1}
                        max={60}
                        value={unit.alokasiJp}
                        onChange={(e) =>
                          handleFieldChange(
                            unit.id,
                            'alokasiJp',
                            Math.max(1, parseInt(e.target.value, 10) || 1)
                          )
                        }
                        className="w-16 text-center text-xs font-bold border border-slate-300 rounded px-1 py-0.5 bg-white"
                      />
                      <label className="block text-[10px] text-slate-500 mt-1">TM</label>
                      <input
                        type="number"
                        min={1}
                        max={20}
                        value={unit.jumlahPertemuan}
                        onChange={(e) =>
                          handleFieldChange(
                            unit.id,
                            'jumlahPertemuan',
                            Math.max(1, parseInt(e.target.value, 10) || 1)
                          )
                        }
                        className="w-16 text-center text-xs border border-slate-300 rounded px-1 py-0.5 bg-white"
                      />
                    </div>
                  ) : (
                    <div className="space-y-0.5">
                      <div className="text-xs sm:text-sm font-bold text-slate-900">
                        {unit.alokasiJp} JP
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {unit.jumlahPertemuan} Tatap Muka
                      </div>
                    </div>
                  )}
                </td>
                <td className="px-2.5 py-2.5 border border-slate-300 align-top">
                  {isEditMode ? (
                    <input
                      type="text"
                      value={unit.keterangan || ''}
                      onChange={(e) => handleFieldChange(unit.id, 'keterangan', e.target.value)}
                      className="w-full text-xs border border-slate-300 rounded px-2 py-1 bg-white"
                    />
                  ) : (
                    <span className="text-xs text-slate-600">{unit.keterangan || '-'}</span>
                  )}
                </td>
                <td className="px-2.5 py-2.5 border border-slate-300 align-top no-print">
                  <div className="flex flex-col gap-1.5 items-start">
                    {linkedMod ? (
                      <button
                        type="button"
                        onClick={() => onOpenModule(linkedMod.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                          isActiveModule
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                            : 'bg-sky-50 border-sky-200 text-sky-800 hover:bg-sky-100'
                        }`}
                        title="Buka Modul PPM terkait topik ini"
                      >
                        {isActiveModule ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        ) : (
                          <ExternalLink className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                        )}
                        <span>{isActiveModule ? 'Modul Aktif' : 'Buka Modul PPM'}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onCreateModuleFromUnit(unit)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-sky-50 hover:border-sky-300 hover:text-sky-900 transition-colors whitespace-nowrap cursor-pointer"
                        title="Buat Modul PPM otomatis sesuai topik & JP unit ini"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>Buat Modul PPM</span>
                      </button>
                    )}

                    {isEditMode && (
                      <button
                        type="button"
                        onClick={() => handleDeleteUnit(unit.id)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold text-red-700 hover:bg-red-50 border border-red-200 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3 shrink-0" />
                        <span>Hapus</span>
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })
        )}

        <tr className="bg-slate-50 font-semibold">
          <td
            colSpan={3}
            className="px-3 py-2 text-right text-xs font-bold text-slate-800 border border-slate-300"
          >
            Jumlah Alokasi Waktu Semester {semester}
          </td>
          <td className="px-2.5 py-2 text-center text-xs sm:text-sm font-extrabold text-sky-900 border border-slate-300 tabular-nums">
            {totalJp} JP
          </td>
          <td colSpan={2} className="px-3 py-2 text-xs text-slate-500 border border-slate-300">
            {units.length} Unit Pembelajaran
          </td>
        </tr>
      </>
    );
  };

  return (
    <div className="space-y-4">
      {/* Control Strip (No-print) */}
      <div className="no-print bg-white border border-slate-200 rounded-xl p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div>
            <span className="text-slate-500 block text-[11px]">Sinkron Perangkat</span>
            <strong className="text-slate-900 font-bold">
              {plan.mataPelajaran} &bull; Kelas {plan.kelas} (Fase {plan.fase})
            </strong>
          </div>
          <div className="h-7 w-px bg-slate-200 hidden sm:block" />
          <div className="flex items-center gap-4 tabular-nums">
            <div>
              <span className="text-slate-500 block text-[11px]">Total Tahunan</span>
              <strong className="text-sky-800 font-extrabold text-sm">{totalJpSetahun} JP</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[11px]">Ganjil / Genap</span>
              <strong className="text-slate-800 font-bold">
                {totalJpGanjil} / {totalJpGenap} JP
              </strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[11px]">Modul PPM Terhubung</span>
              <strong className="text-emerald-700 font-bold">
                {linkedCount} / {plan.protaUnits.length} Unit
              </strong>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5">
            <span className="font-medium whitespace-nowrap">JP/Minggu:</span>
            <input
              type="number"
              min={1}
              max={12}
              value={plan.jpPerMinggu}
              onChange={(e) => handleJpPerMingguChange(parseInt(e.target.value, 10))}
              className="w-12 text-center font-bold text-slate-900 bg-white border border-slate-300 rounded px-1 py-0.5 tabular-nums"
            />
          </label>

          <button
            type="button"
            onClick={() => setShowAddForm(!showAddForm)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            {showAddForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5 text-sky-600" />}
            <span>{showAddForm ? 'Tutup Form' : 'Tambah Unit'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleEditMode}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              isEditMode
                ? 'bg-emerald-600 border-emerald-700 text-white'
                : 'bg-white border-slate-300 text-slate-800 hover:bg-amber-50'
            }`}
          >
            {isEditMode ? <Save className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5 text-amber-600" />}
            <span>{isEditMode ? 'Selesai Edit' : 'Edit Tabel Prota'}</span>
          </button>

          <button
            type="button"
            onClick={onResetSync}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
            title="Sinkronkan ulang seluruh daftar unit berdasarkan Modul PPM & Katalog Mapel"
          >
            <RefreshCw className="w-3.5 h-3.5 text-slate-600" />
            <span>Sinkron Ulang</span>
          </button>
        </div>
      </div>

      {/* Add Unit Drawer */}
      {showAddForm && (
        <form
          onSubmit={handleAddUnit}
          className="no-print bg-white border border-sky-200 rounded-xl p-4 shadow-xs space-y-3"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-sky-900">
              Tambah Unit Pembelajaran ke Program Tahunan
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Semester</label>
              <select
                value={newSemester}
                onChange={(e) => setNewSemester(e.target.value as SemesterType)}
                className="w-full p-2 border border-slate-300 rounded-lg bg-white"
              >
                <option value="Ganjil">Semester Ganjil</option>
                <option value="Genap">Semester Genap</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Kode ATP</label>
              <input
                type="text"
                value={newKodeAtp}
                onChange={(e) => setNewKodeAtp(e.target.value)}
                placeholder="Contoh: 11.6"
                className="w-full p-2 border border-slate-300 rounded-lg bg-white font-mono"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Alokasi JP</label>
              <input
                type="number"
                min={1}
                max={60}
                value={newJp}
                onChange={(e) => setNewJp(parseInt(e.target.value, 10) || 6)}
                className="w-full p-2 border border-slate-300 rounded-lg bg-white tabular-nums"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Tatap Muka (TM)</label>
              <input
                type="number"
                min={1}
                max={20}
                value={newTm}
                onChange={(e) => setNewTm(parseInt(e.target.value, 10) || 3)}
                className="w-full p-2 border border-slate-300 rounded-lg bg-white tabular-nums"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Topik / Materi Pokok</label>
              <input
                type="text"
                required
                value={newTopik}
                onChange={(e) => setNewTopik(e.target.value)}
                placeholder="Masukkan topik pembelajaran baru..."
                className="w-full p-2 border border-slate-300 rounded-lg bg-white"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Keterangan</label>
              <input
                type="text"
                value={newKet}
                onChange={(e) => setNewKet(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg bg-white"
              />
            </div>
          </div>
          <div className="text-xs">
            <label className="block font-semibold text-slate-700 mb-1">Tujuan Pembelajaran (TP)</label>
            <textarea
              rows={2}
              value={newTp}
              onChange={(e) => setNewTp(e.target.value)}
              placeholder="Murid mampu..."
              className="w-full p-2 border border-slate-300 rounded-lg bg-white"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold cursor-pointer"
            >
              Simpan ke Prota & Promes
            </button>
          </div>
        </form>
      )}

      {/* Printable Official Document Sheet */}
      <div className="print-container bg-white max-w-4xl mx-auto shadow-md rounded-xl p-6 sm:p-10 border border-slate-200 text-slate-900 leading-relaxed">
        {/* Institutional Header */}
        <div className="flex items-center justify-between gap-4 border-b-4 border-double border-slate-800 pb-4 mb-6">
          <div className="shrink-0">
            <SchoolLogo size={74} />
          </div>
          <div className="text-center flex-1">
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
              Perangkat Pembelajaran Kurikulum Merdeka
            </p>
            <h2 className="text-lg sm:text-xl font-extrabold uppercase tracking-wide text-slate-900 mt-0.5">
              PROGRAM TAHUNAN (PROTA)
            </h2>
            <p className="text-xs sm:text-sm font-bold text-sky-800 uppercase">
              {plan.satuanPendidikan}
            </p>
            <p className="text-[11px] text-slate-500">
              Kabupaten Tolitoli, Provinsi Sulawesi Tengah
            </p>
          </div>
          <div className="w-[74px] hidden sm:block" />
        </div>

        {/* Identity Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg p-4 mb-5">
          <div className="flex">
            <span className="w-36 font-semibold text-slate-600 shrink-0">Mata Pelajaran</span>
            <span className="font-bold text-slate-900">: {plan.mataPelajaran}</span>
          </div>
          <div className="flex">
            <span className="w-36 font-semibold text-slate-600 shrink-0">Tahun Pelajaran</span>
            <span className="font-bold text-slate-900 tabular-nums">: {plan.tahunPelajaran}</span>
          </div>
          <div className="flex">
            <span className="w-36 font-semibold text-slate-600 shrink-0">Kelas / Fase</span>
            <span className="font-semibold text-slate-900">
              : Kelas {plan.kelas} / Fase {plan.fase}
            </span>
          </div>
          <div className="flex">
            <span className="w-36 font-semibold text-slate-600 shrink-0">Alokasi / Minggu</span>
            <span className="font-semibold text-slate-900 tabular-nums">
              : {plan.jpPerMinggu} JP / Minggu (45 Menit/JP)
            </span>
          </div>
          <div className="flex">
            <span className="w-36 font-semibold text-slate-600 shrink-0">Guru Pengampu</span>
            <span className="font-semibold text-slate-900">: {plan.guru}</span>
          </div>
          <div className="flex">
            <span className="w-36 font-semibold text-slate-600 shrink-0">Total Alokasi</span>
            <span className="font-extrabold text-sky-800 tabular-nums">: {totalJpSetahun} JP Setahun</span>
          </div>
        </div>

        {/* Capaian Pembelajaran */}
        <div className="border border-slate-300 rounded-lg p-3.5 mb-6 bg-white">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-900 mb-1">
            <BookOpen className="w-3.5 h-3.5 text-sky-700" />
            <span>Capaian Pembelajaran (CP) Fase {plan.fase}</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 text-justify leading-relaxed">
            {plan.capaianPembelajaran}
          </p>
        </div>

        {/* Main Prota Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-slate-300 text-left">
            <thead>
              <tr className="bg-slate-100 text-slate-900 text-xs font-bold uppercase tracking-wider">
                <th className="px-2.5 py-2.5 text-center border border-slate-300 w-10">No</th>
                <th className="px-2.5 py-2.5 text-center border border-slate-300 w-20">ATP</th>
                <th className="px-3 py-2.5 border border-slate-300">
                  Topik / Materi Pokok &amp; Tujuan Pembelajaran
                </th>
                <th className="px-2.5 py-2.5 text-center border border-slate-300 w-28">
                  Alokasi Waktu
                </th>
                <th className="px-2.5 py-2.5 border border-slate-300 w-36">Keterangan</th>
                <th className="px-2.5 py-2.5 border border-slate-300 w-36 no-print">
                  Kaitan Modul PPM
                </th>
              </tr>
            </thead>
            <tbody>
              {renderSemesterRows(
                ganjilUnits,
                'Ganjil',
                'Semester Ganjil (Juli – Desember)',
                totalJpGanjil
              )}
              {renderSemesterRows(
                genapUnits,
                'Genap',
                'Semester Genap (Januari – Juni)',
                totalJpGenap
              )}
              <tr className="bg-slate-100 font-bold">
                <td
                  colSpan={3}
                  className="px-3 py-2.5 text-right text-xs sm:text-sm font-extrabold text-slate-900 border border-slate-300"
                >
                  TOTAL ALOKASI WAKTU 1 TAHUN PELAJARAN
                </td>
                <td className="px-2.5 py-2.5 text-center text-sm font-extrabold text-slate-900 border border-slate-300 tabular-nums">
                  {totalJpSetahun} JP
                </td>
                <td
                  colSpan={2}
                  className="px-3 py-2.5 text-xs font-semibold text-slate-700 border border-slate-300 tabular-nums"
                >
                  {plan.protaUnits.length} Unit Pembelajaran
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Official Signature Block */}
        <div className="avoid-break grid grid-cols-2 gap-8 mt-10 pt-4 text-center text-xs sm:text-sm">
          <div>
            <p className="text-slate-600">Mengetahui,</p>
            <p className="font-bold text-slate-900">Kepala {plan.satuanPendidikan}</p>
            <div className="h-20" />
            <p className="font-bold text-slate-900 underline">{plan.kepalaSekolah}</p>
            <p className="font-mono text-xs text-slate-600 tabular-nums">
              NIP. {plan.nipKepalaSekolah}
            </p>
          </div>
          <div>
            <p className="text-slate-600">
              {plan.kota}, {plan.tanggalDokumen}
            </p>
            <p className="font-bold text-slate-900">
              Guru Mata Pelajaran {plan.mataPelajaran}
            </p>
            <div className="h-20" />
            <p className="font-bold text-slate-900 underline">{plan.guru}</p>
            <p className="font-mono text-xs text-slate-600 tabular-nums">NIP. {plan.nipGuru}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
