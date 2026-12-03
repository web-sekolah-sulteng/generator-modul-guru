import React, { useState } from 'react';
import {
  PpmDocument,
  ProtaPromesPlan,
  ProtaUnitItem,
  SemesterType
} from '../types/ppm';
import { SchoolLogo } from './SchoolLogo';
import {
  computePromesStats,
  redistributeAllWeeksForSemester
} from '../utils/protaPromesUtils';
import {
  Calendar,
  CheckCircle2,
  ExternalLink,
  Info,
  Sparkles,
  Wand2
} from 'lucide-react';

interface PromesViewerProps {
  plan: ProtaPromesPlan;
  activeDoc: PpmDocument;
  allModules: PpmDocument[];
  selectedSemester: SemesterType;
  onChangeSemester: (semester: SemesterType) => void;
  onUpdatePlan: (updatedPlan: ProtaPromesPlan) => void;
  onOpenModule: (moduleId: string) => void;
  onCreateModuleFromUnit: (unit: ProtaUnitItem) => void;
  onGoToProta: () => void;
}

export const PromesViewer: React.FC<PromesViewerProps> = ({
  plan,
  activeDoc,
  allModules,
  selectedSemester,
  onChangeSemester,
  onUpdatePlan,
  onOpenModule,
  onCreateModuleFromUnit,
  onGoToProta
}) => {
  const [showCalendarDetails, setShowCalendarDetails] = useState(false);

  const calendar =
    selectedSemester === 'Ganjil' ? plan.promesGanjilCalendar : plan.promesGenapCalendar;
  const schedules = plan.promesSchedules.filter((s) => s.semester === selectedSemester);
  const stats = computePromesStats(
    calendar,
    plan.promesSchedules,
    selectedSemester,
    plan.jpPerMinggu
  );

  const handleToggleWeekCell = (unitId: string, slotKey: string, unitTargetJp: number) => {
    const nextSchedules = plan.promesSchedules.map((sched) => {
      if (sched.unitId !== unitId) return sched;
      const current = sched.weekAllocations[slotKey] || 0;
      const nextAlloc = { ...sched.weekAllocations };

      if (current > 0) {
        delete nextAlloc[slotKey];
      } else {
        const alreadyAssigned = Object.values(nextAlloc).reduce((a, b) => a + b, 0);
        const remaining = Math.max(1, unitTargetJp - alreadyAssigned);
        nextAlloc[slotKey] = Math.min(plan.jpPerMinggu, remaining);
      }

      return {
        ...sched,
        weekAllocations: nextAlloc
      };
    });

    onUpdatePlan({
      ...plan,
      promesSchedules: nextSchedules
    });
  };

  const handleAutoDistribute = () => {
    const updated = redistributeAllWeeksForSemester(plan, selectedSemester);
    onUpdatePlan(updated);
  };

  const ineffectiveSummary = calendar.flatMap((block) =>
    block.ineffectiveWeeks.map((iw) => ({
      monthLabel: block.monthLabel,
      week: iw.week,
      shortCode: iw.shortCode,
      reason: iw.reason
    }))
  );

  return (
    <div className="space-y-4">
      {/* Control Bar (No-print) */}
      <div className="no-print bg-white border border-slate-200 rounded-xl p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          {/* Semester Switcher */}
          <div className="inline-flex rounded-lg border border-slate-300 bg-slate-100 p-0.5">
            <button
              type="button"
              onClick={() => onChangeSemester('Ganjil')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                selectedSemester === 'Ganjil'
                  ? 'bg-white text-sky-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Semester Ganjil (Jul–Des)
            </button>
            <button
              type="button"
              onClick={() => onChangeSemester('Genap')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                selectedSemester === 'Genap'
                  ? 'bg-white text-sky-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Semester Genap (Jan–Jun)
            </button>
          </div>

          <div className="flex items-center gap-4 text-xs tabular-nums">
            <div>
              <span className="text-slate-500 block text-[11px]">Pekan Efektif</span>
              <strong className="text-slate-900 font-bold">
                {stats.effectiveWeeks} Pekan ({stats.effectiveHours} JP)
              </strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[11px]">Terjadwal / Target</span>
              <strong
                className={`font-bold ${
                  stats.mappedWeekJp === stats.plannedUnitJp ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {stats.mappedWeekJp} / {stats.plannedUnitJp} JP
              </strong>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowCalendarDetails(!showCalendarDetails)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <Info className="w-3.5 h-3.5 text-sky-600" />
            <span>{showCalendarDetails ? 'Tutup Rincian Pekan' : 'Rincian Pekan Efektif'}</span>
          </button>

          <button
            type="button"
            onClick={handleAutoDistribute}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
            title="Distribusikan ulang jam pelajaran ke pekan efektif secara otomatis"
          >
            <Wand2 className="w-3.5 h-3.5 text-amber-300" />
            <span>Distribusi Otomatis JP</span>
          </button>

          <button
            type="button"
            onClick={onGoToProta}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-slate-600" />
            <span>Edit Unit di Prota</span>
          </button>
        </div>
      </div>

      {/* Collapsible Pekan Efektif Detail */}
      {showCalendarDetails && (
        <div className="no-print bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
            Perhitungan Alokasi Pekan Efektif — Semester {selectedSemester}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-slate-300 text-xs tabular-nums">
              <thead>
                <tr className="bg-slate-100 text-slate-800 font-bold">
                  <th className="px-3 py-2 text-left border border-slate-300">Bulan</th>
                  <th className="px-3 py-2 text-center border border-slate-300">Jumlah Pekan</th>
                  <th className="px-3 py-2 text-center border border-slate-300">Tidak Efektif</th>
                  <th className="px-3 py-2 text-center border border-slate-300">Pekan Efektif</th>
                  <th className="px-3 py-2 text-left border border-slate-300">Keterangan Kegiatan Sekolah</th>
                </tr>
              </thead>
              <tbody>
                {calendar.map((block) => {
                  const eff = block.totalWeeks - block.ineffectiveWeeks.length;
                  return (
                    <tr key={block.monthKey} className="bg-white">
                      <td className="px-3 py-1.5 font-semibold border border-slate-300">
                        {block.monthLabel}
                      </td>
                      <td className="px-3 py-1.5 text-center border border-slate-300">
                        {block.totalWeeks}
                      </td>
                      <td className="px-3 py-1.5 text-center border border-slate-300 text-amber-800 font-semibold">
                        {block.ineffectiveWeeks.length}
                      </td>
                      <td className="px-3 py-1.5 text-center border border-slate-300 text-emerald-800 font-bold">
                        {eff}
                      </td>
                      <td className="px-3 py-1.5 border border-slate-300 text-slate-600">
                        {block.ineffectiveWeeks.length > 0
                          ? block.ineffectiveWeeks
                              .map((iw) => `Pekan ${iw.week}: ${iw.reason} (${iw.shortCode})`)
                              .join(' • ')
                          : 'Seluruh pekan efektif untuk KBM'}
                      </td>
                    </tr>
                  );
                })}
                <tr className="bg-slate-50 font-bold">
                  <td className="px-3 py-2 border border-slate-300">Total Semester {selectedSemester}</td>
                  <td className="px-3 py-2 text-center border border-slate-300">{stats.totalWeeks}</td>
                  <td className="px-3 py-2 text-center border border-slate-300 text-amber-800">
                    {stats.ineffectiveCount}
                  </td>
                  <td className="px-3 py-2 text-center border border-slate-300 text-emerald-800">
                    {stats.effectiveWeeks} Pekan ({stats.effectiveHours} JP)
                  </td>
                  <td className="px-3 py-2 border border-slate-300 text-slate-600">
                    @ {plan.jpPerMinggu} JP per minggu
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Printable Promes Matrix Sheet */}
      <div className="print-container bg-white max-w-6xl mx-auto shadow-md rounded-xl p-5 sm:p-8 border border-slate-200 text-slate-900 leading-relaxed">
        {/* Institutional Header */}
        <div className="flex items-center justify-between gap-4 border-b-4 border-double border-slate-800 pb-3.5 mb-5">
          <div className="shrink-0">
            <SchoolLogo size={68} />
          </div>
          <div className="text-center flex-1">
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
              Perangkat Pembelajaran Kurikulum Merdeka
            </p>
            <h2 className="text-base sm:text-xl font-extrabold uppercase tracking-wide text-slate-900 mt-0.5">
              PROGRAM SEMESTER (PROMES) &mdash; SEMESTER {selectedSemester.toUpperCase()}
            </h2>
            <p className="text-xs sm:text-sm font-bold text-sky-800 uppercase">
              {plan.satuanPendidikan} &bull; Tahun Pelajaran {plan.tahunPelajaran}
            </p>
          </div>
          <div className="w-[68px] hidden sm:block" />
        </div>

        {/* Compact Metadata Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs bg-slate-50 border border-slate-200 rounded-lg p-3 mb-4">
          <div>
            <span className="text-slate-500">Mata Pelajaran:</span>{' '}
            <strong className="text-slate-900">{plan.mataPelajaran}</strong>
          </div>
          <div>
            <span className="text-slate-500">Kelas / Fase:</span>{' '}
            <strong className="text-slate-900">
              {plan.kelas} / Fase {plan.fase}
            </strong>
          </div>
          <div>
            <span className="text-slate-500">Guru Pengampu:</span>{' '}
            <strong className="text-slate-900">{plan.guru}</strong>
          </div>
          <div className="tabular-nums">
            <span className="text-slate-500">Kapasitas Efektif:</span>{' '}
            <strong className="text-sky-800">
              {stats.effectiveWeeks} Pekan ({stats.effectiveHours} JP)
            </strong>
          </div>
        </div>

        <p className="no-print text-[11px] text-slate-500 mb-2">
          Tip: Klik sel pekan di bawah untuk menandai atau mengosongkan alokasi jam pelajaran (JP) per minggu. Sel berwarna kuning adalah pekan tidak efektif (MPLS, STS, SAS, P5, Libur).
        </p>

        {/* Weekly Matrix Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-slate-300 text-xs">
            <thead>
              <tr className="bg-slate-100 text-slate-900 font-bold">
                <th rowSpan={2} className="px-2 py-2 border border-slate-300 text-center w-8">
                  No
                </th>
                <th rowSpan={2} className="px-2 py-2 border border-slate-300 text-center w-14">
                  ATP
                </th>
                <th rowSpan={2} className="px-2.5 py-2 border border-slate-300 text-left min-w-[220px]">
                  Topik &amp; Tujuan Pembelajaran
                </th>
                <th rowSpan={2} className="px-2 py-2 border border-slate-300 text-center w-12">
                  JP
                </th>
                {calendar.map((block) => (
                  <th
                    key={block.monthKey}
                    colSpan={block.totalWeeks}
                    className="px-1 py-1.5 border border-slate-300 text-center bg-sky-50 text-sky-900 font-bold"
                  >
                    {block.monthLabel}
                  </th>
                ))}
                <th rowSpan={2} className="px-2 py-2 border border-slate-300 text-center w-28 no-print">
                  Modul PPM
                </th>
              </tr>
              <tr className="bg-slate-50 text-slate-700 font-semibold tabular-nums">
                {calendar.map((block) => {
                  const blockedMap = new Map(
                    block.ineffectiveWeeks.map((iw) => [iw.week, iw])
                  );
                  return Array.from({ length: block.totalWeeks }, (_, idx) => {
                    const weekNum = idx + 1;
                    const iw = blockedMap.get(weekNum);
                    return (
                      <th
                        key={`${block.monthKey}-h-${weekNum}`}
                        title={iw ? `${iw.shortCode}: ${iw.reason}` : `Pekan ${weekNum} Efektif`}
                        className={`w-7 py-1 text-center border border-slate-300 text-[11px] ${
                          iw ? 'bg-amber-100 text-amber-900 font-bold' : 'bg-slate-50'
                        }`}
                      >
                        {weekNum}
                      </th>
                    );
                  });
                })}
              </tr>
            </thead>
            <tbody>
              {schedules.length === 0 ? (
                <tr>
                  <td
                    colSpan={5 + stats.totalWeeks}
                    className="px-4 py-6 text-center text-xs text-slate-500 italic border border-slate-300"
                  >
                    Belum ada topik di Semester {selectedSemester}. Tambahkan unit melalui tab Program Tahunan (Prota).
                  </td>
                </tr>
              ) : (
                schedules.map((sched, idx) => {
                  const linkedMod = sched.linkedModuleId
                    ? allModules.find((m) => m.id === sched.linkedModuleId)
                    : undefined;
                  const isActiveModule = linkedMod?.id === activeDoc.id;
                  const unitObj = plan.protaUnits.find((u) => u.id === sched.unitId);
                  const rowSum = Object.values(sched.weekAllocations || {}).reduce(
                    (a, b) => a + b,
                    0
                  );

                  return (
                    <tr
                      key={sched.unitId}
                      className={isActiveModule ? 'bg-sky-50/30' : 'bg-white hover:bg-slate-50/50'}
                    >
                      <td className="px-2 py-2 text-center font-semibold border border-slate-300 tabular-nums align-top">
                        {idx + 1}
                      </td>
                      <td className="px-2 py-2 text-center font-mono font-bold text-sky-800 border border-slate-300 tabular-nums align-top">
                        {sched.kodeAtp}
                      </td>
                      <td className="px-2.5 py-2 border border-slate-300 align-top">
                        <div className="font-bold text-slate-900 leading-snug">{sched.topik}</div>
                        <div className="text-[11px] text-slate-600 mt-0.5 line-clamp-2">
                          {sched.tujuanPembelajaran}
                        </div>
                      </td>
                      <td className="px-1.5 py-2 text-center border border-slate-300 tabular-nums align-top">
                        <div className="font-bold text-slate-900">{sched.alokasiJp}</div>
                        <div
                          className={`text-[10px] ${
                            rowSum === sched.alokasiJp ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                          title="Total JP yang sudah dipetakan pada sel pekan"
                        >
                          ({rowSum})
                        </div>
                      </td>

                      {calendar.map((block) => {
                        const blockedMap = new Map(
                          block.ineffectiveWeeks.map((iw) => [iw.week, iw])
                        );
                        return Array.from({ length: block.totalWeeks }, (_, wIdx) => {
                          const weekNum = wIdx + 1;
                          const iw = blockedMap.get(weekNum);
                          const slotKey = `${block.monthKey}-P${weekNum}`;
                          const jpVal = sched.weekAllocations[slotKey] || 0;

                          if (iw) {
                            return (
                              <td
                                key={slotKey}
                                title={`${block.monthLabel} Pekan ${weekNum}: ${iw.reason}`}
                                className="border border-slate-300 bg-amber-50 text-amber-900 text-center text-[9px] font-bold select-none"
                              >
                                {iw.shortCode}
                              </td>
                            );
                          }

                          return (
                            <td
                              key={slotKey}
                              onClick={() =>
                                handleToggleWeekCell(sched.unitId, slotKey, sched.alokasiJp)
                              }
                              title={`Klik untuk atur JP di ${block.monthLabel} Pekan ${weekNum}`}
                              className={`border border-slate-300 text-center tabular-nums cursor-pointer select-none transition-colors ${
                                jpVal > 0
                                  ? 'bg-emerald-100 text-emerald-900 font-extrabold hover:bg-emerald-200'
                                  : 'bg-white text-slate-300 hover:bg-sky-50'
                              }`}
                            >
                              {jpVal > 0 ? jpVal : ''}
                            </td>
                          );
                        });
                      })}

                      <td className="px-2 py-2 text-center border border-slate-300 align-top no-print">
                        {linkedMod ? (
                          <button
                            type="button"
                            onClick={() => onOpenModule(linkedMod.id)}
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-semibold border whitespace-nowrap cursor-pointer ${
                              isActiveModule
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                                : 'bg-sky-50 border-sky-200 text-sky-800 hover:bg-sky-100'
                            }`}
                          >
                            {isActiveModule ? (
                              <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                            ) : (
                              <ExternalLink className="w-3 h-3 text-sky-600 shrink-0" />
                            )}
                            <span>{isActiveModule ? 'Aktif' : 'Buka'}</span>
                          </button>
                        ) : (
                          unitObj && (
                            <button
                              type="button"
                              onClick={() => onCreateModuleFromUnit(unitObj)}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-sky-50 whitespace-nowrap cursor-pointer"
                            >
                              <Sparkles className="w-3 h-3 text-amber-500 shrink-0" />
                              <span>Buat AI</span>
                            </button>
                          )
                        )}
                      </td>
                    </tr>
                  );
                })
              )}

              {/* Totals Footer Row */}
              <tr className="bg-slate-100 font-bold">
                <td colSpan={3} className="px-3 py-2 text-right border border-slate-300">
                  Total JP Materi Semester {selectedSemester}
                </td>
                <td className="px-2 py-2 text-center text-sky-900 border border-slate-300 tabular-nums">
                  {stats.plannedUnitJp}
                </td>
                <td
                  colSpan={stats.totalWeeks}
                  className="px-3 py-2 text-[11px] font-normal text-slate-700 border border-slate-300 tabular-nums"
                >
                  Terjadwal pada pekan efektif: <strong>{stats.mappedWeekJp} JP</strong> dari kapasitas{' '}
                  <strong>{stats.effectiveHours} JP</strong> ({stats.effectiveWeeks} pekan efektif)
                </td>
                <td className="border border-slate-300 no-print" />
              </tr>
            </tbody>
          </table>
        </div>

        {/* Legend for Ineffective Weeks */}
        {ineffectiveSummary.length > 0 && (
          <div className="mt-4 p-3 rounded-lg bg-amber-50/70 border border-amber-200 text-[11px] text-amber-950">
            <strong className="font-bold uppercase tracking-wider block mb-1">
              Keterangan Pekan Tidak Efektif ({selectedSemester}):
            </strong>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {ineffectiveSummary.map((item, i) => (
                <span key={i}>
                  <strong>{item.shortCode}</strong> ({item.monthLabel} P{item.week}): {item.reason}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Signature Block */}
        <div className="avoid-break grid grid-cols-2 gap-8 mt-8 pt-4 text-center text-xs sm:text-sm">
          <div>
            <p className="text-slate-600">Mengetahui,</p>
            <p className="font-bold text-slate-900">Kepala {plan.satuanPendidikan}</p>
            <div className="h-18" />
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
            <div className="h-18" />
            <p className="font-bold text-slate-900 underline">{plan.guru}</p>
            <p className="font-mono text-xs text-slate-600 tabular-nums">NIP. {plan.nipGuru}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
