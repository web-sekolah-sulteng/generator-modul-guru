import { TeacherProfile, PpmDocument } from '../types/ppm';

export const DEFAULT_PRINCIPAL_NAME = 'Amri, S.Pd, M.Pd';
export const DEFAULT_PRINCIPAL_NIP = '197212222003121004';

export const DEFAULT_TEACHER_PROFILES: TeacherProfile[] = [
  {
    id: 'guru-hamdani-spd',
    nama: 'Hamdani, S.Pd.',
    nip: '198804152011011004',
    mataPelajaran: 'Bahasa Inggris',
    satuanPendidikan: 'SMA Negeri 1 Lampasio',
    kepalaSekolah: 'Amri, S.Pd, M.Pd',
    nipKepalaSekolah: '197212222003121004',
    kota: 'Lampasio',
    isDefault: true
  },
  {
    id: 'guru-hamdani-se',
    nama: 'Hamdani, S.E.',
    nip: '198506122010011012',
    mataPelajaran: 'Ekonomi',
    satuanPendidikan: 'SMA Negeri 1 Lampasio',
    kepalaSekolah: 'Amri, S.Pd, M.Pd',
    nipKepalaSekolah: '197212222003121004',
    kota: 'Lampasio'
  },
  {
    id: 'guru-nur-azizah',
    nama: 'Nur Azizah, S.Pd.',
    nip: '199103242015022003',
    mataPelajaran: 'Bahasa Indonesia',
    satuanPendidikan: 'SMA Negeri 1 Lampasio',
    kepalaSekolah: 'Amri, S.Pd, M.Pd',
    nipKepalaSekolah: '197212222003121004',
    kota: 'Lampasio'
  },
  {
    id: 'guru-ahmad-fauzi',
    nama: 'Ahmad Fauzi, M.Pd.',
    nip: '198402172009031005',
    mataPelajaran: 'Matematika',
    satuanPendidikan: 'SMA Negeri 1 Lampasio',
    kepalaSekolah: 'Amri, S.Pd, M.Pd',
    nipKepalaSekolah: '197212222003121004',
    kota: 'Lampasio'
  },
  {
    id: 'guru-siti-rahmah',
    nama: 'Siti Rahmah, S.Si.',
    nip: '199008192014022002',
    mataPelajaran: 'Biologi',
    satuanPendidikan: 'SMA Negeri 1 Lampasio',
    kepalaSekolah: 'Amri, S.Pd, M.Pd',
    nipKepalaSekolah: '197212222003121004',
    kota: 'Lampasio'
  },
  {
    id: 'guru-budi-santoso',
    nama: 'Budi Santoso, S.Kom.',
    nip: '198711052011011009',
    mataPelajaran: 'Informatika',
    satuanPendidikan: 'SMA Negeri 1 Lampasio',
    kepalaSekolah: 'Amri, S.Pd, M.Pd',
    nipKepalaSekolah: '197212222003121004',
    kota: 'Lampasio'
  },
  {
    id: 'guru-sri-wahyuni',
    nama: 'Sri Wahyuni, S.Pd.',
    nip: '198905212014032001',
    mataPelajaran: 'Fisika',
    satuanPendidikan: 'SMA Negeri 1 Lampasio',
    kepalaSekolah: 'Amri, S.Pd, M.Pd',
    nipKepalaSekolah: '197212222003121004',
    kota: 'Lampasio'
  },
  {
    id: 'guru-rina-marlina',
    nama: 'Rina Marlina, S.Pd.',
    nip: '199201152016032004',
    mataPelajaran: 'Kimia',
    satuanPendidikan: 'SMA Negeri 1 Lampasio',
    kepalaSekolah: 'Amri, S.Pd, M.Pd',
    nipKepalaSekolah: '197212222003121004',
    kota: 'Lampasio'
  },
  {
    id: 'guru-hasan-basri',
    nama: 'Hasan Basri, S.Pd.',
    nip: '198607142010011007',
    mataPelajaran: 'Sejarah',
    satuanPendidikan: 'SMA Negeri 1 Lampasio',
    kepalaSekolah: 'Amri, S.Pd, M.Pd',
    nipKepalaSekolah: '197212222003121004',
    kota: 'Lampasio'
  },
  {
    id: 'guru-irwan-setiawan',
    nama: 'Irwan Setiawan, S.Pd.',
    nip: '198309102008011003',
    mataPelajaran: 'Pendidikan Jasmani (PJOK)',
    satuanPendidikan: 'SMA Negeri 1 Lampasio',
    kepalaSekolah: 'Amri, S.Pd, M.Pd',
    nipKepalaSekolah: '197212222003121004',
    kota: 'Lampasio'
  },
  {
    id: 'guru-dewi-sartika',
    nama: 'Dewi Sartika, S.Pd.',
    nip: '199311022019032008',
    mataPelajaran: 'Seni Budaya',
    satuanPendidikan: 'SMA Negeri 1 Lampasio',
    kepalaSekolah: 'Amri, S.Pd, M.Pd',
    nipKepalaSekolah: '197212222003121004',
    kota: 'Lampasio'
  },
  {
    id: 'guru-muhammad-yusuf',
    nama: 'Muhammad Yusuf, S.Ag.',
    nip: '198004122006041006',
    mataPelajaran: 'Pendidikan Agama Islam',
    satuanPendidikan: 'SMA Negeri 1 Lampasio',
    kepalaSekolah: 'Amri, S.Pd, M.Pd',
    nipKepalaSekolah: '197212222003121004',
    kota: 'Lampasio'
  }
];

