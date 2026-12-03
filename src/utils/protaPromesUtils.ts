import {
  PpmDocument,
  PromesCalendarBlock,
  PromesUnitSchedule,
  ProtaPromesPlan,
  ProtaUnitItem,
  SemesterType
} from '../types/ppm';
import { SMA_SUBJECTS } from '../data/subjectMetadata';

const STORAGE_KEY = 'sman1_lampasio_prota_promes_v1';

export function buildPlanKey(mataPelajaran: string, kelas: string, tahunPelajaran: string): string {
  return `${mataPelajaran.trim()}__${kelas.trim()}__${tahunPelajaran.trim()}`;
}

export function normalizeSemester(semester?: string): SemesterType {
  if (semester && semester.toLowerCase().includes('genap')) {
    return 'Genap';
  }
  return 'Ganjil';
}

export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseJpFromAlokasi(
  alokasiWaktu: string,
  pengalamanCount = 3,
  fallbackJp = 6
): { jp: number; tm: number } {
  const raw = alokasiWaktu || '';
  const jpMatch = raw.match(/(\d+)\s*JP\b/i);
  const minuteMultMatch = raw.match(/(\d+)\s*x\s*45\s*Menit/i);
  const totalMinutesMatch = raw.match(/=\s*(\d+)\s*Menit/i);
  const tmMatch = raw.match(/(\d+)\s*x\s*(?:Tatap\s*Muka|Pertemuan|TM)/i);

  const tm = tmMatch ? Math.max(1, parseInt(tmMatch[1], 10)) : Math.max(1, pengalamanCount || 3);

  if (jpMatch) {
    return { jp: Math.max(1, parseInt(jpMatch[1], 10)), tm };
  }
  if (minuteMultMatch) {
    return { jp: Math.max(1, parseInt(minuteMultMatch[1], 10)), tm };
  }
  if (totalMinutesMatch) {
    const mins = parseInt(totalMinutesMatch[1], 10);
    return { jp: Math.max(1, Math.round(mins / 45)), tm };
  }
  return { jp: fallbackJp, tm };
}

export function getDefaultJpPerMinggu(mataPelajaran: string): number {
  const lower = mataPelajaran.toLowerCase();
  if (lower.includes('matematika') || lower.includes('bahasa indonesia')) return 4;
  if (
    lower.includes('kimia') ||
    lower.includes('fisika') ||
    lower.includes('biologi') ||
    lower.includes('ekonomi') ||
    lower.includes('geografi') ||
    lower.includes('sosiologi') ||
    lower.includes('bahasa inggris')
  ) {
    return 3;
  }
  if (lower.includes('informatika')) return 3;
  return 2;
}

