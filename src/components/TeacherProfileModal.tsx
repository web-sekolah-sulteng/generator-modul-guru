import React, { useState } from 'react';
import { TeacherProfile } from '../types/ppm';
import { 
  User, 
  UserCheck, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  School, 
  GraduationCap, 
  Search,
  CheckCircle2,
  FileCheck2,
  Layers,
  Sparkles,
  Info
} from 'lucide-react';
import { 
  getTeacherProfiles, 
  saveOrUpdateTeacherProfile, 
  deleteTeacherProfile, 
  setActiveTeacherId 
} from '../utils/teacherStorage';

interface TeacherProfileModalProps {
  currentTeacherName: string;
  currentTeacherNip: string;
  onApplyToCurrentDoc: (teacher: TeacherProfile) => void;
  onApplyToAllDocs: (teacher: TeacherProfile) => void;
  onClose: () => void;
}

export const TeacherProfileModal: React.FC<TeacherProfileModalProps> = ({
  currentTeacherName,
  currentTeacherNip,
  onApplyToCurrentDoc,
  onApplyToAllDocs,
  onClose
}) => {
  const [profiles, setProfiles] = useState<TeacherProfile[]>(() => getTeacherProfiles());
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isEditingForm, setIsEditingForm] = useState<boolean>(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Active or selected profile
  const [selectedProfileId, setSelectedProfileId] = useState<string>(() => {
    const match = profiles.find((p) => p.nama.trim().toLowerCase() === currentTeacherName.trim().toLowerCase());
    return match ? match.id : (profiles[0]?.id || '');
  });

  // Form states for creating / editing
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formNama, setFormNama] = useState<string>('');
  const [formNip, setFormNip] = useState<string>('');
  const [formMapel, setFormMapel] = useState<string>('');
  const [formSekolah, setFormSekolah] = useState<string>('SMA Negeri 1 Lampasio');
  const [formKepsek, setFormKepsek] = useState<string>('Amri, S.Pd, M.Pd');
  const [formNipKepsek, setFormNipKepsek] = useState<string>('197212222003121004');
  const [formKota, setFormKota] = useState<string>('Lampasio');

  const selectedProfile = profiles.find((p) => p.id === selectedProfileId) || profiles[0];

  const handleStartCreate = () => {
    setEditingId(null);
    setFormNama('');
    setFormNip('');
    setFormMapel('');
    setFormSekolah('SMA Negeri 1 Lampasio');
    setFormKepsek('Amri, S.Pd, M.Pd');
    setFormNipKepsek('197212222003121004');
    setFormKota('Lampasio');
    setIsEditingForm(true);
  };

  const handleStartEdit = (profile: TeacherProfile, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingId(profile.id);
    setFormNama(profile.nama);
    setFormNip(profile.nip);
    setFormMapel(profile.mataPelajaran || '');
    setFormSekolah(profile.satuanPendidikan || 'SMA Negeri 1 Lampasio');
    setFormKepsek(profile.kepalaSekolah || 'Amri, S.Pd, M.Pd');
    setFormNipKepsek(profile.nipKepalaSekolah || '197212222003121004');
    setFormKota(profile.kota || 'Lampasio');
    setIsEditingForm(true);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formNama.trim()) return;

    const newProfile: TeacherProfile = {
      id: editingId || `guru-${Date.now()}`,
      nama: formNama.trim(),
      nip: formNip.trim() || '-',
      mataPelajaran: formMapel.trim() || 'Semua Mata Pelajaran',
      satuanPendidikan: formSekolah.trim() || 'SMA Negeri 1 Lampasio',
      kepalaSekolah: formKepsek.trim() || 'Amri, S.Pd, M.Pd',
      nipKepalaSekolah: formNipKepsek.trim() || '197212222003121004',
      kota: formKota.trim() || 'Lampasio'
    };

    const updated = saveOrUpdateTeacherProfile(newProfile);
    setProfiles(updated);
    setSelectedProfileId(newProfile.id);
    setIsEditingForm(false);
    setSuccessMsg(`Profil guru "${newProfile.nama}" berhasil disimpan!`);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Apakah Anda yakin ingin menghapus profil guru ini dari daftar?')) {
      const updated = deleteTeacherProfile(id);
      setProfiles(updated);
      if (selectedProfileId === id) {
        setSelectedProfileId(updated[0]?.id || '');
      }
      setSuccessMsg('Profil guru berhasil dihapus.');
      setTimeout(() => setSuccessMsg(null), 2500);
    }
  };

  const handleSelectProfile = (id: string) => {
    setSelectedProfileId(id);
    setActiveTeacherId(id);
  };

  const handleApplyCurrent = () => {
    if (!selectedProfile) return;
    onApplyToCurrentDoc(selectedProfile);
    onClose();
  };

  const handleApplyAll = () => {
    if (!selectedProfile) return;
    if (confirm(`Terapkan data guru "${selectedProfile.nama}" ke SELURUH modul perencanaan pembelajaran (PPM) yang ada?`)) {
      onApplyToAllDocs(selectedProfile);
      onClose();
    }
  };

  // Filter profiles
  const filteredProfiles = profiles.filter((p) => 
    p.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.mataPelajaran && p.mataPelajaran.toLowerCase().includes(searchQuery.toLowerCase())) ||
    p.nip.includes(searchQuery)
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl overflow-hidden flex flex-col max-h-[92vh] animate-scale-in">
        
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 flex items-center justify-center text-white shadow-md">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <span>Pengaturan Data & Profil Guru Pengampu</span>
                <span className="hidden sm:inline-block text-[10px] bg-sky-500/30 text-sky-300 border border-sky-400/40 px-2 py-0.5 rounded-full font-semibold">
                  Otomatis & Tanpa Ketik Ulang
                </span>
              </h2>
              <p className="text-xs text-slate-300">
                Pilih atau simpan nama guru pengampu agar otomatis terisi di kover, identitas, dan lembar tanda tangan.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center text-sm font-bold transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Success Alert Banner */}
        {successMsg && (
          <div className="bg-emerald-50 border-b border-emerald-200 px-4 py-2.5 flex items-center gap-2 text-xs font-semibold text-emerald-800 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Modal Content */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* Form Create / Edit Section (Conditional) */}
          {isEditingForm ? (
            <div className="bg-sky-50/70 border border-sky-200 rounded-xl p-4 sm:p-5">
              <div className="flex items-center justify-between mb-4 border-b border-sky-200 pb-3">
                <div className="flex items-center gap-2 text-sky-900 font-bold text-sm">
                  <Edit3 className="w-4 h-4 text-sky-600" />
                  <span>{editingId ? 'Edit Profil Guru' : 'Tambah Profil Guru Baru'}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEditingForm(false)}
                  className="text-xs text-slate-500 hover:text-slate-800 font-semibold"
                >
                  Batal
                </button>
              </div>

              <form onSubmit={handleSaveForm} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Nama Lengkap & Gelar */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nama Lengkap & Gelar Guru <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formNama}
                      onChange={(e) => setFormNama(e.target.value)}
                      placeholder="Contoh: Nama Guru, S.Pd."
                      className="w-full text-xs sm:text-sm p-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 font-medium"
                    />
                    <p className="text-[11px] text-slate-500 mt-1">
                      Cantumkan nama lengkap dengan gelar akademis resmi.
                    </p>
                  </div>

                  {/* NIP Guru */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      NIP Guru (Nomor Induk Pegawai)
                    </label>
                    <input
                      type="text"
                      value={formNip}
                      onChange={(e) => setFormNip(e.target.value)}
                      placeholder="Masukkan 18 digit NIP (atau - jika Non-PNS)"
                      className="w-full text-xs sm:text-sm p-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 font-mono"
                    />
                    <p className="text-[11px] text-slate-500 mt-1">
                      Isi dengan 18 digit NIP atau tanda strip (-) jika P3K/Honorer.
                    </p>
                  </div>

                  {/* Mata Pelajaran Diampu */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Mata Pelajaran Utama Diampu
                    </label>
                    <input
                      type="text"
                      value={formMapel}
                      onChange={(e) => setFormMapel(e.target.value)}
                      placeholder="Contoh: Bahasa Inggris / Ekonomi / Matematika"
                      className="w-full text-xs sm:text-sm p-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  {/* Satuan Pendidikan */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Satuan Pendidikan (Sekolah)
                    </label>
                    <input
                      type="text"
                      value={formSekolah}
                      onChange={(e) => setFormSekolah(e.target.value)}
                      className="w-full text-xs sm:text-sm p-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  {/* Kepala Sekolah */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nama Kepala Sekolah
                    </label>
                    <input
                      type="text"
                      value={formKepsek}
                      onChange={(e) => setFormKepsek(e.target.value)}
                      className="w-full text-xs sm:text-sm p-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  {/* NIP Kepala Sekolah */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      NIP Kepala Sekolah
                    </label>
                    <input
                      type="text"
                      value={formNipKepsek}
                      onChange={(e) => setFormNipKepsek(e.target.value)}
                      className="w-full text-xs sm:text-sm p-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 font-mono"
                    />
                  </div>

                  {/* Kota */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Kota / Kecamatan Dokumen
                    </label>
                    <input
                      type="text"
                      value={formKota}
                      onChange={(e) => setFormKota(e.target.value)}
                      placeholder="Lampasio"
                      className="w-full text-xs sm:text-sm p-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-sky-200">
                  <button
                    type="button"
                    onClick={() => setIsEditingForm(false)}
                    className="px-4 py-2 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs hover:shadow transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4" />
                    <span>Simpan Profil Guru</span>
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Action Button to Open Create Form */
            <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-sky-50 to-indigo-50/50 p-3.5 rounded-xl border border-sky-100">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-sky-600 shrink-0" />
                <p className="text-xs text-slate-700">
                  Nama guru yang Anda pilih akan langsung terhubung ke seluruh lembar modul tanpa perlu mengetik berulang kali.
                </p>
              </div>
              <button
                type="button"
                onClick={handleStartCreate}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Guru Baru</span>
              </button>
            </div>
          )}

          {/* Quick Search & Teacher List Selection */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-sky-600" />
                <span>Pilih Guru Pengampu dari Daftar ({filteredProfiles.length})</span>
              </h3>

              {/* Search Bar */}
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nama guru / mapel..."
                  className="w-full text-xs pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-1 focus:ring-sky-500"
                />
              </div>
            </div>

            {/* Grid of Profiles or Empty State */}
            {profiles.length === 0 ? (
              <div className="text-center py-8 px-4 bg-slate-50 border border-dashed border-slate-300 rounded-xl space-y-2">
                <User className="w-9 h-9 text-slate-300 mx-auto" />
                <p className="text-sm font-bold text-slate-700">
                  Belum ada data guru tersimpan
                </p>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Klik tombol <strong>Tambah Guru Baru</strong> di atas untuk memasukkan nama dan NIP guru pengampu yang sebenarnya.
                </p>
              </div>
            ) : filteredProfiles.length === 0 ? (
              <div className="text-center py-6 px-4 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-500">
                Tidak ada profil guru yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1">
                {filteredProfiles.map((p) => {
                  const isSelected = p.id === selectedProfileId;
                  const isCurrentlyActiveInDoc = p.nama.trim().toLowerCase() === currentTeacherName.trim().toLowerCase();

                  return (
                    <div
                      key={p.id}
                      onClick={() => handleSelectProfile(p.id)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer relative group flex items-start justify-between gap-3 ${
                        isSelected
                          ? 'bg-sky-50/80 border-sky-500 ring-2 ring-sky-400/30 shadow-xs'
                          : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                          isSelected
                            ? 'bg-sky-600 text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {p.nama.charAt(0)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                              {p.nama}
                            </h4>
                            {isCurrentlyActiveInDoc && (
                              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded-full">
                                Sedang Aktif
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 font-mono">
                            NIP: {p.nip || '-'}
                          </p>
                          {p.mataPelajaran && (
                            <p className="text-[10px] text-sky-800 font-medium mt-0.5 inline-block bg-sky-100/70 px-1.5 py-0.2 rounded">
                              {p.mataPelajaran}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Actions: Edit, Delete */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => handleStartEdit(p, e)}
                          className="p-1.5 text-slate-400 hover:text-sky-700 hover:bg-sky-100 rounded-lg transition-colors cursor-pointer"
                          title="Edit data profil ini"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleDelete(p.id, e)}
                          className="p-1.5 text-slate-400 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          title="Hapus profil ini"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Live Preview Box of the Selected Profile in Document */}
          {selectedProfile && (
            <div className="bg-slate-50 border border-slate-300 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <FileCheck2 className="w-3.5 h-3.5 text-sky-600" />
                  Pratinjau Pengesahan di Dokumen PPM:
                </span>
                <span className="text-[11px] text-slate-500">
                  {selectedProfile.satuanPendidikan}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-3.5 rounded-lg border border-slate-200 text-xs">
                {/* Bagian Penyusun Kover */}
                <div className="border-b sm:border-b-0 sm:border-r border-slate-100 pb-3 sm:pb-0 sm:pr-3">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">
                    Pada Halaman Kover & Identitas:
                  </span>
                  <p className="text-slate-600">Disusun Oleh:</p>
                  <p className="font-bold text-slate-900 text-sm mt-0.5">{selectedProfile.nama}</p>
                  <p className="font-mono text-slate-600 text-[11px]">NIP. {selectedProfile.nip}</p>
                </div>

                {/* Bagian Tanda Tangan Dokumen */}
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">
                    Pada Lembar Pengesahan Resmi:
                  </span>
                  <p className="text-slate-600">{selectedProfile.kota || 'Lampasio'}, [Tanggal Dokumen]</p>
                  <p className="font-semibold text-slate-800">Guru Mata Pelajaran</p>
                  <p className="font-bold underline text-slate-900 mt-2">({selectedProfile.nama})</p>
                  <p className="font-mono text-slate-600 text-[11px]">NIP. {selectedProfile.nip}</p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer with Direct Application Buttons */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-600">
            Guru Terpilih: <strong className="text-slate-900">{selectedProfile ? selectedProfile.nama : '-'}</strong>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
            >
              Batal
            </button>

            {/* Apply to All Modules */}
            <button
              type="button"
              onClick={handleApplyAll}
              disabled={!selectedProfile}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold shadow-2xs hover:shadow transition-all cursor-pointer"
              title="Perbarui seluruh modul yang ada sekaligus dengan nama guru ini"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Terapkan ke Semua Modul</span>
            </button>

            {/* Apply to Current Module */}
            <button
              type="button"
              onClick={handleApplyCurrent}
              disabled={!selectedProfile}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold shadow-xs hover:shadow transition-all cursor-pointer"
              title="Gunakan nama guru ini untuk modul aktif saat ini"
            >
              <Check className="w-4 h-4" />
              <span>Terapkan ke Modul Ini</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
