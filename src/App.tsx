import React, { useState, useEffect, useMemo } from 'react';
import {
  AppDocumentView,
  PpmDocument,
  ProtaPromesPlan,
  ProtaUnitItem,
  SemesterType,
  TeacherProfile
} from './types/ppm';
import { PRELOADED_MODULES } from './data/preloadedModules';
import {
  exportToWord,
  getSavedModules,
  saveModuleToStorage,
  deleteModuleFromStorage
} from './utils/exportDoc';
import { applyTeacherToDocument } from './utils/teacherStorage';
import {
  buildAlignedProtaPromes,
  clearProtaPromesPlan,
  loadProtaPromesPlan,
  normalizeSemester,
  resyncSchedulesAfterProtaEdit,
  saveProtaPromesPlan
} from './utils/protaPromesUtils';
import { exportPromesToWord, exportProtaToWord } from './utils/exportProtaPromes';

import { Navbar } from './components/Navbar';
import { PpmViewer } from './components/PpmViewer';
import { PpmEditor } from './components/PpmEditor';
import { PpmGeneratorModal } from './components/PpmGeneratorModal';
import { CategoryBrowser } from './components/CategoryBrowser';
import { TeacherProfileModal } from './components/TeacherProfileModal';
import { ShareModal } from './components/ShareModal';
import { ProtaViewer } from './components/ProtaViewer';
import { PromesViewer } from './components/PromesViewer';

import { CheckCircle } from 'lucide-react';

interface GeneratorPrefill {
  subject: string;
  grade?: string;
  fase?: string;
  topic?: string;
  tp?: string;
  semester?: string;
  duration?: string;
}