export function createDefaultCalendar(semester: SemesterType): PromesCalendarBlock[] {
  if (semester === 'Ganjil') {
    return [
      {
        monthKey: 'Jul',
        monthLabel: 'Juli',
        totalWeeks: 4,
        ineffectiveWeeks: [
          { week: 1, reason: 'Libur Kenaikan Kelas', shortCode: 'LB' },
          { week: 2, reason: 'MPLS & Pengenalan Lingkungan Sekolah', shortCode: 'MPLS' }
        ]
      },
      {
        monthKey: 'Agu',
        monthLabel: 'Agustus',
        totalWeeks: 4,
        ineffectiveWeeks: []
      },
      {
        monthKey: 'Sep',
        monthLabel: 'September',
        totalWeeks: 4,
        ineffectiveWeeks: [
          { week: 4, reason: 'Sumatif Tengah Semester (STS) Ganjil', shortCode: 'STS' }
        ]
      },
      {
        monthKey: 'Okt',
        monthLabel: 'Oktober',
        totalWeeks: 5,
        ineffectiveWeeks: [
          { week: 5, reason: 'Projek Penguatan Profil Pelajar Pancasila (P5)', shortCode: 'P5' }
        ]
      },
      {
        monthKey: 'Nov',
        monthLabel: 'November',
        totalWeeks: 4,
        ineffectiveWeeks: []
      },
      {
        monthKey: 'Des',
        monthLabel: 'Desember',
        totalWeeks: 4,
        ineffectiveWeeks: [
          { week: 1, reason: 'Sumatif Akhir Semester (SAS) Ganjil', shortCode: 'SAS' },
          { week: 2, reason: 'Remedial, Pengolahan Nilai & Classmeeting', shortCode: 'REM' },
          { week: 3, reason: 'Pembagian Rapor Semester Ganjil', shortCode: 'RPR' },
          { week: 4, reason: 'Libur Akhir Semester Ganjil', shortCode: 'LB' }
        ]
      }
    ];
  }

  return [
    {
      monthKey: 'Jan',
      monthLabel: 'Januari',
      totalWeeks: 4,
      ineffectiveWeeks: []
    },
    {
      monthKey: 'Feb',
      monthLabel: 'Februari',
      totalWeeks: 4,
      ineffectiveWeeks: []
    },
    {
      monthKey: 'Mar',
      monthLabel: 'Maret',
      totalWeeks: 4,
      ineffectiveWeeks: [
        { week: 3, reason: 'Sumatif Tengah Semester (STS) Genap', shortCode: 'STS' },
        { week: 4, reason: 'Kegiatan Amaliyah / Libur Awal Puasa', shortCode: 'KAG' }
      ]
    },
    {
      monthKey: 'Apr',
      monthLabel: 'April',
      totalWeeks: 5,
      ineffectiveWeeks: [
        { week: 1, reason: 'Libur Hari Raya / Cuti Bersama', shortCode: 'LB' },
        { week: 5, reason: 'Projek Penguatan Profil Pelajar Pancasila (P5)', shortCode: 'P5' }
      ]
    },
    {
      monthKey: 'Mei',
      monthLabel: 'Mei',
      totalWeeks: 4,
      ineffectiveWeeks: []
    },
    {
      monthKey: 'Jun',
      monthLabel: 'Juni',
      totalWeeks: 4,
      ineffectiveWeeks: [
        { week: 1, reason: 'Sumatif Akhir Tahun (SAT / PAT)', shortCode: 'SAT' },
        { week: 2, reason: 'Remedial & Pengolahan Nilai Rapor', shortCode: 'REM' },
        { week: 3, reason: 'Pembagian Rapor Kenaikan Kelas', shortCode: 'RPR' },
        { week: 4, reason: 'Libur Kenaikan Kelas', shortCode: 'LB' }
      ]
    }
  ];
}

export function getEffectiveWeekSlots(calendar: PromesCalendarBlock[]): string[] {
  const slots: string[] = [];
  for (const block of calendar) {
    const blocked = new Set(block.ineffectiveWeeks.map((w) => w.week));
    for (let w = 1; w <= block.totalWeeks; w++) {
      if (!blocked.has(w)) {
        slots.push(`${block.monthKey}-P${w}`);
      }
    }
  }
  return slots;
}

export function distributeSemesterWeeks(
  units: ProtaUnitItem[],
  calendar: PromesCalendarBlock[],
  jpPerMinggu: number
): Record<string, Record<string, number>> {
  const slots = getEffectiveWeekSlots(calendar);
  const result: Record<string, Record<string, number>> = {};
  if (slots.length === 0 || units.length === 0) return result;

  const slotRemainingCapacity = new Map<string, number>();
  slots.forEach((slot) => slotRemainingCapacity.set(slot, Math.max(1, jpPerMinggu)));

  let slotCursor = 0;

  for (const unit of units) {
    let remainingJp = Math.max(1, unit.alokasiJp);
    const allocations: Record<string, number> = {};

    let safety = 0;
    while (remainingJp > 0 && slotCursor < slots.length && safety < slots.length * 2) {
      safety++;
      const slot = slots[slotCursor];
      const cap = slotRemainingCapacity.get(slot) ?? 0;

      if (cap <= 0) {
        slotCursor++;
        continue;
      }

      const assigned = Math.min(remainingJp, cap);
      allocations[slot] = (allocations[slot] || 0) + assigned;
      remainingJp -= assigned;
      slotRemainingCapacity.set(slot, cap - assigned);

      if (cap - assigned <= 0) {
        slotCursor++;
      }
    }

    // If units exceed standard capacity across remaining weeks, append to last effective week cleanly
    if (remainingJp > 0 && slots.length > 0) {
      const lastSlot = slots[slots.length - 1];
      allocations[lastSlot] = (allocations[lastSlot] || 0) + remainingJp;
    }

    result[unit.id] = allocations;
  }

  return result;
}

