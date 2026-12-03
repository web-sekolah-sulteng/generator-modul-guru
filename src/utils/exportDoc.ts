import { PpmDocument } from '../types/ppm';

/**
 * Encodes the official SMAN 1 Lampasio shield logo as an SVG data URI
 * for high-fidelity rendering inside Microsoft Word / WPS / Google Docs.
 */
function getSchoolLogoDataUri(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="110" height="110" viewBox="0 0 100 100">
    <path d="M50 5 L90 20 V50 C90 75 50 95 50 95 C50 95 10 75 10 50 V20 L50 5 Z" fill="#0284c7" stroke="#0369a1" stroke-width="3"/>
    <path d="M50 12 L82 24 V48 C82 68 50 86 50 86 C50 86 18 68 18 48 V24 L50 12 Z" fill="#f0f9ff" stroke="#bae6fd" stroke-width="2"/>
    <path d="M30 45 C38 43 45 44 50 47 C55 44 62 43 70 45 V65 C62 63 55 64 50 67 C45 64 38 63 30 65 V45 Z" fill="#ffffff" stroke="#0369a1" stroke-width="2"/>
    <line x1="50" y1="47" x2="50" y2="67" stroke="#0369a1" stroke-width="2" />
    <path d="M50 25 C47 30 44 34 47 38 C49 40 51 40 53 38 C56 34 53 30 50 25 Z" fill="#f59e0b" />
    <circle cx="50" cy="35" r="3" fill="#ef4444" />
    <circle cx="36" cy="22" r="2.5" fill="#f59e0b" />
    <circle cx="43" cy="18" r="2.5" fill="#f59e0b" />
    <circle cx="50" cy="16" r="3" fill="#f59e0b" />
    <circle cx="57" cy="18" r="2.5" fill="#f59e0b" />
    <circle cx="64" cy="22" r="2.5" fill="#f59e0b" />
    <path d="M24 38 C22 50 26 62 34 70" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <path d="M76 38 C78 50 74 62 66 70" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    <rect x="23" y="74" width="54" height="12" rx="4" fill="#0369a1" />
    <text x="50" y="83" text-anchor="middle" fill="#ffffff" font-size="6.5" font-weight="bold" font-family="Arial, sans-serif">SMAN 1 LAMPASIO</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/**
 * Exports the PPM document as a Microsoft Word (.doc) file that is visually
 * identical to the on-screen presentation:
 * - Matching modern typography (Calibri / Segoe UI / Arial)
 * - Exact color schemes (#0284c7 sky headers, soft pastel backgrounds)
 * - Formal SMAN 1 Lampasio Cover Page with Logo Emblem
 * - Identical tables, badges, callout cards, and signature blocks
 * - Fully compatible with MS Word, WPS Office, and Google Docs
 */
export function exportToWord(doc: PpmDocument) {
  const filename = `PPM_${doc.metadata.mataPelajaran.replace(/\s+/g, '_')}_Kelas_${doc.metadata.kelas}_SMAN1Lampasio.doc`;
  const logoDataUri = getSchoolLogoDataUri();

  const htmlContent = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta charset="utf-8">
      <title>${doc.title}</title>
      <!--[if gte mso 9]>
      <xml>
        <w:WordDocument>
          <w:View>Print</w:View>
          <w:Zoom>100</w:Zoom>
          <w:DoNotOptimizeForBrowser/>
        </w:WordDocument>
      </xml>
      <![endif]-->
      <style>
        @page Section1 {
          size: 21.0cm 29.7cm; /* A4 */
          margin: 2.0cm 2.0cm 2.0cm 2.0cm;
          mso-page-orientation: portrait;
          mso-header-margin: 36.0pt;
          mso-footer-margin: 36.0pt;
        }
        div.Section1 {
          page: Section1;
        }
        body {
          font-family: Calibri, 'Segoe UI', Arial, sans-serif;
          font-size: 11pt;
          line-height: 1.5;
          color: #0f172a;
          margin: 0;
          padding: 0;
        }
        h1, h2, h3, h4, h5 {
          font-family: Calibri, 'Segoe UI', Arial, sans-serif;
          margin-top: 10pt;
          margin-bottom: 4pt;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 6pt;
          margin-bottom: 10pt;
          mso-table-lspace: 0pt;
          mso-table-rspace: 0pt;
        }
        th, td {
          border: 1pt solid #cbd5e1;
          padding: 6pt 8pt;
          vertical-align: top;
          font-size: 10.5pt;
        }
        th {
          background-color: #f1f5f9;
          color: #0f172a;
          font-weight: bold;
          text-align: left;
        }
        .cover-page {
          text-align: center;
          padding-top: 25pt;
          padding-bottom: 30pt;
        }
        .section-header {
          background-color: #0284c7;
          color: #ffffff;
          font-weight: bold;
          font-size: 12pt;
          padding: 6pt 10pt;
          margin-top: 16pt;
          margin-bottom: 8pt;
          border-radius: 4pt;
          text-transform: uppercase;
          letter-spacing: 0.5pt;
        }
        .meta-box {
          background-color: #f8fafc;
          border: 1pt solid #e2e8f0;
          padding: 8pt 10pt;
          margin-bottom: 12pt;
        }
        .meta-table {
          width: 100%;
          margin: 0;
        }
        .meta-table td {
          border: none;
          padding: 2.5pt 4pt;
          font-size: 10.5pt;
        }
        .card-box {
          background-color: #f8fafc;
          border: 1pt solid #e2e8f0;
          padding: 8pt 10pt;
          margin-bottom: 8pt;
        }
        .badge-green {
          background-color: #d1fae5;
          color: #065f46;
          font-weight: bold;
          padding: 2pt 6pt;
          border-radius: 4pt;
          display: inline-block;
          font-size: 9pt;
        }
        .badge-blue {
          background-color: #e0f2fe;
          color: #0369a1;
          font-weight: bold;
          padding: 2pt 6pt;
          border-radius: 4pt;
          display: inline-block;
          font-size: 9pt;
        }
        .badge-amber {
          background-color: #fef3c7;
          color: #92400e;
          font-weight: bold;
          padding: 2pt 6pt;
          border-radius: 4pt;
          display: inline-block;
          font-size: 9pt;
        }
        .callout-box {
          padding: 6pt 8pt;
          margin-bottom: 6pt;
          border-left: 3pt solid #0284c7;
          background-color: #f0f9ff;
        }
        .page-break {
          mso-special-character: line-break;
          page-break-before: always;
        }
        ul, ol {
          margin-top: 4pt;
          margin-bottom: 6pt;
          padding-left: 18pt;
        }
        li {
          margin-bottom: 3pt;
        }
        .signature-table td {
          border: none;
          text-align: center;
          padding-top: 25pt;
        }
      </style>
    </head>
    <body>
    <div class="Section1">

      <!-- ============================================================ -->
      <!-- 1. COVER PAGE (HALAMAN SAMPUL RESMI SESUAI TAMPILAN)         -->
      <!-- ============================================================ -->
      <div class="cover-page">
        <h1 style="font-size: 19pt; font-weight: 800; color: #0f172a; margin: 0; text-transform: uppercase; letter-spacing: 1pt;">
          PERENCANAAN PEMBELAJARAN MENDALAM
        </h1>
        <h2 style="font-size: 16pt; font-weight: 700; color: #0284c7; margin: 4pt 0 16pt 0; text-transform: uppercase;">
          (PPM)
        </h2>

        <!-- Logo Emblem SMAN 1 Lampasio -->
        <div style="margin: 20pt 0;">
          <img src="${logoDataUri}" width="105" height="105" alt="Logo SMAN 1 Lampasio" style="display: block; margin: 0 auto;" />
        </div>

        <div style="margin: 18pt auto; max-width: 500pt;">
          <h2 style="font-size: 15pt; font-weight: 800; color: #0f172a; text-transform: uppercase; margin: 0 0 6pt 0;">
            ${doc.desainPembelajaran.topikPembelajaran}
          </h2>
          <p style="font-size: 12pt; font-weight: 600; color: #334155; margin: 2pt 0;">
            ${doc.metadata.mataPelajaran} &bull; Kelas ${doc.metadata.kelas} &bull; Fase ${doc.metadata.fase}
          </p>
          <p style="font-size: 11pt; color: #64748b; margin: 2pt 0;">
            Semester ${doc.metadata.semester} &mdash; Tahun Pelajaran ${doc.metadata.tahunPelajaran}
          </p>
          <p style="font-size: 10.5pt; color: #64748b; margin: 2pt 0;">
            Alokasi Waktu: ${doc.metadata.alokasiWaktu}
          </p>
        </div>

        <div style="margin-top: 36pt;">
          <p style="font-size: 9.5pt; text-transform: uppercase; letter-spacing: 1pt; color: #64748b; font-weight: 600; margin-bottom: 4pt;">
            Disusun Oleh:
          </p>
          <p style="font-size: 13pt; font-weight: 700; color: #0f172a; text-decoration: underline; margin: 0;">
            ${doc.metadata.guru}
          </p>
          <p style="font-size: 10.5pt; color: #475569; margin: 2pt 0 0 0; font-family: 'Consolas', monospace;">
            NIP. ${doc.metadata.nipGuru}
          </p>
        </div>

        <div style="margin-top: 34pt;">
          <h3 style="font-size: 14pt; font-weight: 800; color: #0f172a; text-transform: uppercase; margin: 0;">
            ${doc.metadata.satuanPendidikan}
          </h3>
          <p style="font-size: 10pt; font-weight: 600; color: #475569; text-transform: uppercase; margin: 3pt 0 0 0;">
            KABUPATEN TOLITOLI - PROVINSI SULAWESI TENGAH
          </p>
        </div>
      </div>

      <div class="page-break"></div>

      <!-- ============================================================ -->
      <!-- HEADER META TABLE (INFORMASI DOKUMEN)                        -->
      <!-- ============================================================ -->
      <div style="text-align: center; margin-bottom: 12pt;">
        <h2 style="font-size: 14pt; font-weight: 800; text-transform: uppercase; color: #0f172a; margin: 0;">
          PERENCANAAN PEMBELAJARAN MENDALAM (PPM)
        </h2>
        <div style="width: 80pt; height: 2pt; background-color: #0284c7; margin: 4pt auto 0 auto;"></div>
      </div>

      <div class="meta-box">
        <table class="meta-table">
          <tr>
            <td style="width: 20%; font-weight: bold; color: #334155;">Satuan Pendidikan</td>
            <td style="width: 2%;">:</td>
            <td style="width: 38%; font-weight: bold; color: #0f172a;">${doc.metadata.satuanPendidikan}</td>
            <td style="width: 18%; font-weight: bold; color: #334155;">Kelas / Fase</td>
            <td style="width: 2%;">:</td>
            <td style="width: 20%; font-weight: bold; color: #0f172a;">${doc.metadata.kelas} / ${doc.metadata.fase}</td>
          </tr>
          <tr>
            <td style="font-weight: bold; color: #334155;">Mata Pelajaran</td>
            <td>:</td>
            <td style="font-weight: bold; color: #0284c7;">${doc.metadata.mataPelajaran}</td>
            <td style="font-weight: bold; color: #334155;">Alokasi Waktu</td>
            <td>:</td>
            <td style="font-weight: bold; color: #0f172a;">${doc.metadata.alokasiWaktu}</td>
          </tr>
          <tr>
            <td style="font-weight: bold; color: #334155;">Topik Pelajaran</td>
            <td>:</td>
            <td colspan="4" style="font-weight: bold; color: #0f172a;">${doc.desainPembelajaran.topikPembelajaran}</td>
          </tr>
        </table>
      </div>

      <!-- ============================================================ -->
      <!-- A. IDENTIFIKASI                                              -->
      <!-- ============================================================ -->
      <div class="section-header">A. IDENTIFIKASI</div>

      <p style="font-weight: bold; margin-bottom: 2pt; color: #0f172a;">
        1. Karakteristik & Kesiapan Peserta Didik:
      </p>
      <div class="card-box" style="text-align: justify;">
        ${doc.identifikasi.pesertaDidik}
      </div>

      <p style="font-weight: bold; margin-bottom: 2pt; color: #0f172a;">
        2. Lingkup Materi Pelajaran:
      </p>
      <div class="card-box" style="text-align: justify;">
        ${doc.identifikasi.materiPelajaran}
      </div>

      <p style="font-weight: bold; margin-bottom: 2pt; color: #0f172a;">
        3. Dimensi Profil Lulusan yang dipilih:
      </p>
      <table>
        <thead>
          <tr>
            <th style="width: 8%; text-align: center;">No</th>
            <th style="width: 32%;">Dimensi Profil Lulusan</th>
            <th style="width: 15%; text-align: center;">Status</th>
            <th style="width: 45%;">Uraian Integrasi dalam Pembelajaran</th>
          </tr>
        </thead>
        <tbody>
          ${doc.identifikasi.dimensiProfilLulusan
            .map(
              (item) => `
            <tr style="${item.selected ? 'background-color: #f0f9ff;' : ''}">
              <td style="text-align: center; font-weight: bold; color: #475569;">${item.id}</td>
              <td style="font-weight: 600; color: #0f172a;">${item.name}</td>
              <td style="text-align: center;">
                ${
                  item.selected
                    ? '<span class="badge-green">&#10003; Terpilih</span>'
                    : '<span style="color: #94a3b8;">-</span>'
                }
              </td>
              <td style="font-size: 10pt; color: #334155;">
                ${item.keterangan || (item.selected ? 'Terintegrasi dalam proses pembelajaran mendalam' : '-')}
              </td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>

      <!-- ============================================================ -->
      <!-- B. KEGIATAN & DESAIN PEMBELAJARAN                            -->
      <!-- ============================================================ -->
      <div class="section-header">B. KEGIATAN & DESAIN PEMBELAJARAN</div>

      <div style="background-color: #f8fafc; border: 1pt solid #cbd5e1; border-left: 4pt solid #0284c7; padding: 8pt 10pt; margin-bottom: 8pt;">
        <h4 style="margin: 0 0 3pt 0; color: #0f172a; font-size: 11pt;">1. Capaian Pembelajaran (CP):</h4>
        <p style="margin: 0; color: #334155; text-align: justify;">${doc.desainPembelajaran.capaianPembelajaran}</p>
      </div>

      <div style="background-color: #f0f9ff; border: 1pt solid #bae6fd; border-left: 4pt solid #0369a1; padding: 8pt 10pt; margin-bottom: 8pt;">
        <h4 style="margin: 0 0 3pt 0; color: #0369a1; font-size: 11pt;">2. Tujuan Pembelajaran (TP) Berbasis Taksonomi Bloom:</h4>
        <p style="margin: 0; color: #0f172a; font-weight: 500; text-align: justify;">${doc.desainPembelajaran.tujuanPembelajaran}</p>
      </div>

      <p style="margin-top: 8pt; margin-bottom: 4pt;">
        <strong>3. Topik Pembelajaran:</strong> <span style="font-weight: 700; color: #0f172a;">${doc.desainPembelajaran.topikPembelajaran}</span>
      </p>

      <p style="font-weight: bold; margin-top: 8pt; margin-bottom: 4pt; color: #0f172a;">
        4. Kerangka Pembelajaran (Praktik Pedagogis & Prinsip Deep Learning):
      </p>
      <table style="margin-top: 4pt;">
        <tr>
          <td style="width: 50%; background-color: #f0f9ff; border: 1pt solid #bae6fd;">
            <strong style="color: #0369a1;">Praktik Pedagogis:</strong><br>
            <span style="font-size: 10pt; color: #334155;">${doc.desainPembelajaran.praktikPedagogis.metode}</span>
          </td>
          <td style="width: 50%; background-color: #ecfdf5; border: 1pt solid #a7f3d0;">
            <strong style="color: #065f46;">Berkesadaran (Mindfulness):</strong><br>
            <span style="font-size: 10pt; color: #334155;">${doc.desainPembelajaran.praktikPedagogis.berkesadaran}</span>
          </td>
        </tr>
        <tr>
          <td style="background-color: #fffbeb; border: 1pt solid #fde68a;">
            <strong style="color: #92400e;">Bermakna (Meaningful):</strong><br>
            <span style="font-size: 10pt; color: #334155;">${doc.desainPembelajaran.praktikPedagogis.bermakna}</span>
          </td>
          <td style="background-color: #eef2ff; border: 1pt solid #c7d2fe;">
            <strong style="color: #3730a3;">Menggembirakan (Joyful):</strong><br>
            <span style="font-size: 10pt; color: #334155;">${doc.desainPembelajaran.praktikPedagogis.menggembirakan}</span>
          </td>
        </tr>
      </table>

      <p style="font-weight: bold; margin-top: 8pt; margin-bottom: 2pt; color: #0f172a;">
        5. Kemitraan Pembelajaran:
      </p>
      <ul>
        ${doc.desainPembelajaran.kemitraanPembelajaran.map((mitra) => `<li>${mitra}</li>`).join('')}
      </ul>

      <p style="font-weight: bold; margin-top: 8pt; margin-bottom: 4pt; color: #0f172a;">
        6. Lingkungan Pembelajaran:
      </p>
      <table>
        <tr>
          <td style="width: 33.3%; background-color: #f8fafc;">
            <strong>🏫 Ruang Kelas Fisik:</strong><br>
            <span style="font-size: 10pt; color: #475569;">${doc.desainPembelajaran.lingkunganPembelajaran.ruangKelas}</span>
          </td>
          <td style="width: 33.3%; background-color: #f8fafc;">
            <strong>🔬 Praktik / Outdoor:</strong><br>
            <span style="font-size: 10pt; color: #475569;">${doc.desainPembelajaran.lingkunganPembelajaran.laboratoriumAtauRuangPraktik}</span>
          </td>
          <td style="width: 33.3%; background-color: #f8fafc;">
            <strong>🌐 Ruang Virtual:</strong><br>
            <span style="font-size: 10pt; color: #475569;">${doc.desainPembelajaran.lingkunganPembelajaran.ruangVirtual}</span>
          </td>
        </tr>
      </table>

      <p style="font-weight: 600; font-size: 10pt; color: #334155; margin-top: 4pt; margin-bottom: 2pt;">
        Budaya Belajar yang Ditumbuhkan:
      </p>
      <table>
        <tr>
          <td style="width: 33.3%; background-color: #f0f9ff; border: 1pt solid #bae6fd;">
            <strong style="color: #0369a1;">Penalaran Kritis:</strong><br>
            <span style="font-size: 9.5pt; color: #334155;">${doc.desainPembelajaran.lingkunganPembelajaran.budayaBelajar.penalaranKritis}</span>
          </td>
          <td style="width: 33.3%; background-color: #fffbeb; border: 1pt solid #fde68a;">
            <strong style="color: #92400e;">Kreativitas:</strong><br>
            <span style="font-size: 9.5pt; color: #334155;">${doc.desainPembelajaran.lingkunganPembelajaran.budayaBelajar.kreativitas}</span>
          </td>
          <td style="width: 33.3%; background-color: #ecfdf5; border: 1pt solid #a7f3d0;">
            <strong style="color: #065f46;">Komunikasi:</strong><br>
            <span style="font-size: 9.5pt; color: #334155;">${doc.desainPembelajaran.lingkunganPembelajaran.budayaBelajar.komunikasi}</span>
          </td>
        </tr>
      </table>

      <table>
        <tr>
          <td style="width: 50%; background-color: #f8fafc;">
            <strong>7. Pemanfaatan Digital:</strong>
            <ul style="margin: 2pt 0; padding-left: 14pt;">
              ${doc.desainPembelajaran.pemanfaatanDigital.map((app) => `<li style="font-size: 10pt;">${app}</li>`).join('')}
            </ul>
          </td>
          <td style="width: 50%; background-color: #f8fafc;">
            <strong>8. Lintas Disiplin Ilmu:</strong>
            <ul style="margin: 2pt 0; padding-left: 14pt;">
              ${doc.desainPembelajaran.lintasDisiplinIlmu.map((ld) => `<li style="font-size: 10pt;">${ld}</li>`).join('')}
            </ul>
          </td>
        </tr>
      </table>

      <div class="page-break"></div>

      <!-- ============================================================ -->
      <!-- C. PENGALAMAN BELAJAR (LANGKAH-LANGKAH PEMBELAJARAN)         -->
      <!-- ============================================================ -->
      <div class="section-header">C. PENGALAMAN BELAJAR (LANGKAH-LANGKAH PEMBELAJARAN)</div>
      <p style="font-size: 9.5pt; color: #475569; font-style: italic; margin-top: 2pt; margin-bottom: 8pt;">
        *Disusun sistematis dengan alokasi waktu per tatap muka, menerapkan prinsip Berkesadaran Penuh (Mindfulness), Bermakna (Meaningful), dan Menyenangkan (Joyful).
      </p>

      ${doc.pengalamanBelajar
        .map(
          (step) => `
        <div style="margin-bottom: 14pt;">
          <table style="margin-bottom: 0;">
            <tr>
              <th colspan="2" style="background-color: #f1f5f9; border: 1pt solid #cbd5e1; padding: 6pt 10pt;">
                <span style="font-size: 11pt; font-weight: bold; color: #0f172a;">${step.pertemuan}: ${step.fokus}</span>
                <span style="float: right; background-color: #e0f2fe; color: #0369a1; padding: 2pt 8pt; border-radius: 9999px; font-size: 9pt; font-weight: bold;">
                  ${step.alokasi}
                </span>
              </th>
            </tr>
            <tr>
              <th style="width: 25%; text-align: left; background-color: #f8fafc;">Tahapan & Alokasi</th>
              <th style="width: 75%; text-align: left; background-color: #f8fafc;">Aktivitas Guru dan Peserta Didik</th>
            </tr>
            <tr>
              <td style="background-color: #ffffff; font-weight: bold; vertical-align: top;">
                Kegiatan Awal<br>
                <span style="font-size: 9pt; font-weight: normal; color: #0284c7;">(${step.kegiatanAwal.durasi})</span>
              </td>
              <td style="background-color: #ffffff; vertical-align: top;">
                <p style="margin: 0 0 2pt 0; font-weight: bold; color: #0f172a;">Apersepsi & Kesiapan Emosional:</p>
                <ul style="margin: 2pt 0 6pt 0;">
                  ${step.kegiatanAwal.apersepsi.map((ap) => `<li style="font-size: 10pt; color: #334155;">${ap}</li>`).join('')}
                </ul>
                <p style="margin: 4pt 0 2pt 0; font-weight: bold; color: #0f172a;">Pertanyaan Pemantik:</p>
                <ul style="margin: 2pt 0;">
                  ${step.kegiatanAwal.pertanyaanPemantik.map((pem) => `<li style="font-size: 10pt; color: #0f172a; font-style: italic;">"${pem}"</li>`).join('')}
                </ul>
              </td>
            </tr>
            <tr style="background-color: #f8fafc;">
              <td style="font-weight: bold; vertical-align: top;">
                Kegiatan Inti<br>
                <span style="font-size: 9pt; font-weight: normal; color: #0284c7;">(${step.kegiatanInti.durasi})</span>
              </td>
              <td style="vertical-align: top;">
                <!-- 1. Tahap Memahami -->
                <div style="background-color: #ffffff; border: 1pt solid #cbd5e1; border-left: 3pt solid #0284c7; padding: 6pt 8pt; margin-bottom: 6pt;">
                  <strong style="color: #0369a1; font-size: 10.5pt; display: block; margin-bottom: 2pt;">
                    1. Tahap Memahami (Mindful Observation & Basic Scaffolding):
                  </strong>
                  <ul style="margin: 2pt 0;">
                    ${step.kegiatanInti.tahapMemahami.map((m) => `<li style="font-size: 10pt; color: #334155;">${m}</li>`).join('')}
                  </ul>
                </div>

                <!-- 2. Tahap Mengaplikasi -->
                <div style="background-color: #ffffff; border: 1pt solid #cbd5e1; border-left: 3pt solid #059669; padding: 6pt 8pt; margin-bottom: 6pt;">
                  <strong style="color: #065f46; font-size: 10.5pt; display: block; margin-bottom: 2pt;">
                    2. Tahap Mengaplikasi (Collaborative Task & Meaningful Practice):
                  </strong>
                  <ul style="margin: 2pt 0;">
                    ${step.kegiatanInti.tahapMengaplikasi.map((a) => `<li style="font-size: 10pt; color: #334155;">${a}</li>`).join('')}
                  </ul>
                </div>

                <!-- 3. Tahap Merefleksi -->
                <div style="background-color: #ffffff; border: 1pt solid #cbd5e1; border-left: 3pt solid #d97706; padding: 6pt 8pt;">
                  <strong style="color: #92400e; font-size: 10.5pt; display: block; margin-bottom: 2pt;">
                    3. Tahap Merefleksi (Joyful Reflection & Formative Feedback):
                  </strong>
                  <ul style="margin: 2pt 0;">
                    ${step.kegiatanInti.tahapMerefleksi.map((r) => `<li style="font-size: 10pt; color: #334155;">${r}</li>`).join('')}
                  </ul>
                </div>
              </td>
            </tr>
            <tr>
              <td style="background-color: #ffffff; font-weight: bold; vertical-align: top;">
                Kegiatan Penutup<br>
                <span style="font-size: 9pt; font-weight: normal; color: #0284c7;">(${step.kegiatanPenutup.durasi})</span>
              </td>
              <td style="background-color: #ffffff; vertical-align: top;">
                <ul style="margin: 2pt 0;">
                  ${step.kegiatanPenutup.langkah.map((pen) => `<li style="font-size: 10pt; color: #334155;">${pen}</li>`).join('')}
                </ul>
              </td>
            </tr>
          </table>
        </div>
      `
        )
        .join('')}

      <!-- Refleksi Pembelajaran -->
      <div style="background-color: #f8fafc; border: 1pt solid #cbd5e1; padding: 8pt 10pt; margin-top: 10pt; margin-bottom: 12pt;">
        <h4 style="margin: 0 0 4pt 0; color: #0f172a; font-size: 11pt;">Refleksi Suasana & Konten Pembelajaran:</h4>
        <p style="margin: 2pt 0 6pt 0; font-size: 10pt; color: #334155;">
          <strong>Refleksi Suasana:</strong> ${doc.refleksiPembelajaran.refleksiSuasana}
        </p>

        <p style="font-size: 10pt; font-weight: bold; color: #334155; margin: 6pt 0 2pt 0;">
          Instrumen Centang Refleksi Pemahaman Murid:
        </p>
        <table style="margin-top: 2pt; background-color: #ffffff;">
          <thead>
            <tr>
              <th style="width: 8%; text-align: center;">No</th>
              <th style="width: 44%;">Pemahaman Materi</th>
              <th style="width: 16%; text-align: center;">Bingung</th>
              <th style="width: 16%; text-align: center;">Paham</th>
              <th style="width: 16%; text-align: center;">Sangat Paham</th>
            </tr>
          </thead>
          <tbody>
            ${doc.refleksiPembelajaran.refleksiKonten
              .map(
                (rk, idx) => `
              <tr>
                <td style="text-align: center; font-weight: bold; color: #475569;">${idx + 1}</td>
                <td style="font-size: 10pt; color: #0f172a;">${rk.aspek}</td>
                <td style="text-align: center;">${rk.bingung || ''}</td>
                <td style="text-align: center; font-weight: bold; color: #065f46;">${rk.paham || '&#10003;'}</td>
                <td style="text-align: center; font-weight: bold; color: #0369a1;">${rk.sangatPaham || ''}</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>

      <div class="page-break"></div>

      <!-- ============================================================ -->
      <!-- D. ASESMEN PEMBELAJARAN                                      -->
      <!-- ============================================================ -->
      <div class="section-header">D. ASESMEN PEMBELAJARAN</div>

      <div class="card-box">
        <h4 style="margin: 0 0 2pt 0; color: #0f172a; font-size: 10.5pt;">
          1. Asesmen pada Awal Pembelajaran (Diagnostik / Kesiapan):
        </h4>
        <p style="margin: 0 0 2pt 0; font-size: 9.5pt; color: #475569;">
          <strong>Teknik:</strong> ${doc.asesmenPembelajaran.asesmenAwal.teknik}
        </p>
        <ul style="margin: 2pt 0;">
          ${doc.asesmenPembelajaran.asesmenAwal.daftarPertanyaan.map((q) => `<li style="font-size: 10pt; color: #334155;">${q}</li>`).join('')}
        </ul>
      </div>

      <div class="card-box">
        <h4 style="margin: 0 0 2pt 0; color: #0f172a; font-size: 10.5pt;">
          2. Asesmen dalam Proses Pembelajaran (Formatif):
        </h4>
        <p style="margin: 0 0 2pt 0; font-size: 9.5pt; color: #475569;">
          <strong>Teknik:</strong> ${doc.asesmenPembelajaran.asesmenProses.teknik}
        </p>
        <p style="margin: 0; font-size: 10pt; color: #334155; text-align: justify;">
          ${doc.asesmenPembelajaran.asesmenProses.deskripsi}
        </p>
      </div>

      <div style="margin-top: 10pt;">
        <h4 style="margin: 0 0 2pt 0; color: #0f172a; font-size: 11pt;">
          3. Penilaian Ujian Sumatif Akhir Pembelajaran:
        </h4>
        <p style="margin: 0 0 6pt 0; font-size: 9.5pt; color: #475569;">
          Dilakukan setelah alokasi tatap muka selesai untuk mengevaluasi pemahaman mendalam murid. Teknik: <strong>${doc.asesmenPembelajaran.asesmenSumatif.teknik}</strong>
        </p>

        <!-- Tabel Soal Ujian Sumatif & Kunci Lengkap -->
        <table style="margin-top: 4pt;">
          <thead>
            <tr>
              <th style="width: 8%; text-align: center;">No</th>
              <th style="width: 46%;">Soal Uraian</th>
              <th style="width: 46%;">Kunci Jawaban & Pembahasan Lengkap</th>
            </tr>
          </thead>
          <tbody>
            ${doc.asesmenPembelajaran.asesmenSumatif.soalUraian
              .map(
                (soal) => `
              <tr>
                <td style="text-align: center; font-weight: bold; color: #475569;">${soal.no}</td>
                <td style="vertical-align: top;">
                  <span class="badge-blue" style="margin-bottom: 4pt;">${soal.tingkatBloom}</span>
                  <div style="margin-top: 4pt; font-size: 10pt; color: #0f172a; text-align: justify;">
                    ${soal.soal.replace(/\n/g, '<br>')}
                  </div>
                </td>
                <td style="vertical-align: top; background-color: #f8fafc;">
                  <div style="font-size: 10pt; color: #334155; text-align: justify;">
                    ${soal.kunciJawaban.replace(/\n/g, '<br>')}
                  </div>
                </td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>

      <!-- Instrumen Penilaian -->
      <h4 style="margin-top: 14pt; margin-bottom: 4pt; color: #0f172a; font-size: 11pt;">
        4. Instrumen Penilaian (Rubrik & Checklist):
      </h4>

      <p style="font-weight: 600; font-size: 10pt; color: #334155; margin-bottom: 2pt;">
        1. Rubrik Penilaian Kognitif:
      </p>
      <table>
        <thead>
          <tr>
            <th style="width: 20%;">Aspek</th>
            <th style="width: 20%;">Kriteria</th>
            <th style="width: 15%;">Skor 1 (Kurang)</th>
            <th style="width: 15%;">Skor 2 (Cukup)</th>
            <th style="width: 15%;">Skor 3 (Baik)</th>
            <th style="width: 15%; background-color: #d1fae5; color: #065f46;">Skor 4 (Sangat Baik)</th>
          </tr>
        </thead>
        <tbody>
          ${doc.asesmenPembelajaran.rubrikKognitif
            .map(
              (rk) => `
            <tr>
              <td style="font-weight: 600; color: #0f172a; font-size: 9.5pt;">${rk.aspek}</td>
              <td style="color: #334155; font-size: 9.5pt;">${rk.kriteria}</td>
              <td style="color: #475569; font-size: 9pt;">${rk.skor1}</td>
              <td style="color: #475569; font-size: 9pt;">${rk.skor2}</td>
              <td style="color: #475569; font-size: 9pt;">${rk.skor3}</td>
              <td style="background-color: #f0fdf4; color: #065f46; font-weight: 600; font-size: 9pt;">${rk.skor4}</td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>

      <p style="font-weight: 600; font-size: 10pt; color: #334155; margin-top: 8pt; margin-bottom: 2pt;">
        2. Rubrik Penilaian Proyek Mini / Praktik Sederhana:
      </p>
      <table>
        <thead>
          <tr>
            <th style="width: 20%;">Aspek</th>
            <th style="width: 20%;">Kriteria</th>
            <th style="width: 15%;">Skor 1 (Kurang)</th>
            <th style="width: 15%;">Skor 2 (Cukup)</th>
            <th style="width: 15%;">Skor 3 (Baik)</th>
            <th style="width: 15%; background-color: #d1fae5; color: #065f46;">Skor 4 (Sangat Baik)</th>
          </tr>
        </thead>
        <tbody>
          ${doc.asesmenPembelajaran.rubrikProyekAtauPraktik
            .map(
              (rp) => `
            <tr>
              <td style="font-weight: 600; color: #0f172a; font-size: 9.5pt;">${rp.aspek}</td>
              <td style="color: #334155; font-size: 9.5pt;">${rp.kriteria}</td>
              <td style="color: #475569; font-size: 9pt;">${rp.skor1}</td>
              <td style="color: #475569; font-size: 9pt;">${rp.skor2}</td>
              <td style="color: #475569; font-size: 9pt;">${rp.skor3}</td>
              <td style="background-color: #f0fdf4; color: #065f46; font-weight: 600; font-size: 9pt;">${rp.skor4}</td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>

      <p style="font-weight: 600; font-size: 10pt; color: #334155; margin-top: 8pt; margin-bottom: 2pt;">
        3. Checklist Observasi Keterlibatan & Sikap Siswa:
      </p>
      <table>
        <thead>
          <tr>
            <th style="width: 25%;">Aspek Penilaian</th>
            <th style="width: 35%;">Deskripsi Pengamatan</th>
            <th style="width: 20%;">Skala Skor (1 - 4)</th>
            <th style="width: 20%;">Keterangan Guru</th>
          </tr>
        </thead>
        <tbody>
          ${doc.asesmenPembelajaran.checklistObservasi
            .map(
              (chk) => `
            <tr>
              <td style="font-weight: 600; color: #0f172a; font-size: 9.5pt;">${chk.aspek}</td>
              <td style="color: #334155; font-size: 9.5pt;">${chk.deskripsi}</td>
              <td style="font-family: 'Consolas', monospace; color: #0f172a; font-size: 9pt;">${chk.skorScale}</td>
              <td style="color: #475569; font-size: 9pt;">${chk.keterangan}</td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>

      <!-- Kolom Tanda Tangan Pengesahan -->
      <table class="signature-table" style="width: 100%; margin-top: 30pt;">
        <tr>
          <td style="width: 50%;">
            Mengetahui,<br>
            <strong>Kepala ${doc.metadata.satuanPendidikan}</strong>
            <br><br><br><br><br>
            <strong style="text-decoration: underline; color: #0f172a;">${doc.metadata.kepalaSekolah}</strong><br>
            <span style="font-family: 'Consolas', monospace; color: #475569;">NIP. ${doc.metadata.nipKepalaSekolah}</span>
          </td>
          <td style="width: 50%;">
            ${doc.metadata.kota}, ${doc.metadata.tanggalDokumen}<br>
            <strong>Guru Mata Pelajaran ${doc.metadata.mataPelajaran}</strong>
            <br><br><br><br><br>
            <strong style="text-decoration: underline; color: #0f172a;">${doc.metadata.guru}</strong><br>
            <span style="font-family: 'Consolas', monospace; color: #475569;">NIP. ${doc.metadata.nipGuru}</span>
          </td>
        </tr>
      </table>

      <div class="page-break"></div>

      <!-- ============================================================ -->
      <!-- E. GLOSARIUM                                                 -->
      <!-- ============================================================ -->
      <div class="section-header">E. GLOSARIUM</div>
      <div class="card-box">
        <ol style="margin: 2pt 0; padding-left: 18pt;">
          ${doc.glosarium
            .map(
              (item) => `
            <li style="margin-bottom: 4pt; font-size: 10pt; line-height: 1.5;">
              <strong style="color: #0f172a;">${item.istilah}:</strong>
              <span style="color: #334155;"> ${item.arti}</span>
            </li>
          `
            )
            .join('')}
        </ol>
      </div>

      <!-- ============================================================ -->
      <!-- F. DAFTAR PUSTAKA                                            -->
      <!-- ============================================================ -->
      <div class="section-header">F. DAFTAR PUSTAKA</div>
      <div class="card-box">
        <ul style="margin: 2pt 0; padding-left: 18pt;">
          ${doc.daftarPustaka
            .map(
              (pustaka) => `
            <li style="margin-bottom: 4pt; font-size: 10pt; color: #334155; line-height: 1.5;">
              ${pustaka}
            </li>
          `
            )
            .join('')}
        </ul>
      </div>

      <div class="page-break"></div>

      <!-- ============================================================ -->
      <!-- LAMPIRAN: LEMBAR KERJA PESERTA DIDIK (LKPD)                 -->
      <!-- ============================================================ -->
      <div class="section-header">LAMPIRAN: LEMBAR KERJA PESERTA DIDIK (LKPD)</div>

      <div style="text-align: center; margin-bottom: 12pt;">
        <span class="badge-blue" style="font-size: 8.5pt; text-transform: uppercase; margin-bottom: 4pt;">
          Lampiran Dokumen Resmi
        </span>
        <h3 style="font-size: 14pt; font-weight: 800; color: #0f172a; text-transform: uppercase; margin: 4pt 0 2pt 0;">
          ${doc.lkpd.judul}
        </h3>
        <p style="font-size: 10pt; color: #475569; margin: 0;">
          ${doc.metadata.satuanPendidikan} &mdash; Tahun Pelajaran ${doc.metadata.tahunPelajaran}
        </p>
      </div>

      <!-- Petunjuk Pengerjaan -->
      <div style="background-color: #fffbeb; border: 1pt solid #fde68a; padding: 8pt 10pt; margin-bottom: 12pt; border-radius: 4pt;">
        <strong style="color: #92400e; font-size: 10.5pt; display: block; margin-bottom: 3pt;">
          💡 Petunjuk Pengerjaan:
        </strong>
        <div style="font-size: 10pt; color: #451a03; line-height: 1.5;">
          ${doc.lkpd.petunjuk.replace(/\n/g, '<br>')}
        </div>
      </div>

      <!-- Aktivitas 1 -->
      <div style="border: 1pt solid #cbd5e1; padding: 10pt; margin-bottom: 12pt; background-color: #ffffff; border-radius: 4pt;">
        <h4 style="margin: 0 0 3pt 0; color: #0284c7; font-size: 11pt;">
          ${doc.lkpd.aktivitas1.nama}
        </h4>
        <p style="font-size: 9.5pt; font-style: italic; color: #475569; margin: 0 0 6pt 0;">
          Instruksi: ${doc.lkpd.aktivitas1.instruksi}
        </p>
        <div style="background-color: #f8fafc; border: 1pt solid #e2e8f0; padding: 8pt; font-family: 'Consolas', monospace; font-size: 9.5pt; color: #0f172a; margin-bottom: 6pt;">
          ${doc.lkpd.aktivitas1.konten.replace(/\n/g, '<br>')}
        </div>
        ${
          doc.lkpd.aktivitas1.kunci
            ? `
          <div style="background-color: #ecfdf5; border: 1pt solid #a7f3d0; padding: 6pt 8pt; border-radius: 3pt;">
            <strong style="color: #065f46; font-size: 9.5pt; display: block; margin-bottom: 2pt;">
              Kunci Jawaban / Pedoman Aktivitas 1:
            </strong>
            <div style="font-family: 'Consolas', monospace; font-size: 9pt; color: #0f172a;">
              ${doc.lkpd.aktivitas1.kunci.replace(/\n/g, '<br>')}
            </div>
          </div>
        `
            : ''
        }
      </div>

      <!-- Aktivitas 2 -->
      <div style="border: 1pt solid #cbd5e1; padding: 10pt; margin-bottom: 12pt; background-color: #ffffff; border-radius: 4pt;">
        <h4 style="margin: 0 0 3pt 0; color: #059669; font-size: 11pt;">
          ${doc.lkpd.aktivitas2.nama}
        </h4>
        <p style="font-size: 9.5pt; font-style: italic; color: #475569; margin: 0 0 6pt 0;">
          Instruksi: ${doc.lkpd.aktivitas2.instruksi}
        </p>
        <div style="background-color: #f8fafc; border: 1pt solid #e2e8f0; padding: 8pt; font-size: 9.5pt; color: #0f172a; margin-bottom: 6pt;">
          ${doc.lkpd.aktivitas2.konten.replace(/\n/g, '<br>')}
        </div>
        ${
          doc.lkpd.aktivitas2.kunci
            ? `
          <div style="background-color: #ecfdf5; border: 1pt solid #a7f3d0; padding: 6pt 8pt; border-radius: 3pt;">
            <strong style="color: #065f46; font-size: 9.5pt; display: block; margin-bottom: 2pt;">
              Kunci Jawaban / Rubrik Aktivitas 2:
            </strong>
            <div style="font-family: 'Consolas', monospace; font-size: 9pt; color: #0f172a;">
              ${doc.lkpd.aktivitas2.kunci.replace(/\n/g, '<br>')}
            </div>
          </div>
        `
            : ''
        }
      </div>

      <!-- Aktivitas 3 -->
      <div style="border: 1pt solid #cbd5e1; padding: 10pt; margin-bottom: 12pt; background-color: #ffffff; border-radius: 4pt;">
        <h4 style="margin: 0 0 3pt 0; color: #d97706; font-size: 11pt;">
          ${doc.lkpd.aktivitas3.nama}
        </h4>
        <p style="font-size: 9.5pt; font-style: italic; color: #475569; margin: 0 0 6pt 0;">
          Instruksi: ${doc.lkpd.aktivitas3.instruksi}
        </p>
        <div style="background-color: #f8fafc; border: 1pt solid #e2e8f0; padding: 8pt; font-size: 9.5pt; color: #0f172a;">
          ${doc.lkpd.aktivitas3.konten.replace(/\n/g, '<br>')}
        </div>
      </div>

    </div>
    </body>
    </html>
  `;

  const blob = new Blob(['\ufeff', htmlContent], {
    type: 'application/msword;charset=utf-8'
  });

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Local Storage helpers for offline persistence
 */
const STORAGE_KEY = 'sman1_lampasio_ppm_modules_v1';

const LEGACY_DUMMY_NIPS = new Set([
  '198804152011011004',
  '197510192005022003',
  '198703142010012012',
  '198409122009021003',
  '198501012010011005'
]);

export function getSavedModules(): PpmDocument[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    let migrated = false;
    const updated = parsed.map((doc: PpmDocument) => {
      if (!doc?.metadata) return doc;
      let nextMeta = { ...doc.metadata };
      let docChanged = false;

      if (
        nextMeta.kepalaSekolah === 'Drs. H. Syamsuddin, M.Pd.' ||
        nextMeta.nipKepalaSekolah === '196805121994031008'
      ) {
        nextMeta.kepalaSekolah = 'Amri, S.Pd, M.Pd';
        nextMeta.nipKepalaSekolah = '197212222003121004';
        docChanged = true;
      }

      if (LEGACY_DUMMY_NIPS.has(nextMeta.nipGuru)) {
        nextMeta.guru = 'Guru Mata Pelajaran';
        nextMeta.nipGuru = '-';
        docChanged = true;
      }

      if (docChanged) {
        migrated = true;
        return { ...doc, metadata: nextMeta };
      }
      return doc;
    });
    if (migrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    }
    return updated;
  } catch (e) {
    console.error('Failed to parse saved modules from localStorage', e);
    return [];
  }
}

export function saveModuleToStorage(doc: PpmDocument) {
  try {
    const existing = getSavedModules();
    const index = existing.findIndex((m) => m.id === doc.id);
    if (index >= 0) {
      existing[index] = { ...doc, updatedAt: new Date().toISOString() };
    } else {
      existing.unshift({ ...doc, updatedAt: new Date().toISOString() });
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    return true;
  } catch (e) {
    console.error('Failed to save module to localStorage', e);
    return false;
  }
}

export function deleteModuleFromStorage(id: string) {
  try {
    const existing = getSavedModules();
    const filtered = existing.filter((m) => m.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return true;
  } catch (e) {
    console.error('Failed to delete module from localStorage', e);
    return false;
  }
}