export default function App() {
  const [allModules, setAllModules] = useState<PpmDocument[]>(() => {
    const saved = getSavedModules();
    const combined = [...PRELOADED_MODULES];
    saved.forEach((s) => {
      if (!combined.some((m) => m.id === s.id)) {
        combined.unshift(s);
      }
    });
    return combined;
  });

  // Default active document is Bahasa Inggris XI Pariwisata
  const [activeDoc, setActiveDoc] = useState<PpmDocument>(PRELOADED_MODULES[0]);
  const [activeView, setActiveView] = useState<AppDocumentView>('ppm');
  const [promesSemester, setPromesSemester] = useState<SemesterType>(() =>
    normalizeSemester(PRELOADED_MODULES[0].metadata.semester)
  );
  const [isProtaEditing, setIsProtaEditing] = useState<boolean>(false);
  const [planRevision, setPlanRevision] = useState<number>(0);

  // UI states
  const [isGeneratorOpen, setIsGeneratorOpen] = useState<boolean>(false);
  const [isBrowserOpen, setIsBrowserOpen] = useState<boolean>(false);
  const [isEditorOpen, setIsEditorOpen] = useState<boolean>(false);
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState<boolean>(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false);
  const [generatorPrefill, setGeneratorPrefill] = useState<GeneratorPrefill>({
    subject: 'Bahasa Inggris'
  });
  const [copied, setCopied] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Derive & keep Prota + Promes aligned with activeDoc & allModules
  const protaPromesPlan: ProtaPromesPlan = useMemo(() => {
    const saved = loadProtaPromesPlan(
      activeDoc.metadata.mataPelajaran,
      activeDoc.metadata.kelas,
      activeDoc.metadata.tahunPelajaran
    );
    return buildAlignedProtaPromes(activeDoc, allModules, saved);
  }, [activeDoc, allModules, planRevision]);

  // Keep Promes semester aligned whenever user switches activeDoc
  useEffect(() => {
    setPromesSemester(normalizeSemester(activeDoc.metadata.semester));
  }, [activeDoc.id, activeDoc.metadata.semester]);

  // Otomatis deteksi tautan yang dibagikan guru lain melalui parameter URL (?modul=... atau ?mapel=...)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const params = new URLSearchParams(window.location.search);
      const modulParam = params.get('modul') || params.get('id');
      const mapelParam = params.get('mapel');
      const guruParam = params.get('guru');
      const nipParam = params.get('nip');
      const viewParam = params.get('view');

      if (viewParam === 'prota' || viewParam === 'promes' || viewParam === 'ppm') {
        setActiveView(viewParam);
      }

      if (modulParam || mapelParam) {
        let matched = allModules.find((m) => m.id === modulParam);
        if (!matched && mapelParam) {
          matched = allModules.find((m) =>
            m.metadata.mataPelajaran.toLowerCase().includes(mapelParam.toLowerCase())
          );
        }

        if (matched) {
          let finalDoc = matched;
          if (guruParam) {
            finalDoc = {
              ...matched,
              metadata: {
                ...matched.metadata,
                guru: guruParam,
                nipGuru: nipParam || matched.metadata.nipGuru
              }
            };
          }
          setActiveDoc(finalDoc);
          showToast(
            `Membuka modul dari tautan: ${finalDoc.metadata.mataPelajaran} (${finalDoc.desainPembelajaran.topikPembelajaran})`
          );
        }
      }
    } catch (e) {
      console.warn('Gagal membaca parameter tautan:', e);
    }
  }, []);

  const handleImportModule = (importedDoc: PpmDocument) => {
    saveModuleToStorage(importedDoc);
    setAllModules((prev) => [importedDoc, ...prev.filter((p) => p.id !== importedDoc.id)]);
    setActiveDoc(importedDoc);
    setIsEditorOpen(false);
    setActiveView('ppm');
    showToast(`Modul ${importedDoc.metadata.mataPelajaran} berhasil diimpor & disimpan!`);
  };

  const handleSelectModule = (doc: PpmDocument) => {
    setActiveDoc(doc);
    setIsEditorOpen(false);
    setActiveView('ppm');
    showToast(
      `Memuat modul: ${doc.metadata.mataPelajaran} - ${doc.desainPembelajaran.topikPembelajaran}`
    );
  };

  const handleOpenModuleById = (moduleId: string) => {
    const found = allModules.find((m) => m.id === moduleId);
    if (found) {
      handleSelectModule(found);
    }
  };

  const handleCreateModuleFromUnit = (unit: ProtaUnitItem) => {
    const totalMinutes = unit.alokasiJp * 45;
    setGeneratorPrefill({
      subject: protaPromesPlan.mataPelajaran,
      grade: protaPromesPlan.kelas,
      fase: protaPromesPlan.fase,
      topic: unit.topik,
      tp: unit.tujuanPembelajaran,
      semester: unit.semester,
      duration: `${unit.jumlahPertemuan} x Tatap Muka (${unit.alokasiJp} x 45 Menit = ${totalMinutes} Menit)`
    });
    setIsGeneratorOpen(true);
  };

  const handleGeneratedModule = (newDoc: PpmDocument) => {
    saveModuleToStorage(newDoc);
    setAllModules((prev) => [newDoc, ...prev.filter((p) => p.id !== newDoc.id)]);
    setActiveDoc(newDoc);
    setIsEditorOpen(false);
    setActiveView('ppm');
    showToast(
      `Modul ${newDoc.metadata.mataPelajaran} berhasil dibuat & disinkronkan ke Prota/Promes!`
    );
  };

  const handleSaveEditor = (updatedDoc: PpmDocument) => {
    saveModuleToStorage(updatedDoc);
    setAllModules((prev) => prev.map((m) => (m.id === updatedDoc.id ? updatedDoc : m)));
    setActiveDoc(updatedDoc);
    showToast('Perubahan modul berhasil disimpan & disinkronkan ke Prota/Promes!');
  };

  const handleUpdateProtaPromesPlan = (updatedPlan: ProtaPromesPlan) => {
    const synced = resyncSchedulesAfterProtaEdit(updatedPlan);
    saveProtaPromesPlan(synced);
    setPlanRevision((n) => n + 1);
  };

  const handleResetProtaSync = () => {
    clearProtaPromesPlan(protaPromesPlan.planKey);
    setPlanRevision((n) => n + 1);
    showToast('Program Tahunan & Program Semester disinkronkan ulang dari Modul PPM!');
  };

  const handleApplyTeacherToCurrentDoc = (teacher: TeacherProfile) => {
    const updated = applyTeacherToDocument(activeDoc, teacher);
    saveModuleToStorage(updated);
    setAllModules((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
    setActiveDoc(updated);
    showToast(`Data guru "${teacher.nama}" diterapkan ke Modul, Prota & Promes.`);
  };

  const handleApplyTeacherToAllDocs = (teacher: TeacherProfile) => {
    const updatedModules = allModules.map((m) => {
      const updated = applyTeacherToDocument(m, teacher);
      saveModuleToStorage(updated);
      return updated;
    });
    setAllModules(updatedModules);
    const updatedActive = applyTeacherToDocument(activeDoc, teacher);
    setActiveDoc(updatedActive);
    showToast(`Data guru "${teacher.nama}" diterapkan ke SELURUH ${updatedModules.length} modul & Prota/Promes!`);
  };

  const handleDeleteModule = (id: string) => {
    deleteModuleFromStorage(id);
    setAllModules((prev) => prev.filter((m) => m.id !== id));
    if (activeDoc.id === id) {
      setActiveDoc(PRELOADED_MODULES[0]);
    }
    showToast('Modul tersimpan berhasil dihapus.');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExportWord = () => {
    if (activeView === 'prota') {
      exportProtaToWord(protaPromesPlan);
      showToast(
        `Mengunduh Program Tahunan (.doc) untuk ${protaPromesPlan.mataPelajaran} Kelas ${protaPromesPlan.kelas}...`
      );
      return;
    }
    if (activeView === 'promes') {
      exportPromesToWord(protaPromesPlan, promesSemester);
      showToast(
        `Mengunduh Program Semester ${promesSemester} (.doc) untuk ${protaPromesPlan.mataPelajaran}...`
      );
      return;
    }
    exportToWord(activeDoc);
    showToast(`Mengunduh berkas Word (.doc) 1:1 untuk ${activeDoc.metadata.mataPelajaran}...`);
  };

  const handleCopyText = () => {
    let textToCopy = '';
    if (activeView === 'prota') {
      const lines = protaPromesPlan.protaUnits
        .map(
          (u, idx) =>
            `${idx + 1}. [${u.semester}] ${u.kodeAtp} - ${u.topik} (${u.alokasiJp} JP / ${u.jumlahPertemuan} TM)\n   TP: ${u.tujuanPembelajaran}`
        )
        .join('\n');
      textToCopy = `PROGRAM TAHUNAN (PROTA)\nSatuan Pendidikan: ${protaPromesPlan.satuanPendidikan}\nMata Pelajaran: ${protaPromesPlan.mataPelajaran} Kelas ${protaPromesPlan.kelas} (Fase ${protaPromesPlan.fase})\nTahun Pelajaran: ${protaPromesPlan.tahunPelajaran}\n\n${lines}\n\nGuru: ${protaPromesPlan.guru} (NIP. ${protaPromesPlan.nipGuru})\nKepala Sekolah: ${protaPromesPlan.kepalaSekolah} (NIP. ${protaPromesPlan.nipKepalaSekolah})`;
    } else if (activeView === 'promes') {
      const semSchedules = protaPromesPlan.promesSchedules.filter(
        (s) => s.semester === promesSemester
      );
      const lines = semSchedules
        .map((s, idx) => {
          const weeks = Object.entries(s.weekAllocations)
            .map(([k, v]) => `${k}:${v}JP`)
            .join(', ');
          return `${idx + 1}. ${s.kodeAtp} - ${s.topik} (${s.alokasiJp} JP)\n   Jadwal Pekan: ${weeks || '-'}`;
        })
        .join('\n');
      textToCopy = `PROGRAM SEMESTER (PROMES) ${promesSemester.toUpperCase()}\nSatuan Pendidikan: ${protaPromesPlan.satuanPendidikan}\nMata Pelajaran: ${protaPromesPlan.mataPelajaran} Kelas ${protaPromesPlan.kelas} (Fase ${protaPromesPlan.fase})\nTahun Pelajaran: ${protaPromesPlan.tahunPelajaran}\n\n${lines}`;
    } else {
      textToCopy = `PERENCANAAN PEMBELAJARAN MENDALAM (PPM)
Satuan Pendidikan: ${activeDoc.metadata.satuanPendidikan}
Mata Pelajaran: ${activeDoc.metadata.mataPelajaran}
Kelas/Fase: ${activeDoc.metadata.kelas} / ${activeDoc.metadata.fase}
Topik: ${activeDoc.desainPembelajaran.topikPembelajaran}
Alokasi Waktu: ${activeDoc.metadata.alokasiWaktu}

A. CAPAIAN & TUJUAN PEMBELAJARAN
CP: ${activeDoc.desainPembelajaran.capaianPembelajaran}
TP: ${activeDoc.desainPembelajaran.tujuanPembelajaran}

B. PRAKTIK PEDAGOGIS & DEEP LEARNING
Metode: ${activeDoc.desainPembelajaran.praktikPedagogis.metode}
Mindfulness: ${activeDoc.desainPembelajaran.praktikPedagogis.berkesadaran}
Meaningful: ${activeDoc.desainPembelajaran.praktikPedagogis.bermakna}
Joyful: ${activeDoc.desainPembelajaran.praktikPedagogis.menggembirakan}

Disusun Oleh: ${activeDoc.metadata.guru} (NIP. ${activeDoc.metadata.nipGuru})
Kepala Sekolah: ${activeDoc.metadata.kepalaSekolah} (NIP. ${activeDoc.metadata.nipKepalaSekolah})
`;
    }

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    showToast('Ringkasan dokumen berhasil disalin ke clipboard!');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleToggleEditor = () => {
    if (activeView === 'prota') {
      setIsProtaEditing((prev) => !prev);
      return;
    }
    setIsEditorOpen((prev) => !prev);
  };

  const currentEditingState =
    activeView === 'prota' ? isProtaEditing : activeView === 'ppm' ? isEditorOpen : false;

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 flex flex-col font-sans">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-xl border border-slate-700 flex items-center gap-2 animate-fade-in no-print">
          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header & Structured Actions Bar */}
      <Navbar
        doc={activeDoc}
        activeView={activeView}
        onChangeView={(view) => {
          setActiveView(view);
          if (view !== 'ppm') setIsEditorOpen(false);
          if (view !== 'prota') setIsProtaEditing(false);
        }}
        onOpenGenerator={() => {
          setGeneratorPrefill({ subject: activeDoc.metadata.mataPelajaran });
          setIsGeneratorOpen(true);
        }}
        onOpenBrowser={() => setIsBrowserOpen(true)}
        onOpenEditor={handleToggleEditor}
        onOpenTeacherModal={() => setIsTeacherModalOpen(true)}
        onOpenShareModal={() => setIsShareModalOpen(true)}
        isEditing={currentEditingState}
        onPrint={handlePrint}
        onExportWord={handleExportWord}
        onCopyText={handleCopyText}
        copied={copied}
        savedCount={allModules.length}
      />

      {/* Main Centered Document View */}
      <main
        className={`flex-1 w-full mx-auto px-3 sm:px-6 py-6 sm:py-8 ${
          activeView === 'promes' ? 'max-w-7xl' : 'max-w-5xl'
        }`}
      >
        {activeView === 'ppm' &&
          (isEditorOpen ? (
            <PpmEditor
              document={activeDoc}
              onSave={handleSaveEditor}
              onCancel={() => setIsEditorOpen(false)}
            />
          ) : (
            <PpmViewer
              doc={activeDoc}
              onOpenTeacherModal={() => setIsTeacherModalOpen(true)}
              onOpenShareModal={() => setIsShareModalOpen(true)}
            />
          ))}

        {activeView === 'prota' && (
          <ProtaViewer
            plan={protaPromesPlan}
            activeDoc={activeDoc}
            allModules={allModules}
            isEditMode={isProtaEditing}
            onToggleEditMode={() => setIsProtaEditing((prev) => !prev)}
            onUpdatePlan={handleUpdateProtaPromesPlan}
            onResetSync={handleResetProtaSync}
            onOpenModule={handleOpenModuleById}
            onCreateModuleFromUnit={handleCreateModuleFromUnit}
            onGoToPromes={(semester) => {
              setPromesSemester(semester);
              setActiveView('promes');
            }}
          />
        )}

        {activeView === 'promes' && (
          <PromesViewer
            plan={protaPromesPlan}
            activeDoc={activeDoc}
            allModules={allModules}
            selectedSemester={promesSemester}
            onChangeSemester={setPromesSemester}
            onUpdatePlan={handleUpdateProtaPromesPlan}
            onOpenModule={handleOpenModuleById}
            onCreateModuleFromUnit={handleCreateModuleFromUnit}
            onGoToProta={() => setActiveView('prota')}
          />
        )}
      </main>

      {/* Modals */}
      {isShareModalOpen && (
        <ShareModal
          doc={activeDoc}
          activeView={activeView}
          onClose={() => setIsShareModalOpen(false)}
          onImportModule={handleImportModule}
        />
      )}
      {isTeacherModalOpen && (
        <TeacherProfileModal
          currentTeacherName={activeDoc.metadata.guru}
          currentTeacherNip={activeDoc.metadata.nipGuru}
          onApplyToCurrentDoc={handleApplyTeacherToCurrentDoc}
          onApplyToAllDocs={handleApplyTeacherToAllDocs}
          onClose={() => setIsTeacherModalOpen(false)}
        />
      )}
      {isGeneratorOpen && (
        <PpmGeneratorModal
          initialSubject={generatorPrefill.subject}
          initialGrade={generatorPrefill.grade}
          initialFase={generatorPrefill.fase}
          initialTopic={generatorPrefill.topic}
          initialTp={generatorPrefill.tp}
          initialSemester={generatorPrefill.semester}
          initialDuration={generatorPrefill.duration}
          onGenerated={handleGeneratedModule}
          onClose={() => setIsGeneratorOpen(false)}
        />
      )}

      {isBrowserOpen && (
        <CategoryBrowser
          currentModuleId={activeDoc.id}
          onSelectModule={handleSelectModule}
          onShareModule={(mod) => {
            setActiveDoc(mod);
            setIsShareModalOpen(true);
          }}
          allModules={allModules}
          onDeleteModule={handleDeleteModule}
          onNewWithSubject={(subj) => {
            setGeneratorPrefill({ subject: subj });
            setIsGeneratorOpen(true);
          }}
          onClose={() => setIsBrowserOpen(false)}
        />
      )}

      {/* Clean Footer (No-print) */}
      <footer className="bg-white border-t border-slate-200 py-6 px-4 text-center text-xs text-slate-500 no-print mt-12">
        <div className="max-w-4xl mx-auto space-y-1">
          <p className="font-semibold text-slate-700">
            Aplikasi Perencanaan Pembelajaran Mendalam (PPM), Prota &amp; Promes
          </p>
          <p>SMA Negeri 1 Lampasio — Kabupaten Tolitoli, Provinsi Sulawesi Tengah</p>
          <p className="text-[11px] text-slate-400">
            Disesuaikan dengan Standar Kurikulum Merdeka Kemdikbudristek RI
          </p>
          <p className="text-[11px] text-slate-500 font-mono pt-1 font-semibold">
            @copyright 2026 by hamdani
          </p>
        </div>
      </footer>
    </div>
  );
}
