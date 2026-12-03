import { TeacherProfile, PpmDocument } from '../types/ppm';

export const DEFAULT_PRINCIPAL_NAME = 'Amri, S.Pd, M.Pd';
export const DEFAULT_PRINCIPAL_NIP = '197212222003121004';

export const DEFAULT_TEACHER_PROFILES: TeacherProfile[] = [];

const LEGACY_DUMMY_PROFILE_IDS = new Set([
  'guru-hamdani-spd',
  'guru-hamdani-se',
  'guru-nur-azizah',
  'guru-ahmad-fauzi',
  'guru-siti-rahmah',
  'guru-budi-santoso',
  'guru-sri-wahyuni',
  'guru-rina-marlina',
  'guru-hasan-basri',
  'guru-irwan-setiawan',
  'guru-dewi-sartika',
  'guru-muhammad-yusuf'
]);

const STORAGE_PROFILES_KEY = 'ppm_saved_teacher_profiles_v1';
const STORAGE_ACTIVE_ID_KEY = 'ppm_active_teacher_id_v1';
const DUMMY_CLEANUP_KEY = 'ppm_dummy_teachers_cleaned_v1';

export function getTeacherProfiles(): TeacherProfile[] {
  try {
    const raw = localStorage.getItem(STORAGE_PROFILES_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    const alreadyCleaned = localStorage.getItem(DUMMY_CLEANUP_KEY) === 'true';
    let changed = false;

    const filtered = parsed.filter((profile: TeacherProfile) => {
      if (!alreadyCleaned && LEGACY_DUMMY_PROFILE_IDS.has(profile.id)) {
        changed = true;
        return false;
      }
      return true;
    });

    const updated = filtered.map((profile: TeacherProfile) => {
      if (
        profile.kepalaSekolah === 'Drs. H. Syamsuddin, M.Pd.' ||
        profile.nipKepalaSekolah === '196805121994031008'
      ) {
        changed = true;
        return {
          ...profile,
          kepalaSekolah: DEFAULT_PRINCIPAL_NAME,
          nipKepalaSekolah: DEFAULT_PRINCIPAL_NIP
        };
      }
      return profile;
    });

    if (!alreadyCleaned) {
      localStorage.setItem(DUMMY_CLEANUP_KEY, 'true');
    }
    if (changed) {
      localStorage.setItem(STORAGE_PROFILES_KEY, JSON.stringify(updated));
    }
    return updated;
  } catch (e) {
    console.error('Error reading teacher profiles:', e);
    return [];
  }
}

export function saveTeacherProfiles(profiles: TeacherProfile[]): void {
  try {
    localStorage.setItem(STORAGE_PROFILES_KEY, JSON.stringify(profiles));
  } catch (e) {
    console.error('Error saving teacher profiles:', e);
  }
}

export function getActiveTeacherProfile(): TeacherProfile | null {
  const profiles = getTeacherProfiles();
  if (profiles.length === 0) return null;
  try {
    const activeId = localStorage.getItem(STORAGE_ACTIVE_ID_KEY);
    if (activeId) {
      const found = profiles.find((p) => p.id === activeId);
      if (found) return found;
    }
  } catch (e) {
    console.error('Error getting active teacher ID:', e);
  }
  return profiles.find((p) => p.isDefault) || profiles[0] || null;
}

export function setActiveTeacherId(id: string): void {
  try {
    if (!id) {
      localStorage.removeItem(STORAGE_ACTIVE_ID_KEY);
    } else {
      localStorage.setItem(STORAGE_ACTIVE_ID_KEY, id);
    }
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
  saveTeacherProfiles(updated);

  const active = getActiveTeacherProfile();
  if (!active || active.id === id) {
    setActiveTeacherId(updated[0]?.id || '');
  }
  return updated;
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
