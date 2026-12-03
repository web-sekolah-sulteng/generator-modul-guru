import React, { useState, useEffect } from 'react';
import { AppDocumentView, PpmDocument } from '../types/ppm';
import { 
  getShareableLink, 
  getWhatsAppShareText, 
  getWhatsAppAppShareText, 
  generateQrCodeDataUrl,
  exportModuleAsJson,
  importModuleFromJson,
  getSavedPublicAppUrl,
  savePublicAppUrl,
  getHostEnvironmentInfo
} from '../utils/shareUtils';
import { 
  Share2, 
  Copy, 
  Check, 
  QrCode, 
  Download, 
  Upload, 
  ExternalLink, 
  MessageSquare, 
  BookOpen, 
  Sparkles, 
  FileText, 
  CheckCircle2, 
  HelpCircle,
  AlertTriangle,
  Globe,
  X
} from 'lucide-react';

interface ShareModalProps {
  doc: PpmDocument;
  activeView?: AppDocumentView;
  onClose: () => void;
  onImportModule?: (importedDoc: PpmDocument) => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  doc,
  activeView = 'ppm',
  onClose,
  onImportModule
}) => {
  const [activeTab, setActiveTab] = useState<'module' | 'app' | 'file'>('module');
  const [includeTeacher, setIncludeTeacher] = useState<boolean>(true);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [copiedText, setCopiedText] = useState<boolean>(false);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');
  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccess, setImportSuccess] = useState<string | null>(null);

  const [savedPublicUrl, setSavedPublicUrl] = useState<string>(() => getSavedPublicAppUrl());
  const [publicUrlInput, setPublicUrlInput] = useState<string>(() => getSavedPublicAppUrl());
  const [urlSavedNotice, setUrlSavedNotice] = useState<boolean>(false);

  const hostInfo = getHostEnvironmentInfo();
  const isUsingAiStudioOrLocal =
    !savedPublicUrl &&
    (hostInfo.isPrivateDevPreview || hostInfo.isAiStudioSharedPreview || hostInfo.isLocalhost);

  // Link modul aktif
  const moduleShareUrl = getShareableLink(doc, {
    includeTeacher,
    customBaseUrl: savedPublicUrl,
    view: activeView
  });
  // Link aplikasi utama
  const appShareUrl = getShareableLink(null, {
    customBaseUrl: savedPublicUrl
  });

  // Current share URL based on active tab
  const currentUrl = activeTab === 'module' ? moduleShareUrl : appShareUrl;

  const handleSavePublicUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = savePublicAppUrl(publicUrlInput);
    setSavedPublicUrl(cleaned);
    setPublicUrlInput(cleaned);
    setUrlSavedNotice(true);
    setTimeout(() => setUrlSavedNotice(false), 2500);
  };

  const handleResetPublicUrl = () => {
    savePublicAppUrl('');
    setSavedPublicUrl('');
    setPublicUrlInput('');
  };

  // Generate QR Code dynamically when URL changes
  useEffect(() => {
    let isMounted = true;
    generateQrCodeDataUrl(currentUrl).then((url) => {
      if (isMounted) setQrCodeDataUrl(url);
    });
    return () => {
      isMounted = false;
    };
  }, [currentUrl]);

  // Handle Copy Link
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = currentUrl;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  // Handle Copy Formatted WhatsApp Text
  const handleCopyFormattedText = async () => {
    const text = activeTab === 'module'
      ? getWhatsAppShareText(doc, moduleShareUrl, includeTeacher)
      : getWhatsAppAppShareText(appShareUrl);

    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2500);
    } catch {
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2500);
    }
  };

  // Handle Direct WhatsApp Share
  const handleShareWhatsApp = () => {
    const text = activeTab === 'module'
      ? getWhatsAppShareText(doc, moduleShareUrl, includeTeacher)
      : getWhatsAppAppShareText(appShareUrl);

    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  // Handle File Upload Import
  const handleFileInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImportError(null);
    setImportSuccess(null);

    try {
      const imported = await importModuleFromJson(file);
      if (onImportModule) {
        onImportModule(imported);
        setImportSuccess(`Berhasil memuat modul: ${imported.metadata.mataPelajaran} - ${imported.desainPembelajaran.topikPembelajaran}`);
      }
    } catch (err: any) {
      setImportError(err.message || 'Gagal memproses berkas modul.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 no-print">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full flex flex-col overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header Modal */}
        <div className="p-4 sm:p-6 border-b border-slate-200 bg-gradient-to-r from-emerald-600 to-teal-700 text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/10 rounded-xl backdrop-blur-xs border border-white/20">
              <Share2 className="w-6 h-6 text-emerald-200" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                Bagikan Modul & Aplikasi ke Guru Lain
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100">
                SMA Negeri 1 Lampasio &bull; Bagikan via Link, WhatsApp, atau Barcode QR
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-white/80 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            title="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigasi */}
        <div className="flex border-b border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab('module')}
            className={`flex-1 py-3 px-3 text-center border-b-2 transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'module'
                ? 'border-emerald-600 text-emerald-700 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Bagikan Modul Ini</span>
            <span className="hidden sm:inline-block px-1.5 py-0.2 bg-emerald-100 text-emerald-800 text-[10px] rounded font-bold">
              {doc.metadata.mataPelajaran}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('app')}
            className={`flex-1 py-3 px-3 text-center border-b-2 transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'app'
                ? 'border-emerald-600 text-emerald-700 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Bagikan Aplikasi Utama</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('file')}
            className={`flex-1 py-3 px-3 text-center border-b-2 transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'file'
                ? 'border-emerald-600 text-emerald-700 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
            }`}
          >
            <Download className="w-4 h-4" />
            <span>Ekspor / Impor File</span>
          </button>
        </div>

        {/* Isi Modal */}
        <div className="p-4 sm:p-6 space-y-5 max-h-[75vh] overflow-y-auto">

          {/* Peringatan & Pengaturan Alamat Web Publik agar tidak 404 saat dibuka guru lain */}
          {activeTab !== 'file' && (
            <div
              className={`rounded-xl border p-3.5 space-y-2.5 text-xs ${
                isUsingAiStudioOrLocal
                  ? 'bg-amber-50 border-amber-300 text-amber-950'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              <div className="flex items-start gap-2">
                {isUsingAiStudioOrLocal ? (
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                ) : (
                  <Globe className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1 flex-1">
                  {isUsingAiStudioOrLocal ? (
                    <>
                      <p className="font-bold text-amber-900">
                        Penting agar Tautan Tidak Error 404 saat Dibuka Guru Lain:
                      </p>
                      <p className="leading-relaxed text-amber-900/90">
                        Link pratinjau Google AI Studio (<code className="font-mono bg-amber-100 px-1 rounded">ais-dev-...</code>) bersifat privat sehingga otomatis dialihkan ke <code className="font-mono bg-amber-100 px-1 rounded">aistudio.google.com/404</code> jika dibuka akun Google lain. Sistem sudah mengubahnya ke alamat berbagi (<code className="font-mono bg-amber-100 px-1 rounded">ais-pre-...</code>), namun pastikan Anda juga mengaktifkan tombol <strong>Share App</strong> di pojok kanan atas AI Studio, <strong>atau tempelkan URL Vercel / GitHub Pages Anda di bawah ini</strong>:
                      </p>
                    </>
                  ) : (
                    <p className="font-semibold text-slate-800">
                      Alamat Web Publik Aktif: <span className="font-mono text-emerald-700">{savedPublicUrl || hostInfo.currentBaseUrl}</span>
                    </p>
                  )}
                </div>
              </div>

              <form onSubmit={handleSavePublicUrl} className="flex flex-wrap items-center gap-2">
                <input
                  type="url"
                  value={publicUrlInput}
                  onChange={(e) => setPublicUrlInput(e.target.value)}
                  placeholder="Contoh: https://modul-ppm.vercel.app atau https://user.github.io/repo"
                  className="flex-1 min-w-[200px] bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs text-slate-900 font-mono focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold whitespace-nowrap cursor-pointer"
                >
                  Simpan URL Publik
                </button>
                {savedPublicUrl && (
                  <button
                    type="button"
                    onClick={handleResetPublicUrl}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold whitespace-nowrap cursor-pointer"
                  >
                    Reset
                  </button>
                )}
                {urlSavedNotice && (
                  <span className="text-emerald-700 font-semibold flex items-center gap-1 text-[11px]">
                    <Check className="w-3.5 h-3.5" />
                    Tersimpan!
                  </span>
                )}
              </form>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 1: BAGIKAN MODUL SPESIFIK INI                             */}
          {/* ============================================================== */}
          {activeTab === 'module' && (
            <div className="space-y-4">
              
              {/* Ringkasan Modul yang Dibagikan */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 sm:p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-sky-100 text-sky-800">
                      {doc.metadata.mataPelajaran}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      Kelas {doc.metadata.kelas} ({doc.metadata.fase})
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                    {doc.desainPembelajaran.topikPembelajaran}
                  </h3>
                  <p className="text-xs text-slate-600">
                    Penyusun: <strong className="text-slate-800">{doc.metadata.guru}</strong> (NIP. {doc.metadata.nipGuru || '-'})
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-2 self-stretch sm:self-auto justify-end">
                  <label className="flex items-center gap-2 text-xs text-slate-600 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={includeTeacher}
                      onChange={(e) => setIncludeTeacher(e.target.checked)}
                      className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                    />
                    <span>Sertakan nama saya</span>
                  </label>
                </div>
              </div>

              {/* Input Link & Tombol Salin */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
                  <span>Tautan Langsung Modul (Bisa dibuka di HP & Laptop):</span>
                  {copiedLink && (
                    <span className="text-emerald-600 font-semibold flex items-center gap-1 text-[11px] animate-fade-in">
                      <Check className="w-3.5 h-3.5" />
                      Tautan berhasil disalin!
                    </span>
                  )}
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      readOnly
                      value={moduleShareUrl}
                      onClick={(e) => (e.target as HTMLInputElement).select()}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-700 font-mono truncate focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-xs transition-all cursor-pointer shrink-0 ${
                      copiedLink
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedLink ? 'Tersalin' : 'Salin Link'}</span>
                  </button>
                </div>
              </div>

              {/* Tombol Aksi Utama: WhatsApp & Bagikan Cepat */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                
                {/* Tombol Kirim WhatsApp */}
                <button
                  type="button"
                  onClick={handleShareWhatsApp}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm hover:shadow transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Kirim ke WhatsApp Guru</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </button>

                {/* Tombol Salin Format Pesan Rapi */}
                <button
                  type="button"
                  onClick={handleCopyFormattedText}
                  className="w-full py-3 px-4 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-2xs transition-all cursor-pointer"
                >
                  {copiedText ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span className="text-emerald-700 font-bold">Pesan Teks Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-slate-500" />
                      <span>Salin Draf Pesan WA Lengkap</span>
                    </>
                  )}
                </button>

              </div>

              {/* Bagian Kode QR (Barcode) untuk Scan Kamera HP */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4">
                <div className="bg-white p-2 rounded-xl border border-slate-200 shadow-xs shrink-0 flex flex-col items-center">
                  {qrCodeDataUrl ? (
                    <img 
                      src={qrCodeDataUrl} 
                      alt="QR Code Tautan Modul" 
                      className="w-28 h-28 object-contain"
                    />
                  ) : (
                    <div className="w-28 h-28 flex items-center justify-center bg-slate-100 text-slate-400">
                      <QrCode className="w-8 h-8 animate-pulse" />
                    </div>
                  )}
                </div>
                <div className="flex-1 space-y-1.5 text-center sm:text-left">
                  <h4 className="text-sm font-bold text-slate-900 flex items-center justify-center sm:justify-start gap-1.5">
                    <QrCode className="w-4 h-4 text-emerald-600" />
                    <span>Pindai QR Code dengan Kamera Ponsel</span>
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Rekan guru dapat langsung mengarahkan kamera HP ke barcode ini untuk membuka modul secara instan tanpa perlu mengetik link. Cocok ditampilkan di proyektor saat rapat dewan guru atau MGMP.
                  </p>
                  {qrCodeDataUrl && (
                    <div className="pt-1">
                      <a
                        href={qrCodeDataUrl}
                        download={`QR_PPM_${doc.metadata.mataPelajaran}_Kelas_${doc.metadata.kelas}.png`}
                        className="inline-flex items-center gap-1.5 text-xs text-emerald-700 hover:text-emerald-800 font-semibold underline"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Unduh Gambar Barcode QR (.png)</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>

            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 2: BAGIKAN APLIKASI UTAMA (KATALOG SEMUA MAPEL)           */}
          {/* ============================================================== */}
          {activeTab === 'app' && (
            <div className="space-y-4">
              
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>Bagikan Seluruh Aplikasi & Katalog 13 Mapel</span>
                </div>
                <p className="text-xs text-emerald-900/80 leading-relaxed">
                  Tautan ini akan mengarahkan rekan guru ke beranda aplikasi utama, di mana mereka dapat memilih dari 13 mata pelajaran SMA (Bahasa Inggris, Ekonomi, Matematika, Biologi, dll.), mengatur nama mereka sendiri, serta menggunakan Generator AI.
                </p>
              </div>

              {/* Input Link Aplikasi */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
                  <span>Tautan Aplikasi Utama:</span>
                  {copiedLink && (
                    <span className="text-emerald-600 font-semibold flex items-center gap-1 text-[11px] animate-fade-in">
                      <Check className="w-3.5 h-3.5" />
                      Tautan berhasil disalin!
                    </span>
                  )}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={appShareUrl}
                    onClick={(e) => (e.target as HTMLInputElement).select()}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-700 font-mono truncate focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                  />
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-xs transition-all cursor-pointer shrink-0 ${
                      copiedLink
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedLink ? 'Tersalin' : 'Salin Link'}</span>
                  </button>
                </div>
              </div>

              {/* Tombol WhatsApp Aplikasi */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleShareWhatsApp}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm hover:shadow transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Kirim Tautan Aplikasi ke WA</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </button>

                <button
                  type="button"
                  onClick={handleCopyFormattedText}
                  className="w-full py-3 px-4 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-2xs transition-all cursor-pointer"
                >
                  {copiedText ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span className="text-emerald-700 font-bold">Pesan Teks Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-slate-500" />
                      <span>Salin Undangan Aplikasi</span>
                    </>
                  )}
                </button>
              </div>

              {/* QR Code Aplikasi */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4">
                <div className="bg-white p-2 rounded-xl border border-slate-200 shadow-xs shrink-0">
                  {qrCodeDataUrl && (
                    <img 
                      src={qrCodeDataUrl} 
                      alt="QR Code Tautan Aplikasi" 
                      className="w-28 h-28 object-contain"
                    />
                  )}
                </div>
                <div className="flex-1 space-y-1.5 text-center sm:text-left">
                  <h4 className="text-sm font-bold text-slate-900">
                    Barcode QR Akses Aplikasi Utama SMAN 1 Lampasio
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Cetak atau tempelkan barcode ini di papan pengumuman ruang guru agar siapa saja bisa langsung membuka aplikasi di ponsel masing-masing.
                  </p>
                  {qrCodeDataUrl && (
                    <a
                      href={qrCodeDataUrl}
                      download="QR_Aplikasi_PPM_SMAN1_Lampasio.png"
                      className="inline-flex items-center gap-1.5 text-xs text-emerald-700 hover:text-emerald-800 font-semibold underline"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Unduh Barcode QR (.png)</span>
                    </a>
                  )}
                </div>
              </div>

            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 3: EKSPOR & IMPOR FILE MODUL (.JSON)                      */}
          {/* ============================================================== */}
          {activeTab === 'file' && (
            <div className="space-y-4">
              
              {/* Pesan status import */}
              {importSuccess && (
                <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs sm:text-sm p-3.5 rounded-xl flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{importSuccess}</span>
                </div>
              )}
              {importError && (
                <div className="bg-rose-50 border border-rose-300 text-rose-900 text-xs sm:text-sm p-3.5 rounded-xl flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{importError}</span>
                </div>
              )}

              {/* Bagian Ekspor Berkas */}
              <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <Download className="w-4 h-4 text-sky-600" />
                  <span>Unduh Berkas Cadangan Modul (.json)</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Unduh seluruh struktur data modul aktif ini sebagai berkas digital (.json). Anda bisa mengirim berkas ini ke rekan guru melalui WhatsApp Dokumen, Flashdisk, atau Google Drive.
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => exportModuleAsJson(doc)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh File .JSON Modul Ini</span>
                  </button>
                </div>
              </div>

              {/* Bagian Impor Berkas */}
              <div className="border border-dashed border-slate-300 rounded-xl p-5 bg-white text-center space-y-3">
                <div className="w-10 h-10 mx-auto rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                  <Upload className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Buka / Impor Berkas Modul dari Rekan Guru Lain
                  </h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                    Punya berkas .json yang dikirimkan oleh guru lain? Klik tombol di bawah untuk langsung membukanya di aplikasi ini.
                  </p>
                </div>
                <div>
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Pilih Berkas .JSON dari Komputer / HP</span>
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleFileInputChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Footer Modal */}
        <div className="p-3 sm:p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-xs text-slate-500">
          <span className="flex items-center gap-1.5 text-[11px]">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Tautan dapat langsung dibuka tanpa perlu login</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold cursor-pointer transition-colors"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
};
