import React, { useState } from 'react';
import { PpmDocument, TeacherProfile } from './types/ppm';
import { PRELOADED_MODULES } from './data/preloadedModules';
import { 
  exportToWord, 
  getSavedModules, 
  saveModuleToStorage, 
  deleteModuleFromStorage 
} from './utils/exportDoc';
import { applyTeacherToDocument } from './utils/teacherStorage';

import { Navbar } from './components/Navbar';
import { PpmViewer } from './components/PpmViewer';
import { PpmEditor } from './components/PpmEditor';
import { PpmGeneratorModal } from './components/PpmGeneratorModal';
import { CategoryBrowser } from './components/CategoryBrowser';
import { TeacherProfileModal } from './components/TeacherProfileModal';

import { 
  CheckCircle
} from 'lucide-react';

export default function App() {
  const [allModules, setAllModules] = useState<PpmDocument[]>(() => {
    const saved = getSavedModules();
    // Combine preloaded and saved
    const combined = [...PRELOADED_MODULES];
    saved.forEach((s) => {
      if (!combined.some((m) => m.id === s.id)) {
        combined.unshift(s);
      }
    });
    return combined;
  });

  // Default active document is the specific one requested: Bahasa Inggris XI Pariwisata
  const [activeDoc, setActiveDoc] = useState<PpmDocument>(PRELOADED_MODULES[0]);
  
  // UI states
  const [isGeneratorOpen, setIsGeneratorOpen] = useState<boolean>(false);
  const [isBrowserOpen, setIsBrowserOpen] = useState<boolean>(false);
  const [isEditorOpen, setIsEditorOpen] = useState<boolean>(false);
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState<boolean>(false);
  const [generatorPreselectSubject, setGeneratorPreselectSubject] = useState<string>('Bahasa Inggris');
  const [copied, setCopied] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSelectModule = (doc: PpmDocument) => {
    setActiveDoc(doc);
    setIsEditorOpen(false);
    showToast(`Memuat modul: ${doc.metadata.mataPelajaran} - ${doc.desainPembelajaran.topikPembelajaran}`);
  };

  const handleGeneratedModule = (newDoc: PpmDocument) => {
    saveModuleToStorage(newDoc);
    setAllModules((prev) => [newDoc, ...prev.filter((p) => p.id !== newDoc.id)]);
    setActiveDoc(newDoc);
    setIsEditorOpen(false);
    showToast(`Modul ${newDoc.metadata.mataPelajaran} berhasil dibuat & disimpan secara lokal!`);
  };

  const handleSaveEditor = (updatedDoc: PpmDocument) => {
    saveModuleToStorage(updatedDoc);
    setAllModules((prev) => prev.map((m) => (m.id === updatedDoc.id ? updatedDoc : m)));
    setActiveDoc(updatedDoc);
    showToast('Perubahan modul berhasil disimpan!');
  };

  const handleApplyTeacherToCurrentDoc = (teacher: TeacherProfile) => {
    const updated = applyTeacherToDocument(activeDoc, teacher);
    saveModuleToStorage(updated);
    setAllModules((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
    setActiveDoc(updated);
    showToast(`Data guru "${teacher.nama}" diterapkan ke modul ini.`);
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
    showToast(`Data guru "${teacher.nama}" diterapkan ke SELURUH ${updatedModules.length} modul!`);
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
    exportToWord(activeDoc);
    showToast(`Mengunduh berkas Word (.doc) 1:1 untuk ${activeDoc.metadata.mataPelajaran}...`);
  };

  const handleCopyText = () => {
    const textToCopy = `PERENCANAAN PEMBELAJARAN MENDALAM (PPM)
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
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    showToast('Ringkasan dokumen berhasil disalin ke clipboard!');
    setTimeout(() => setCopied(false), 2500);
  };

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
        onOpenGenerator={() => {
          setGeneratorPreselectSubject(activeDoc.metadata.mataPelajaran);
          setIsGeneratorOpen(true);
        }}
        onOpenBrowser={() => setIsBrowserOpen(true)}
        onOpenEditor={() => setIsEditorOpen(!isEditorOpen)}
        onOpenTeacherModal={() => setIsTeacherModalOpen(true)}
        isEditing={isEditorOpen}
        onPrint={handlePrint}
        onExportWord={handleExportWord}
        onCopyText={handleCopyText}
        copied={copied}
        savedCount={allModules.length}
      />

      {/* Main Centered Document View */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-3 sm:px-6 py-6 sm:py-8">
        {isEditorOpen ? (
          <PpmEditor
            document={activeDoc}
            onSave={handleSaveEditor}
            onCancel={() => setIsEditorOpen(false)}
          />
        ) : (
          <PpmViewer 
            doc={activeDoc} 
            onOpenTeacherModal={() => setIsTeacherModalOpen(true)}
          />
        )}
      </main>

      {/* Modals */}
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
          initialSubject={generatorPreselectSubject}
          onGenerated={handleGeneratedModule}
          onClose={() => setIsGeneratorOpen(false)}
        />
      )}

      {isBrowserOpen && (
        <CategoryBrowser
          currentModuleId={activeDoc.id}
          onSelectModule={handleSelectModule}
          allModules={allModules}
          onDeleteModule={handleDeleteModule}
          onNewWithSubject={(subj) => {
            setGeneratorPreselectSubject(subj);
            setIsGeneratorOpen(true);
          }}
          onClose={() => setIsBrowserOpen(false)}
        />
      )}

      {/* Clean Footer (No-print) */}
      <footer className="bg-white border-t border-slate-200 py-6 px-4 text-center text-xs text-slate-500 no-print mt-12">
        <div className="max-w-4xl mx-auto space-y-1">
          <p className="font-semibold text-slate-700">
            Aplikasi Perencanaan Pembelajaran Mendalam (PPM) & Taksonomi Bloom
          </p>
          <p>
            SMA Negeri 1 Lampasio — Kabupaten Tolitoli, Provinsi Sulawesi Tengah
          </p>
          <p className="text-[11px] text-slate-400">
            Disesuaikan dengan Standar Kurikulum Merdeka Kemdikbudristek RI
          </p>
        </div>
      </footer>

    </div>
  );
}
