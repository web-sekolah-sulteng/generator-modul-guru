import QRCode from 'qrcode';
import { AppDocumentView, PpmDocument } from '../types/ppm';

const PUBLIC_URL_STORAGE_KEY = 'sman1_lampasio_public_app_url_v1';

export function normalizeBaseUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  let withProtocol = trimmed;
  if (!/^https?:\/\//i.test(withProtocol)) {
    withProtocol = `https://${withProtocol}`;
  }
  try {
    const parsed = new URL(withProtocol);
    let cleanPath = parsed.pathname.replace(/\/index\.html$/i, '');
    if (cleanPath.length > 1 && cleanPath.endsWith('/')) {
      cleanPath = cleanPath.slice(0, -1);
    }
    return `${parsed.origin}${cleanPath === '/' ? '' : cleanPath}`;
  } catch {
    return '';
  }
}

export function getSavedPublicAppUrl(): string {
  if (typeof window === 'undefined') return '';
  try {
    return localStorage.getItem(PUBLIC_URL_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function savePublicAppUrl(rawUrl: string): string {
  const normalized = normalizeBaseUrl(rawUrl);
  try {
    if (normalized) {
      localStorage.setItem(PUBLIC_URL_STORAGE_KEY, normalized);
    } else {
      localStorage.removeItem(PUBLIC_URL_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota errors
  }
  return normalized;
}

export function getHostEnvironmentInfo(): {
  isPrivateDevPreview: boolean;
  isAiStudioSharedPreview: boolean;
  isLocalhost: boolean;
  currentBaseUrl: string;
} {
  if (typeof window === 'undefined') {
    return {
      isPrivateDevPreview: false,
      isAiStudioSharedPreview: false,
      isLocalhost: false,
      currentBaseUrl: ''
    };
  }
  const hostname = window.location.hostname.toLowerCase();
  const isPrivateDevPreview = hostname.startsWith('ais-dev-');
  const isAiStudioSharedPreview = hostname.startsWith('ais-pre-');
  const isLocalhost = hostname === 'localhost' || hostname === '127.0.0.1';

  let cleanOrigin = window.location.origin;
  if (isPrivateDevPreview) {
    // Link ais-dev-* hanya bisa dibuka akun pembuat (menyebabkan aistudio.google.com/404 bagi akun lain).
    // Konversi ke ais-pre-* (Shared App URL resmi AI Studio).
    cleanOrigin = cleanOrigin.replace('://ais-dev-', '://ais-pre-');
  }

  let cleanPath = window.location.pathname.replace(/\/index\.html$/i, '');
  if (cleanPath.length > 1 && cleanPath.endsWith('/')) {
    cleanPath = cleanPath.slice(0, -1);
  }

  const currentBaseUrl = `${cleanOrigin}${cleanPath === '/' ? '' : cleanPath}`;
  return {
    isPrivateDevPreview,
    isAiStudioSharedPreview,
    isLocalhost,
    currentBaseUrl
  };
}

/**
 * Menghasilkan URL yang bisa dibagikan ke guru lain.
 * Menghindari URL privat ais-dev-* agar tidak error 404 saat dibuka akun lain.
 */
export function getShareableLink(
  doc?: PpmDocument | null,
  options?: {
    includeTeacher?: boolean;
    teacherName?: string;
    customBaseUrl?: string;
    view?: AppDocumentView;
  }
): string {
  if (typeof window === 'undefined') return '';

  const customOrSaved = normalizeBaseUrl(
    options?.customBaseUrl !== undefined ? options.customBaseUrl : getSavedPublicAppUrl()
  );
  const { currentBaseUrl } = getHostEnvironmentInfo();
  const baseUrl = customOrSaved || currentBaseUrl;

  if (!doc) {
    if (options?.view && options.view !== 'ppm') {
      return `${baseUrl}/?view=${options.view}`;
    }
    return `${baseUrl}/`;
  }

  const params = new URLSearchParams();
  params.set('modul', doc.id);
  params.set('mapel', doc.metadata.mataPelajaran);

  if (options?.view && options.view !== 'ppm') {
    params.set('view', options.view);
  }

  if (options?.includeTeacher && doc.metadata.guru) {
    params.set('guru', doc.metadata.guru);
    if (doc.metadata.nipGuru) {
      params.set('nip', doc.metadata.nipGuru);
    }
  }

  return `${baseUrl}/?${params.toString()}`;
}

/**
 * Menghasilkan template pesan WhatsApp resmi untuk membagikan modul tertentu.
 */
export function getWhatsAppShareText(
  doc: PpmDocument,
  shareUrl: string,
  includeTeacher: boolean = true
): string {
  const teacherLine = includeTeacher && doc.metadata.guru
    ? `\n👤 *Disusun Oleh:* ${doc.metadata.guru} (NIP. ${doc.metadata.nipGuru || '-'})`
    : '';

  return `*PERENCANAAN PEMBELAJARAN MENDALAM (PPM)*
*SMA NEGERI 1 LAMPASIO*
_Kurikulum Merdeka • Deep Learning & Taksonomi Bloom_

Yth. Bapak/Ibu Guru SMAN 1 Lampasio, berikut modul perencanaan pembelajaran siap pakai:

📚 *Mata Pelajaran:* ${doc.metadata.mataPelajaran}
🎓 *Kelas / Fase:* Kelas ${doc.metadata.kelas} (${doc.metadata.fase})
🎯 *Topik Pembelajaran:* ${doc.desainPembelajaran.topikPembelajaran}
⏱️ *Alokasi Waktu:* ${doc.metadata.alokasiWaktu}${teacherLine}

✨ *Kelengkapan Dokumen:*
• Capaian Pembelajaran (CP) & Tujuan Pembelajaran (TP Bloom C1–C6)
• Pengalaman Belajar Bermakna (Mindful, Meaningful, Joyful)
• Skenario Pembelajaran Rinci 3 Pertemuan (135 Menit)
• Asesmen Awal, Proses, Sumatif (Soal Uraian + Kunci Jawaban)
• Rubrik Kognitif, Proyek, & Lembar Observasi
• Lembar Kerja Peserta Didik (LKPD Lengkap Aktivitas 1-3)

Bapak/Ibu bisa langsung membaca, mengganti nama guru, mengunduh Word (.doc), atau mencetaknya melalui tautan berikut:
👉 ${shareUrl}

_Dibuat dengan Aplikasi PPM Resmi SMAN 1 Lampasio_`;
}

/**
 * Menghasilkan template pesan WhatsApp untuk membagikan aplikasi utama beserta seluruh katalog mapel.
 */
export function getWhatsAppAppShareText(shareUrl: string): string {
  return `*APLIKASI PERENCANAAN PEMBELAJARAN MENDALAM (PPM)*
*SMA NEGERI 1 LAMPASIO, KAB. TOLITOLI*
_Standar Kurikulum Merdeka • Pendekatan Deep Learning & Bloom_

Assalamu'alaikum wr. wb. & Selamat Pagi/Siang Bapak/Ibu Guru SMAN 1 Lampasio,

Berikut tautan aplikasi resmi Perencanaan Pembelajaran Mendalam (PPM) untuk seluruh mata pelajaran di sekolah kita:

🌐 *Tautan Aplikasi:*
👉 ${shareUrl}

⭐ *Fitur Unggulan untuk Bapak/Ibu Guru:*
1. *Katalog Lengkap 13 Mapel:* Bahasa Inggris, Ekonomi, Matematika, Biologi, Fisika, Kimia, Informatika, dll.
2. *Ganti Data Guru Otomatis:* Sekali klik, nama & NIP Bapak/Ibu langsung masuk ke seluruh lembar modul tanpa ketik manual.
3. *Unduh Microsoft Word (.doc) 1:1:* Format kover resmi, lembar pengesahan, dan tabel rapi langsung siap diedit di laptop.
4. *Generator AI Baru:* Buat modul baru untuk topik apa saja secara instan.
5. *Bisa Diakses di HP & Laptop:* Tanpa perlu instal aplikasi berat.

Mari manfaatkan bersama untuk mempermudah administrasi pembelajaran kita. Terima kasih! 🙏`;
}

/**
 * Membuat data URL kode QR (PNG base64) dari teks URL yang diberikan.
 */
export async function generateQrCodeDataUrl(text: string): Promise<string> {
  try {
    return await QRCode.toDataURL(text, {
      width: 360,
      margin: 2,
      color: {
        dark: '#0f172a', // slate-900
        light: '#ffffff',
      },
      errorCorrectionLevel: 'M',
    });
  } catch (err) {
    console.error('Gagal membuat QR Code:', err);
    return '';
  }
}

/**
 * Mengunduh berkas modul dalam format JSON agar bisa dikirimkan ke guru lain.
 */
export function exportModuleAsJson(doc: PpmDocument): void {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(doc, null, 2));
  const downloadAnchor = document.createElement('a');
  const safeName = (doc.metadata.mataPelajaran || 'Modul-PPM')
    .replace(/[^a-zA-Z0-9]/g, '_')
    .toLowerCase();
  downloadAnchor.setAttribute('href', dataStr);
  downloadAnchor.setAttribute('download', `PPM_${safeName}_Kelas_${doc.metadata.kelas}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

/**
 * Membaca berkas JSON modul yang diunggah oleh guru lain.
 */
export function importModuleFromJson(file: File): Promise<PpmDocument> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const parsed = JSON.parse(text);
        if (!parsed.id || !parsed.metadata || !parsed.desainPembelajaran) {
          throw new Error('Format berkas PPM tidak valid.');
        }
        resolve(parsed as PpmDocument);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error('Gagal membaca berkas.'));
    reader.readAsText(file);
  });
}