const STORAGE_PROFILES_KEY = 'ppm_saved_teacher_profiles_v1';
const STORAGE_ACTIVE_ID_KEY = 'ppm_active_teacher_id_v1';

export function getTeacherProfiles(): TeacherProfile[] {
  try {
    const raw = localStorage.getItem(STORAGE_PROFILES_KEY);
    if (!raw) {
      // Initialize with default list
      localStorage.setItem(STORAGE_PROFILES_KEY, JSON.stringify(DEFAULT_TEACHER_PROFILES));
      return DEFAULT_TEACHER_PROFILES;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      let migrated = false;
      const updated = parsed.map((profile: TeacherProfile) => {
        if (
          profile.kepalaSekolah === 'Drs. H. Syamsuddin, M.Pd.' ||
          profile.nipKepalaSekolah === '196805121994031008'
        ) {
          migrated = true;
          return {
            ...profile,
            kepalaSekolah: DEFAULT_PRINCIPAL_NAME,
            nipKepalaSekolah: DEFAULT_PRINCIPAL_NIP
          };
        }
        return profile;
      });
      if (migrated) {
        localStorage.setItem(STORAGE_PROFILES_KEY, JSON.stringify(updated));
      }
      return updated;
    }
    return DEFAULT_TEACHER_PROFILES;
  } catch (e) {
    console.error('Error reading teacher profiles:', e);
    return DEFAULT_TEACHER_PROFILES;
  }
}

export function saveTeacherProfiles(profiles: TeacherProfile[]): void {
  try {
    localStorage.setItem(STORAGE_PROFILES_KEY, JSON.stringify(profiles));
  } catch (e) {
    console.error('Error saving teacher profiles:', e);
  }
}

export function getActiveTeacherProfile(): TeacherProfile {
  const profiles = getTeacherProfiles();
  try {
    const activeId = localStorage.getItem(STORAGE_ACTIVE_ID_KEY);
    if (activeId) {
      const found = profiles.find((p) => p.id === activeId);
      if (found) return found;
    }
  } catch (e) {
    console.error('Error getting active teacher ID:', e);
  }
  return profiles.find((p) => p.isDefault) || profiles[0] || DEFAULT_TEACHER_PROFILES[0];
}

export function setActiveTeacherId(id: string): void {
  try {
    localStorage.setItem(STORAGE_ACTIVE_ID_KEY, id);
  } catch (e) {
    console.error('Error setting active teacher ID:', e);
  }
}

export function saveOrUpdateTeacherProfile(profile: TeacherProfile): TeacherProfile[] {
  const current = getTeacherProfiles();
  const existingIdx = current.findIndex((p) => p.id === profile.id);
  let updated: TeacherProfile[];

  if (existingIdx >= 0) {
    updated = [...current];
    updated[existingIdx] = profile;
  } else {
    updated = [profile, ...current];
  }

  saveTeacherProfiles(updated);
  setActiveTeacherId(profile.id);
  return updated;
}

export function deleteTeacherProfile(id: string): TeacherProfile[] {
  const current = getTeacherProfiles();
  const updated = current.filter((p) => p.id !== id);
  const finalProfiles = updated.length > 0 ? updated : DEFAULT_TEACHER_PROFILES;
  saveTeacherProfiles(finalProfiles);

  const active = getActiveTeacherProfile();
  if (active.id === id) {
    setActiveTeacherId(finalProfiles[0].id);
  }
  return finalProfiles;
}

/**
 * Applies a teacher profile's metadata to a PPM document
 */
export function applyTeacherToDocument(doc: PpmDocument, teacher: TeacherProfile): PpmDocument {
  return {
    ...doc,
    metadata: {
      ...doc.metadata,
      guru: teacher.nama,
      nipGuru: teacher.nip || '-',
      satuanPendidikan: teacher.satuanPendidikan || doc.metadata.satuanPendidikan || 'SMA Negeri 1 Lampasio',
      kepalaSekolah: teacher.kepalaSekolah || doc.metadata.kepalaSekolah || DEFAULT_PRINCIPAL_NAME,
      nipKepalaSekolah: teacher.nipKepalaSekolah || doc.metadata.nipKepalaSekolah || DEFAULT_PRINCIPAL_NIP,
      kota: teacher.kota || doc.metadata.kota || 'Lampasio'
    },
    updatedAt: new Date().toISOString()
  };
}