export function computePromesStats(
  calendar: PromesCalendarBlock[],
  schedules: PromesUnitSchedule[],
  semester: SemesterType,
  jpPerMinggu: number
) {
  let totalWeeks = 0;
  let ineffectiveCount = 0;

  for (const block of calendar) {
    totalWeeks += block.totalWeeks;
    ineffectiveCount += block.ineffectiveWeeks.length;
  }

  const effectiveWeeks = Math.max(0, totalWeeks - ineffectiveCount);
  const effectiveHours = effectiveWeeks * jpPerMinggu;

  const semesterSchedules = schedules.filter((s) => s.semester === semester);
  const plannedUnitJp = semesterSchedules.reduce((acc, s) => acc + (s.alokasiJp || 0), 0);
  const mappedWeekJp = semesterSchedules.reduce((acc, s) => {
    const sum = Object.values(s.weekAllocations || {}).reduce((a, b) => a + b, 0);
    return acc + sum;
  }, 0);

  return {
    totalWeeks,
    ineffectiveCount,
    effectiveWeeks,
    effectiveHours,
    plannedUnitJp,
    mappedWeekJp
  };
}

function makeKodeAtp(kelas: string, index: number): string {
  const numKelas = kelas === 'X' ? '10' : kelas === 'XI' ? '11' : kelas === 'XII' ? '12' : '11';
  return `${numKelas}.${index}`;
}

function matchModuleForTopic(
  topic: string,
  subjectModules: PpmDocument[]
): PpmDocument | undefined {
  const normTopic = normalizeText(topic);
  if (!normTopic) return undefined;

  return subjectModules.find((mod) => {
    const modTopic = normalizeText(mod.desainPembelajaran.topikPembelajaran);
    return modTopic === normTopic || modTopic.includes(normTopic) || normTopic.includes(modTopic);
  });
}

function generateDefaultTpForTopic(subjectName: string, topic: string, index: number): string {
  const verbs = [
    'mengidentifikasi konsep esensial serta menerapkan pemahaman awal terkait',
    'menganalisis struktur, prinsip kerja, dan keterkaitan fenomena nyata pada materi',
    'mengevaluasi permasalahan kontekstual dan merancang solusi kolaboratif mengenai',
    'mengomunikasikan hasil investigasi dan karya pemecahan masalah berbasis topik',
    'merefleksikan nilai kebermaknaan serta penerapan lanjutan pada topik'
  ];
  const verb = verbs[index % verbs.length];
  return `Murid mampu ${verb} ${topic} dalam konteks pembelajaran ${subjectName} di SMA Negeri 1 Lampasio.`;
}

function syncSchedulesWithProta(
  protaUnits: ProtaUnitItem[],
  existingSchedules: PromesUnitSchedule[],
  ganjilCalendar: PromesCalendarBlock[],
  genapCalendar: PromesCalendarBlock[],
  jpPerMinggu: number
): PromesUnitSchedule[] {
  const existingMap = new Map(existingSchedules.map((s) => [s.unitId, s]));

  const ganjilUnits = protaUnits.filter((u) => u.semester === 'Ganjil');
  const genapUnits = protaUnits.filter((u) => u.semester === 'Genap');

  const autoGanjil = distributeSemesterWeeks(ganjilUnits, ganjilCalendar, jpPerMinggu);
  const autoGenap = distributeSemesterWeeks(genapUnits, genapCalendar, jpPerMinggu);

  return protaUnits.map((unit) => {
    const prev = existingMap.get(unit.id);
    const sameSemester = prev && prev.semester === unit.semester;
    const prevAllocationCount = prev ? Object.keys(prev.weekAllocations || {}).length : 0;

    let weekAllocations: Record<string, number>;
    if (sameSemester && prevAllocationCount > 0) {
      weekAllocations = { ...prev.weekAllocations };
    } else {
      weekAllocations =
        unit.semester === 'Ganjil'
          ? { ...(autoGanjil[unit.id] || {}) }
          : { ...(autoGenap[unit.id] || {}) };
    }

    return {
      unitId: unit.id,
      semester: unit.semester,
      kodeAtp: unit.kodeAtp,
      topik: unit.topik,
      tujuanPembelajaran: unit.tujuanPembelajaran,
      alokasiJp: unit.alokasiJp,
      linkedModuleId: unit.linkedModuleId,
      weekAllocations
    };
  });
}

