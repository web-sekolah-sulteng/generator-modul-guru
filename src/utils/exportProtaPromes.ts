import { ProtaPromesPlan, SemesterType } from '../types/ppm';
import { getSchoolLogoDataUri } from './exportDoc';
import { computePromesStats } from './protaPromesUtils';

function escapeHtml(text: string): string {
  return (text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function triggerWordDownload(htmlContent: string, filename: string) {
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

export async function exportProtaToWord(plan: ProtaPromesPlan) {
  const filename = `PROTA_${plan.mataPelajaran.replace(/\s+/g, '_')}_Kelas_${plan.kelas}_SMAN1Lampasio.doc`;
  const logoDataUri = await getSchoolLogoDataUri();

  const ganjilUnits = plan.protaUnits.filter((u) => u.semester === 'Ganjil');
  const genapUnits = plan.protaUnits.filter((u) => u.semester === 'Genap');
  const totalJpGanjil = ganjilUnits.reduce((acc, u) => acc + u.alokasiJp, 0);
  const totalJpGenap = genapUnits.reduce((acc, u) => acc + u.alokasiJp, 0);
  const totalJpSetahun = totalJpGanjil + totalJpGenap;

  const renderRows = (units: typeof plan.protaUnits, semesterLabel: string, totalJp: number) => {
    if (units.length === 0) {
      return `
        <tr>
          <td colspan="6" style="text-align: center; color: #64748b; font-style: italic;">
            Belum ada materi pada ${semesterLabel}.
          </td>
        </tr>
      `;
    }

    const rowsHtml = units
      .map(
        (u, idx) => `
      <tr>
        <td style="text-align: center; font-weight: 600;">${idx + 1}</td>
        <td style="text-align: center; font-family: Consolas, monospace; font-weight: 700; color: #0369a1;">${escapeHtml(u.kodeAtp)}</td>
        <td>
          <strong style="color: #0f172a;">${escapeHtml(u.topik)}</strong>
          <div style="font-size: 9.5pt; color: #334155; margin-top: 2pt;">${escapeHtml(u.tujuanPembelajaran)}</div>
        </td>
        <td style="text-align: center; font-weight: 700;">${u.jumlahPertemuan} TM</td>
        <td style="text-align: center; font-weight: 700; color: #0f172a;">${u.alokasiJp} JP</td>
        <td style="font-size: 9pt; color: #475569;">${escapeHtml(u.keterangan || '-')}</td>
      </tr>
    `
      )
      .join('');

    return `
      <tr>
        <td colspan="6" style="background-color: #e0f2fe; color: #0c4a6e; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5pt;">
          ${semesterLabel}
        </td>
      </tr>
      ${rowsHtml}
      <tr style="background-color: #f8fafc;">
        <td colspan="4" style="text-align: right; font-weight: 700; color: #0f172a;">
          Jumlah Alokasi Waktu ${semesterLabel}
        </td>
        <td style="text-align: center; font-weight: 800; color: #0369a1;">${totalJp} JP</td>
        <td></td>
      </tr>
    `;
  };

  const htmlContent = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta charset="utf-8">
      <title>Program Tahunan - ${escapeHtml(plan.mataPelajaran)}</title>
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
          size: 21.0cm 29.7cm;
          margin: 1.8cm 1.8cm 1.8cm 1.8cm;
          mso-page-orientation: portrait;
        }
        div.Section1 { page: Section1; }
        body {
          font-family: Calibri, 'Segoe UI', Arial, sans-serif;
          font-size: 10.5pt;
          line-height: 1.4;
          color: #0f172a;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 6pt;
          margin-bottom: 10pt;
        }
        th, td {
          border: 1pt solid #94a3b8;
          padding: 5pt 7pt;
          vertical-align: top;
          font-size: 10pt;
        }
        th {
          background-color: #f1f5f9;
          color: #0f172a;
          font-weight: 700;
          text-align: center;
        }
        .no-border td {
          border: none !important;
          padding: 2pt 4pt;
        }
      </style>
    </head>
    <body>
    <div class="Section1">
      <table class="no-border" style="border-bottom: 2.5pt double #0f172a; margin-bottom: 12pt; padding-bottom: 6pt;">
        <tr>
          <td style="width: 75pt; text-align: center; vertical-align: middle;">
            <img src="${logoDataUri}" width="64" height="64" alt="Logo Sekolah" />
          </td>
          <td style="text-align: center; vertical-align: middle;">
            <div style="font-size: 13pt; font-weight: 800; text-transform: uppercase; letter-spacing: 0.6pt;">
              PROGRAM TAHUNAN (PROTA)
            </div>
            <div style="font-size: 11pt; font-weight: 700; color: #0369a1; text-transform: uppercase;">
              ${escapeHtml(plan.satuanPendidikan)}
            </div>
            <div style="font-size: 9.5pt; color: #475569;">
              Kabupaten Tolitoli, Provinsi Sulawesi Tengah &bull; Kurikulum Merdeka
            </div>
          </td>
          <td style="width: 75pt;"></td>
        </tr>
      </table>

      <table class="no-border" style="margin-bottom: 10pt;">
        <tr>
          <td style="width: 22%; font-weight: 700;">Mata Pelajaran</td>
          <td style="width: 28%;">: ${escapeHtml(plan.mataPelajaran)}</td>
          <td style="width: 22%; font-weight: 700;">Tahun Pelajaran</td>
          <td style="width: 28%;">: ${escapeHtml(plan.tahunPelajaran)}</td>
        </tr>
        <tr>
          <td style="font-weight: 700;">Kelas / Fase</td>
          <td>: Kelas ${escapeHtml(plan.kelas)} / Fase ${escapeHtml(plan.fase)}</td>
          <td style="font-weight: 700;">Beban Belajar</td>
          <td>: ${plan.jpPerMinggu} JP / Minggu (1 JP = 45 Menit)</td>
        </tr>
        <tr>
          <td style="font-weight: 700;">Guru Pengampu</td>
          <td>: ${escapeHtml(plan.guru)}</td>
          <td style="font-weight: 700;">Total Alokasi Setahun</td>
          <td>: <strong>${totalJpSetahun} JP</strong></td>
        </tr>
      </table>

      <div style="background-color: #f8fafc; border: 1pt solid #cbd5e1; padding: 7pt 9pt; margin-bottom: 10pt;">
        <strong style="color: #0369a1; font-size: 10pt; display: block; margin-bottom: 2pt;">
          CAPAIAN PEMBELAJARAN (CP) FASE ${escapeHtml(plan.fase)}:
        </strong>
        <div style="font-size: 9.5pt; color: #1e293b; text-align: justify;">
          ${escapeHtml(plan.capaianPembelajaran)}
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th style="width: 6%;">No</th>
            <th style="width: 10%;">Kode ATP</th>
            <th style="width: 48%;">Topik / Materi Pokok &amp; Tujuan Pembelajaran</th>
            <th style="width: 10%;">Tatap Muka</th>
            <th style="width: 10%;">Alokasi Waktu</th>
            <th style="width: 16%;">Keterangan / Kaitan PPM</th>
          </tr>
        </thead>
        <tbody>
          ${renderRows(ganjilUnits, 'Semester Ganjil (Juli – Desember)', totalJpGanjil)}
          ${renderRows(genapUnits, 'Semester Genap (Januari – Juni)', totalJpGenap)}
          <tr style="background-color: #e2e8f0;">
            <td colspan="4" style="text-align: right; font-weight: 800; color: #0f172a;">
              TOTAL ALOKASI WAKTU PROGRAM TAHUNAN (GANJIL + GENAP)
            </td>
            <td style="text-align: center; font-weight: 800; color: #0f172a;">${totalJpSetahun} JP</td>
            <td style="text-align: center; font-weight: 700;">${plan.protaUnits.length} Unit Materi</td>
          </tr>
        </tbody>
      </table>

      <table class="no-border" style="margin-top: 24pt;">
        <tr>
          <td style="width: 50%; text-align: center;">
            Mengetahui,<br>
            <strong>Kepala ${escapeHtml(plan.satuanPendidikan)}</strong>
            <br><br><br><br><br>
            <strong style="text-decoration: underline;">${escapeHtml(plan.kepalaSekolah)}</strong><br>
            <span style="font-family: Consolas, monospace; font-size: 9.5pt;">NIP. ${escapeHtml(plan.nipKepalaSekolah)}</span>
          </td>
          <td style="width: 50%; text-align: center;">
            ${escapeHtml(plan.kota)}, ${escapeHtml(plan.tanggalDokumen)}<br>
            <strong>Guru Mata Pelajaran</strong>
            <br><br><br><br><br>
            <strong style="text-decoration: underline;">${escapeHtml(plan.guru)}</strong><br>
            <span style="font-family: Consolas, monospace; font-size: 9.5pt;">NIP. ${escapeHtml(plan.nipGuru)}</span>
          </td>
        </tr>
      </table>
    </div>
    </body>
    </html>
  `;

  triggerWordDownload(htmlContent, filename);
}

export async function exportPromesToWord(plan: ProtaPromesPlan, semester: SemesterType) {
  const filename = `PROMES_${semester}_${plan.mataPelajaran.replace(/\s+/g, '_')}_Kelas_${plan.kelas}_SMAN1Lampasio.doc`;
  const logoDataUri = await getSchoolLogoDataUri();

  const calendar =
    semester === 'Ganjil' ? plan.promesGanjilCalendar : plan.promesGenapCalendar;
  const schedules = plan.promesSchedules.filter((s) => s.semester === semester);
  const stats = computePromesStats(calendar, plan.promesSchedules, semester, plan.jpPerMinggu);

  const monthHeaderCells = calendar
    .map(
      (block) =>
        `<th colspan="${block.totalWeeks}" style="background-color: #e0f2fe; color: #0c4a6e;">${escapeHtml(block.monthLabel)}</th>`
    )
    .join('');

  const weekHeaderCells = calendar
    .map((block) => {
      const blockedMap = new Map(block.ineffectiveWeeks.map((iw) => [iw.week, iw]));
      let cells = '';
      for (let w = 1; w <= block.totalWeeks; w++) {
        const iw = blockedMap.get(w);
        cells += `<th style="width: 20pt; font-size: 8.5pt; ${
          iw ? 'background-color: #fef3c7; color: #92400e;' : 'background-color: #f8fafc;'
        }">${w}</th>`;
      }
      return cells;
    })
    .join('');

  const scheduleRows = schedules
    .map((sched, idx) => {
      const weekCells = calendar
        .map((block) => {
          const blockedMap = new Map(block.ineffectiveWeeks.map((iw) => [iw.week, iw]));
          let cells = '';
          for (let w = 1; w <= block.totalWeeks; w++) {
            const iw = blockedMap.get(w);
            const slotKey = `${block.monthKey}-P${w}`;
            const jp = sched.weekAllocations[slotKey] || 0;
            if (iw) {
              cells += `<td style="text-align: center; font-size: 7pt; font-weight: 700; background-color: #fef3c7; color: #92400e;">${escapeHtml(iw.shortCode)}</td>`;
            } else if (jp > 0) {
              cells += `<td style="text-align: center; font-size: 8.5pt; font-weight: 800; background-color: #dcfce7; color: #166534;">${jp}</td>`;
            } else {
              cells += `<td style="text-align: center;"></td>`;
            }
          }
          return cells;
        })
        .join('');

      return `
        <tr>
          <td style="text-align: center; font-weight: 600;">${idx + 1}</td>
          <td style="text-align: center; font-family: Consolas, monospace; font-weight: 700; color: #0369a1;">${escapeHtml(sched.kodeAtp)}</td>
          <td>
            <strong style="color: #0f172a;">${escapeHtml(sched.topik)}</strong>
            <div style="font-size: 8.5pt; color: #475569; margin-top: 2pt;">${escapeHtml(sched.tujuanPembelajaran)}</div>
          </td>
          <td style="text-align: center; font-weight: 700;">${sched.alokasiJp}</td>
          ${weekCells}
        </tr>
      `;
    })
    .join('');

  const ineffectiveList = calendar
    .flatMap((b) =>
      b.ineffectiveWeeks.map((iw) => `${b.monthLabel} Pekan ${iw.week} (${iw.shortCode}: ${iw.reason})`)
    )
    .join(' &bull; ');

  const htmlContent = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta charset="utf-8">
      <title>Program Semester ${semester} - ${escapeHtml(plan.mataPelajaran)}</title>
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
          size: 29.7cm 21.0cm;
          margin: 1.4cm 1.4cm 1.4cm 1.4cm;
          mso-page-orientation: landscape;
        }
        div.Section1 { page: Section1; }
        body {
          font-family: Calibri, 'Segoe UI', Arial, sans-serif;
          font-size: 9.5pt;
          line-height: 1.35;
          color: #0f172a;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 5pt;
          margin-bottom: 8pt;
        }
        th, td {
          border: 1pt solid #94a3b8;
          padding: 4pt 5pt;
          vertical-align: middle;
          font-size: 9pt;
        }
        th {
          background-color: #f1f5f9;
          color: #0f172a;
          font-weight: 700;
          text-align: center;
        }
        .no-border td {
          border: none !important;
          padding: 2pt 4pt;
        }
      </style>
    </head>
    <body>
    <div class="Section1">
      <table class="no-border" style="border-bottom: 2.5pt double #0f172a; margin-bottom: 8pt;">
        <tr>
          <td style="width: 65pt; text-align: center;">
            <img src="${logoDataUri}" width="54" height="54" alt="Logo Sekolah" />
          </td>
          <td style="text-align: center;">
            <div style="font-size: 12.5pt; font-weight: 800; text-transform: uppercase;">
              PROGRAM SEMESTER (PROMES) &mdash; SEMESTER ${semester.toUpperCase()}
            </div>
            <div style="font-size: 10.5pt; font-weight: 700; color: #0369a1; text-transform: uppercase;">
              ${escapeHtml(plan.satuanPendidikan)} &bull; Tahun Pelajaran ${escapeHtml(plan.tahunPelajaran)}
            </div>
          </td>
          <td style="width: 65pt;"></td>
        </tr>
      </table>

      <table class="no-border" style="margin-bottom: 6pt;">
        <tr>
          <td style="width: 16%; font-weight: 700;">Mata Pelajaran</td>
          <td style="width: 34%;">: ${escapeHtml(plan.mataPelajaran)} (Kelas ${escapeHtml(plan.kelas)} / Fase ${escapeHtml(plan.fase)})</td>
          <td style="width: 18%; font-weight: 700;">Pekan Efektif</td>
          <td style="width: 32%;">: ${stats.effectiveWeeks} Pekan (${stats.effectiveHours} JP Efektif @ ${plan.jpPerMinggu} JP/minggu)</td>
        </tr>
        <tr>
          <td style="font-weight: 700;">Guru Pengampu</td>
          <td>: ${escapeHtml(plan.guru)} (NIP. ${escapeHtml(plan.nipGuru)})</td>
          <td style="font-weight: 700;">Terjadwal / Target</td>
          <td>: ${stats.mappedWeekJp} JP Terjadwal dari ${stats.plannedUnitJp} JP Materi</td>
        </tr>
      </table>

      <table>
        <thead>
          <tr>
            <th rowspan="2" style="width: 4%;">No</th>
            <th rowspan="2" style="width: 7%;">ATP</th>
            <th rowspan="2" style="width: 30%;">Topik / Tujuan Pembelajaran</th>
            <th rowspan="2" style="width: 5%;">JP</th>
            ${monthHeaderCells}
          </tr>
          <tr>
            ${weekHeaderCells}
          </tr>
        </thead>
        <tbody>
          ${scheduleRows}
          <tr style="background-color: #f8fafc;">
            <td colspan="3" style="text-align: right; font-weight: 800;">Jumlah Jam Pelajaran Semester ${semester}</td>
            <td style="text-align: center; font-weight: 800; color: #0369a1;">${stats.plannedUnitJp}</td>
            <td colspan="${stats.totalWeeks}" style="font-size: 8.5pt; color: #334155;">
              Keterangan Pekan Tidak Efektif: ${ineffectiveList || '-'}
            </td>
          </tr>
        </tbody>
      </table>

      <table class="no-border" style="margin-top: 16pt;">
        <tr>
          <td style="width: 50%; text-align: center;">
            Mengetahui,<br>
            <strong>Kepala ${escapeHtml(plan.satuanPendidikan)}</strong>
            <br><br><br><br>
            <strong style="text-decoration: underline;">${escapeHtml(plan.kepalaSekolah)}</strong><br>
            <span style="font-family: Consolas, monospace; font-size: 9pt;">NIP. ${escapeHtml(plan.nipKepalaSekolah)}</span>
          </td>
          <td style="width: 50%; text-align: center;">
            ${escapeHtml(plan.kota)}, ${escapeHtml(plan.tanggalDokumen)}<br>
            <strong>Guru Mata Pelajaran</strong>
            <br><br><br><br>
            <strong style="text-decoration: underline;">${escapeHtml(plan.guru)}</strong><br>
            <span style="font-family: Consolas, monospace; font-size: 9pt;">NIP. ${escapeHtml(plan.nipGuru)}</span>
          </td>
        </tr>
      </table>
    </div>
    </body>
    </html>
  `;

  triggerWordDownload(htmlContent, filename);
}
