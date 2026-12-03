import React, { useState, useMemo } from 'react';
import { PpmDocument } from '../types/ppm';
import { SMA_SUBJECTS } from '../data/subjectMetadata';
import { 
  Search, 
  BookOpen, 
  Check, 
  Sparkles, 
  Trash2, 
  FileText, 
  ChevronRight, 
  Tag,
  GraduationCap,
  Layers,
  Clock,
  Share2
} from 'lucide-react';

interface CategoryBrowserProps {
  currentModuleId: string;
  onSelectModule: (doc: PpmDocument) => void;
  onShareModule?: (doc: PpmDocument) => void;
  allModules: PpmDocument[];
  onDeleteModule?: (id: string) => void;
  onNewWithSubject: (subjectName: string) => void;
  onClose: () => void;
}

export const CategoryBrowser: React.FC<CategoryBrowserProps> = ({
  currentModuleId,
  onSelectModule,
  onShareModule,
  allModules,
  onDeleteModule,
  onNewWithSubject,
  onClose
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [selectedFase, setSelectedFase] = useState<string>('Semua');

  const categories = ['Semua', 'Bahasa', 'MIPA', 'IPS', 'Kejuruan/Umum', 'Kesenian & PJOK'];
  const fases = ['Semua', 'Fase E (Kelas X)', 'Fase F (Kelas XI)', 'Fase F (Kelas XII)'];

  // Filter modules
  const filteredModules = useMemo(() => {
    return allModules.filter((mod) => {
      const matchSearch =
        mod.metadata.mataPelajaran.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mod.desainPembelajaran.topikPembelajaran.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mod.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mod.desainPembelajaran.tujuanPembelajaran.toLowerCase().includes(searchQuery.toLowerCase());

      const matchCategory =
        selectedCategory === 'Semua' || mod.subjectCategory === selectedCategory;

      let matchFase = true;
      if (selectedFase === 'Fase E (Kelas X)') {
        matchFase = mod.metadata.fase === 'E' || mod.metadata.kelas === 'X';
      } else if (selectedFase === 'Fase F (Kelas XI)') {
        matchFase = mod.metadata.fase === 'F' && mod.metadata.kelas === 'XI';
      } else if (selectedFase === 'Fase F (Kelas XII)') {
        matchFase = mod.metadata.fase === 'F' && mod.metadata.kelas === 'XII';
      }

      return matchSearch && matchCategory && matchFase;
    });
  }, [allModules, searchQuery, selectedCategory, selectedFase]);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 bg-sky-100 text-sky-700 rounded-lg">
                <BookOpen className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  Katalog Perencanaan Pembelajaran Mendalam (PPM)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Standar Kurikulum SMA Negeri 1 Lampasio - Pendekatan Deep Learning & Taksonomi Bloom
                </p>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-2 rounded-lg hover:bg-slate-200 transition-colors text-xl font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Filters & Search Toolbar */}
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-white space-y-3">
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari berdasarkan mata pelajaran, topik (misal: pariwisata, koligatif, trigonometri)..."
              className="w-full pl-10 pr-4 py-2 text-sm border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-sky-500 focus:border-sky-500 bg-slate-50/50"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600"
              >
                Hapus
              </button>
            )}
          </div>

          {/* Category & Fase Badges */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            {/* Category Filter */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-slate-500 font-medium mr-1 flex items-center gap-1">
                <Tag className="w-3.5 h-3.5" /> Kategori:
              </span>
              {categories.map((cat) => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-sky-600 text-white font-semibold shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Fase Filter */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-slate-500 font-medium mr-1 flex items-center gap-1">
                <Layers className="w-3.5 h-3.5" /> Tingkat:
              </span>
              {fases.map((f) => (
                <button
                  type="button"
                  key={f}
                  onClick={() => setSelectedFase(f)}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    selectedFase === f
                      ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {filteredModules.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="font-semibold text-slate-700">Tidak ada modul yang cocok dengan pencarian.</p>
              <p className="text-xs mt-1">Coba sesuaikan kata kunci atau gunakan tombol "Generate AI Baru".</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredModules.map((mod) => {
                const isSelected = mod.id === currentModuleId;
                return (
                  <div
                    key={mod.id}
                    className={`relative rounded-xl p-4 border transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'border-sky-500 bg-sky-50/40 ring-2 ring-sky-400 shadow-md'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs'
                    }`}
                  >
                    <div>
                      {/* Top tags */}
                      <div className="flex flex-wrap items-center justify-between gap-1 mb-2">
                        <div className="flex items-center gap-1.5">
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-700 text-[11px] font-bold rounded">
                            {mod.metadata.mataPelajaran}
                          </span>
                          <span className="px-2 py-0.5 bg-sky-100 text-sky-800 text-[11px] font-semibold rounded">
                            Kelas {mod.metadata.kelas} ({mod.metadata.fase})
                          </span>
                          {mod.isAiGenerated && (
                            <span className="px-1.5 py-0.5 bg-purple-100 text-purple-700 text-[10px] font-semibold rounded flex items-center gap-1">
                              <Sparkles className="w-3 h-3" /> AI
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {mod.metadata.alokasiWaktu.split('(')[0].trim()}
                        </span>
                      </div>

                      {/* Topic Title */}
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug line-clamp-2 mb-1.5">
                        {mod.desainPembelajaran.topikPembelajaran}
                      </h3>

                      {/* Snippet Tujuan Pembelajaran */}
                      <p className="text-xs text-slate-600 line-clamp-2 mb-3">
                        {mod.desainPembelajaran.tujuanPembelajaran}
                      </p>

                      {/* Guru info */}
                      <div className="text-[11px] text-slate-500 mb-3">
                        Penyusun: <span className="font-medium text-slate-700">{mod.metadata.guru}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectModule(mod);
                          onClose();
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-sky-600 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-sky-600 hover:text-white'
                        }`}
                      >
                        {isSelected ? <Check className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                        <span>{isSelected ? 'Sedang Ditampilkan' : 'Buka Dokumen'}</span>
                      </button>

                      {onShareModule && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onShareModule(mod);
                          }}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:border-emerald-300 bg-white hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                          title="Bagikan Tautan Modul Ini ke Guru Lain"
                        >
                          <Share2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="hidden sm:inline">Bagikan</span>
                        </button>
                      )}

                      {onDeleteModule && mod.id.startsWith('user-') && (
                        <button
                          type="button"
                          onClick={() => onDeleteModule(mod.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 transition-colors"
                          title="Hapus Modul Tersimpan"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Quick subject picker for all subjects in SMA */}
          <div className="mt-8 pt-6 border-t border-slate-200">
            <h4 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-sky-600" />
              Mata Pelajaran SMA Lainnya (Siap Di-Generate Otomatis):
            </h4>
            <div className="flex flex-wrap gap-2">
              {SMA_SUBJECTS.map((subj) => (
                <button
                  type="button"
                  key={subj.name}
                  onClick={() => {
                    onNewWithSubject(subj.name);
                    onClose();
                  }}
                  className="px-2.5 py-1.5 bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-slate-700 hover:text-sky-800 text-xs rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 text-sky-500" />
                  <span>{subj.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-between items-center text-xs text-slate-500">
          <span>Menampilkan {filteredModules.length} modul PPM terstandarisasi</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-medium rounded-lg transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
};