export function buildAlignedProtaPromes(
  activeDoc: PpmDocument,
  allModules: PpmDocument[],
  savedPlan?: ProtaPromesPlan | null
): ProtaPromesPlan {
  const { mataPelajaran, kelas, fase, tahunPelajaran } = activeDoc.metadata;
  const planKey = buildPlanKey(mataPelajaran, kelas, tahunPelajaran);
  const subjectInfo = SMA_SUBJECTS.find(
    (s) => s.name.toLowerCase() === mataPelajaran.toLowerCase()
  );

  // Filter modules for the same subject (prefer matching class first, then subject)
  const subjectModules = allModules.filter(
    (m) => m.metadata.mataPelajaran.toLowerCase() === mataPelajaran.toLowerCase()
  );

  const ganjilCalendar = savedPlan?.promesGanjilCalendar?.length
    ? savedPlan.promesGanjilCalendar
    : createDefaultCalendar('Ganjil');
  const genapCalendar = savedPlan?.promesGenapCalendar?.length
    ? savedPlan.promesGenapCalendar
    : createDefaultCalendar('Genap');
  const jpPerMinggu = savedPlan?.jpPerMinggu || getDefaultJpPerMinggu(mataPelajaran);

  if (savedPlan && savedPlan.protaUnits.length > 0) {
    // Refresh links & ensure activeDoc is synced
    const activeSemester = normalizeSemester(activeDoc.metadata.semester);
    const activeParsed = parseJpFromAlokasi(
      activeDoc.metadata.alokasiWaktu,
      activeDoc.pengalamanBelajar?.length || 3,
      jpPerMinggu * 2
    );

    let activeFound = false;
    const updatedUnits: ProtaUnitItem[] = savedPlan.protaUnits.map((unit) => {
      const isDirectlyLinked = unit.linkedModuleId === activeDoc.id;
      const isTopicMatched =
        normalizeText(unit.topik) === normalizeText(activeDoc.desainPembelajaran.topikPembelajaran);

      if (isDirectlyLinked || isTopicMatched) {
        activeFound = true;
        return {
          ...unit,
          topik: activeDoc.desainPembelajaran.topikPembelajaran,
          tujuanPembelajaran: activeDoc.desainPembelajaran.tujuanPembelajaran,
          semester: activeSemester,
          alokasiJp: Math.max(unit.alokasiJp, activeParsed.jp),
          jumlahPertemuan: Math.max(unit.jumlahPertemuan, activeParsed.tm),
          linkedModuleId: activeDoc.id
        };
      }

      const matched = matchModuleForTopic(unit.topik, subjectModules);
      return {
        ...unit,
        linkedModuleId: matched ? matched.id : undefined
      };
    });

    if (!activeFound) {
      const nextIndex = updatedUnits.length + 1;
      updatedUnits.unshift({
        id: `unit-${activeDoc.id}`,
        semester: activeSemester,
        kodeAtp: makeKodeAtp(kelas, nextIndex),
        topik: activeDoc.desainPembelajaran.topikPembelajaran,
        tujuanPembelajaran: activeDoc.desainPembelajaran.tujuanPembelajaran,
        alokasiJp: activeParsed.jp,
        jumlahPertemuan: activeParsed.tm,
        keterangan: 'Sinkron dari Modul PPM Aktif',
        linkedModuleId: activeDoc.id
      });
    }

    const syncedSchedules = syncSchedulesWithProta(
      updatedUnits,
      savedPlan.promesSchedules,
      ganjilCalendar,
      genapCalendar,
      jpPerMinggu
    );

    return {
      ...savedPlan,
      planKey,
      mataPelajaran,
      kelas,
      fase,
      tahunPelajaran,
      satuanPendidikan: activeDoc.metadata.satuanPendidikan,
      guru: activeDoc.metadata.guru,
      nipGuru: activeDoc.metadata.nipGuru,
      kepalaSekolah: activeDoc.metadata.kepalaSekolah,
      nipKepalaSekolah: activeDoc.metadata.nipKepalaSekolah,
      kota: activeDoc.metadata.kota,
      tanggalDokumen: activeDoc.metadata.tanggalDokumen,
      capaianPembelajaran: activeDoc.desainPembelajaran.capaianPembelajaran,
      jpPerMinggu,
      protaUnits: updatedUnits,
      promesGanjilCalendar: ganjilCalendar,
      promesGenapCalendar: genapCalendar,
      promesSchedules: syncedSchedules,
      updatedAt: new Date().toISOString()
    };
  }

  // Fresh generation from activeDoc + subjectModules + SMA_SUBJECTS catalog
  const activeSemester = normalizeSemester(activeDoc.metadata.semester);
  const activeParsed = parseJpFromAlokasi(
    activeDoc.metadata.alokasiWaktu,
    activeDoc.pengalamanBelajar?.length || 3,
    jpPerMinggu * 2
  );

  const unitsSeed: {
    semester: SemesterType;
    topik: string;
    tp: string;
    jp: number;
    tm: number;
    linkedModuleId?: string;
    keterangan: string;
  }[] = [];

  const addedTopics = new Set<string>();

  // 1. Add activeDoc first
  addedTopics.add(normalizeText(activeDoc.desainPembelajaran.topikPembelajaran));
  unitsSeed.push({
    semester: activeSemester,
    topik: activeDoc.desainPembelajaran.topikPembelajaran,
    tp: activeDoc.desainPembelajaran.tujuanPembelajaran,
    jp: activeParsed.jp,
    tm: activeParsed.tm,
    linkedModuleId: activeDoc.id,
    keterangan: 'Terhubung Modul PPM'
  });

  // 2. Add any other saved/preloaded modules for the same subject & class
  for (const mod of subjectModules) {
    if (mod.id === activeDoc.id) continue;
    const norm = normalizeText(mod.desainPembelajaran.topikPembelajaran);
    if (addedTopics.has(norm)) continue;
    addedTopics.add(norm);
    const parsed = parseJpFromAlokasi(
      mod.metadata.alokasiWaktu,
      mod.pengalamanBelajar?.length || 3,
      jpPerMinggu * 2
    );
    unitsSeed.push({
      semester: normalizeSemester(mod.metadata.semester),
      topik: mod.desainPembelajaran.topikPembelajaran,
      tp: mod.desainPembelajaran.tujuanPembelajaran,
      jp: parsed.jp,
      tm: parsed.tm,
      linkedModuleId: mod.id,
      keterangan: 'Terhubung Modul PPM'
    });
  }

  // 3. Fill remaining units from SMA_SUBJECTS catalog (balanced across Ganjil & Genap)
  const catalogTopics = subjectInfo?.suggestedTopics || [];
  let ganjilCount = unitsSeed.filter((u) => u.semester === 'Ganjil').length;
  let genapCount = unitsSeed.filter((u) => u.semester === 'Genap').length;

  catalogTopics.forEach((topic, idx) => {
    const norm = normalizeText(topic);
    if (addedTopics.has(norm)) return;
    addedTopics.add(norm);

    const targetSemester: SemesterType = ganjilCount <= genapCount ? 'Ganjil' : 'Genap';
    if (targetSemester === 'Ganjil') ganjilCount++;
    else genapCount++;

    const defaultJp = jpPerMinggu * 3; // e.g., 3 weeks per topic
    const matched = matchModuleForTopic(topic, subjectModules);

    unitsSeed.push({
      semester: targetSemester,
      topik: topic,
      tp: matched
        ? matched.desainPembelajaran.tujuanPembelajaran
        : generateDefaultTpForTopic(mataPelajaran, topic, idx),
      jp: matched
        ? parseJpFromAlokasi(matched.metadata.alokasiWaktu, matched.pengalamanBelajar?.length, defaultJp).jp
        : defaultJp,
      tm: matched ? matched.pengalamanBelajar?.length || 3 : 3,
      linkedModuleId: matched?.id,
      keterangan: matched ? 'Terhubung Modul PPM' : 'Rencana ATP Kurikulum Merdeka'
    });
  });

  // Ensure both semesters have at least 3 units for a complete 1-year Prota
  const ganjilUnitsNow = unitsSeed.filter((u) => u.semester === 'Ganjil');
  const genapUnitsNow = unitsSeed.filter((u) => u.semester === 'Genap');

  if (genapUnitsNow.length < 2) {
    unitsSeed.push({
      semester: 'Genap',
      topik: `Proyek Kontekstual & Pendalaman ${mataPelajaran} Berbasis Kearifan Lokal Tolitoli`,
      tp: `Murid mampu merancang dan mempresentasikan proyek terapan ${mataPelajaran} yang relevan dengan potensi lokal Kabupaten Tolitoli.`,
      jp: jpPerMinggu * 3,
      tm: 3,
      keterangan: 'Penguatan Profil Lulusan & Proyek Terapan'
    });
  }
  if (ganjilUnitsNow.length < 2) {
    unitsSeed.push({
      semester: 'Ganjil',
      topik: `Penguatan Konsep Dasar & Literasi ${mataPelajaran}`,
      tp: `Murid mampu menguasai konsep fondasional ${mataPelajaran} melalui pendekatan Deep Learning dan studi kasus kontekstual.`,
      jp: jpPerMinggu * 3,
      tm: 3,
      keterangan: 'Rencana ATP Semester Ganjil'
    });
  }

  // Sort Ganjil first, then Genap
  const sortedSeeds = [
    ...unitsSeed.filter((u) => u.semester === 'Ganjil'),
    ...unitsSeed.filter((u) => u.semester === 'Genap')
  ];

  const protaUnits: ProtaUnitItem[] = sortedSeeds.map((item, idx) => ({
    id: `prota-${idx + 1}-${Date.now().toString(36)}`,
    semester: item.semester,
    kodeAtp: makeKodeAtp(kelas, idx + 1),
    topik: item.topik,
    tujuanPembelajaran: item.tp,
    alokasiJp: item.jp,
    jumlahPertemuan: item.tm,
    keterangan: item.keterangan,
    linkedModuleId: item.linkedModuleId
  }));

  const promesSchedules = syncSchedulesWithProta(
    protaUnits,
    [],
    ganjilCalendar,
    genapCalendar,
    jpPerMinggu
  );

  return {
    planKey,
    mataPelajaran,
    kelas,
    fase,
    tahunPelajaran,
    satuanPendidikan: activeDoc.metadata.satuanPendidikan,
    guru: activeDoc.metadata.guru,
    nipGuru: activeDoc.metadata.nipGuru,
    kepalaSekolah: activeDoc.metadata.kepalaSekolah,
    nipKepalaSekolah: activeDoc.metadata.nipKepalaSekolah,
    kota: activeDoc.metadata.kota,
    tanggalDokumen: activeDoc.metadata.tanggalDokumen,
    capaianPembelajaran: activeDoc.desainPembelajaran.capaianPembelajaran,
    jpPerMinggu,
    protaUnits,
    promesGanjilCalendar: ganjilCalendar,
    promesGenapCalendar: genapCalendar,
    promesSchedules,
    updatedAt: new Date().toISOString()
  };
}

