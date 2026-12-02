import { SEEDED_DEMO_PROFILES } from '../data/mockData';
import type { StudentProfile, StudyYear } from '../types/portal';

const PROFILES_STORAGE_KEY = 'smru_proto_profiles_v2';

export const FALLBACK_DEMO_NAME = 'Suma Charan Tej';

export interface CreateStudentProfileInput {
  id: string;
  phoneNumber: string;
  fullName: string;
  course: string;
  department: string;
  yearOfStudy: StudyYear;
  semester?: string;
}

export function computeInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ST';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function loadAllProfiles(): StudentProfile[] {
  try {
    const raw = window.localStorage.getItem(PROFILES_STORAGE_KEY);
    if (!raw) {
      saveAllProfiles(SEEDED_DEMO_PROFILES);
      return SEEDED_DEMO_PROFILES;
    }
    const parsed = JSON.parse(raw) as StudentProfile[];
    return Array.isArray(parsed) ? parsed : SEEDED_DEMO_PROFILES;
  } catch {
    return SEEDED_DEMO_PROFILES;
  }
}

function saveAllProfiles(profiles: StudentProfile[]): void {
  try {
    window.localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(profiles));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Retrieves a student profile by verified phone number or userId.
 * Future Supabase integration: query `profiles` table scoped by `auth.uid()` with RLS.
 */
export function getProfileByPhone(phoneNumber: string): StudentProfile | null {
  const profiles = loadAllProfiles();
  return profiles.find((p) => p.phoneNumber === phoneNumber) ?? null;
}

export function getProfileById(userId: string): StudentProfile | null {
  const profiles = loadAllProfiles();
  return profiles.find((p) => p.id === userId) ?? null;
}

export function createStudentProfile(input: CreateStudentProfileInput): StudentProfile {
  const now = new Date().toISOString();
  const cleanName = input.fullName.trim();
  const profile: StudentProfile = {
    id: input.id,
    phoneNumber: input.phoneNumber,
    fullName: cleanName,
    initials: computeInitials(cleanName),
    course: input.course.trim(),
    department: input.department.trim(),
    yearOfStudy: input.yearOfStudy,
    semester: input.semester?.trim() || undefined,
    dietaryPreference: 'All',
    createdAt: now,
    updatedAt: now,
  };

  const profiles = loadAllProfiles().filter(
    (p) => p.id !== profile.id && p.phoneNumber !== profile.phoneNumber,
  );
  saveAllProfiles([profile, ...profiles]);
  return profile;
}

export function updateStudentProfile(
  userId: string,
  updates: Partial<
    Pick<
      StudentProfile,
      'fullName' | 'course' | 'department' | 'yearOfStudy' | 'semester' | 'dietaryPreference'
    >
  >,
): StudentProfile | null {
  const profiles = loadAllProfiles();
  const idx = profiles.findIndex((p) => p.id === userId);
  if (idx === -1) return null;

  const current = profiles[idx];
  const nextName = updates.fullName !== undefined ? updates.fullName.trim() : current.fullName;
  const updated: StudentProfile = {
    ...current,
    ...updates,
    fullName: nextName,
    initials: computeInitials(nextName),
    updatedAt: new Date().toISOString(),
  };

  const nextProfiles = [...profiles];
  nextProfiles[idx] = updated;
  saveAllProfiles(nextProfiles);
  return updated;
}

export function resetSeededProfiles(): void {
  saveAllProfiles(SEEDED_DEMO_PROFILES);
}