export function resyncSchedulesAfterProtaEdit(plan: ProtaPromesPlan): ProtaPromesPlan {
  const synced = syncSchedulesWithProta(
    plan.protaUnits,
    plan.promesSchedules,
    plan.promesGanjilCalendar,
    plan.promesGenapCalendar,
    plan.jpPerMinggu
  );
  return {
    ...plan,
    promesSchedules: synced,
    updatedAt: new Date().toISOString()
  };
}

export function redistributeAllWeeksForSemester(
  plan: ProtaPromesPlan,
  semester: SemesterType
): ProtaPromesPlan {
  const calendar =
    semester === 'Ganjil' ? plan.promesGanjilCalendar : plan.promesGenapCalendar;
  const semesterUnits = plan.protaUnits.filter((u) => u.semester === semester);
  const distributed = distributeSemesterWeeks(semesterUnits, calendar, plan.jpPerMinggu);

  const nextSchedules = plan.promesSchedules.map((sched) => {
    if (sched.semester !== semester) return sched;
    return {
      ...sched,
      weekAllocations: { ...(distributed[sched.unitId] || {}) }
    };
  });

  return {
    ...plan,
    promesSchedules: nextSchedules,
    updatedAt: new Date().toISOString()
  };
}

function getAllSavedPlansMap(): Record<string, ProtaPromesPlan> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};

    let migrated = false;
    Object.keys(parsed).forEach((k) => {
      const p = parsed[k] as ProtaPromesPlan;
      if (
        p &&
        (p.kepalaSekolah === 'Drs. H. Syamsuddin, M.Pd.' ||
          p.nipKepalaSekolah === '196805121994031008')
      ) {
        p.kepalaSekolah = 'Amri, S.Pd, M.Pd';
        p.nipKepalaSekolah = '197212222003121004';
        migrated = true;
      }
    });

    if (migrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    }
    return parsed;
  } catch {
    return {};
  }
}

export function loadProtaPromesPlan(
  mataPelajaran: string,
  kelas: string,
  tahunPelajaran: string
): ProtaPromesPlan | null {
  const key = buildPlanKey(mataPelajaran, kelas, tahunPelajaran);
  const map = getAllSavedPlansMap();
  return map[key] || null;
}

export function saveProtaPromesPlan(plan: ProtaPromesPlan): void {
  try {
    const map = getAllSavedPlansMap();
    map[plan.planKey] = {
      ...plan,
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch (e) {
    console.error('Gagal menyimpan Prota & Promes:', e);
  }
}

export function clearProtaPromesPlan(planKey: string): void {
  try {
    const map = getAllSavedPlansMap();
    delete map[planKey];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch (e) {
    console.error('Gagal mereset Prota & Promes:', e);
  }
}
