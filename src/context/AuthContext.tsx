import { useCallback, useMemo, useState, type ReactNode } from 'react';
import {
  clearAuthSession,
  clearPendingOtp,
  loadAuthSession,
  loadPendingOtp,
  requestDemoOtp,
  verifyDemoOtp,
  type OtpDispatchResult,
  type OtpVerifyResult,
} from '../services/authService';
import {
  createStudentProfile,
  getProfileById,
  getProfileByPhone,
  updateStudentProfile,
} from '../services/profileService';
import type { AuthSession, PendingOtpVerification, StudentProfile } from '../types/portal';
import { AuthContext, type AuthContextValue, type OnboardingInput } from './authStore';

const SKIP_ONBOARDING_KEY = 'smru_proto_skip_onboarding_v1';

function loadSkipOnboarding(): boolean {
  try {
    return window.sessionStorage.getItem(SKIP_ONBOARDING_KEY) === 'true';
  } catch {
    return false;
  }
}

function saveSkipOnboarding(skip: boolean): void {
  try {
    if (skip) {
      window.sessionStorage.setItem(SKIP_ONBOARDING_KEY, 'true');
    } else {
      window.sessionStorage.removeItem(SKIP_ONBOARDING_KEY);
    }
  } catch {
    // Ignore storage error
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(() => loadAuthSession());
  const [pendingOtp, setPendingOtp] = useState<PendingOtpVerification | null>(() =>
    loadPendingOtp(),
  );
  const [onboardingSkipped, setOnboardingSkipped] = useState<boolean>(() =>
    loadSkipOnboarding(),
  );
  const [profile, setProfile] = useState<StudentProfile | null>(() => {
    const existing = loadAuthSession();
    if (!existing) return null;
    return getProfileById(existing.userId) ?? getProfileByPhone(existing.phoneNumber);
  });

  const sendOtp = useCallback(async (rawPhone: string): Promise<OtpDispatchResult> => {
    const result = await requestDemoOtp(rawPhone);
    if (result.ok && result.pending) {
      setPendingOtp(result.pending);
    }
    return result;
  }, []);

  const resendOtp = useCallback(async (): Promise<OtpDispatchResult> => {
    if (!pendingOtp) {
      return { ok: false, error: 'No pending mobile verification found. Please re-enter your number.' };
    }
    const result = await requestDemoOtp(pendingOtp.phoneNumber);
    if (result.ok && result.pending) {
      setPendingOtp(result.pending);
    }
    return result;
  }, [pendingOtp]);

  const verifyOtp = useCallback(
    async (otpCode: string): Promise<OtpVerifyResult & { needsOnboarding?: boolean }> => {
      if (!pendingOtp) {
        return {
          ok: false,
          error: 'Verification session expired. Please enter your mobile number again.',
        };
      }
      const result = await verifyDemoOtp(pendingOtp.phoneNumber, otpCode);
      if (result.ok && result.session) {
        setPendingOtp(null);
        setOnboardingSkipped(false);
        saveSkipOnboarding(false);
        setSession(result.session);
        const existingProfile =
          getProfileById(result.session.userId) ??
          getProfileByPhone(result.session.phoneNumber);
        setProfile(existingProfile);
        return { ...result, needsOnboarding: !existingProfile };
      }
      return result;
    },
    [pendingOtp],
  );

  const completeOnboarding = useCallback(
    (input: OnboardingInput): StudentProfile | null => {
      if (!session) return null;
      const created = createStudentProfile({
        id: session.userId,
        phoneNumber: session.phoneNumber,
        fullName: input.fullName,
        course: input.course,
        department: input.department,
        yearOfStudy: input.yearOfStudy,
        semester: input.semester,
      });
      setOnboardingSkipped(false);
      saveSkipOnboarding(false);
      setProfile(created);
      return created;
    },
    [session],
  );

  const skipOnboardingForPreview = useCallback(() => {
    setOnboardingSkipped(true);
    saveSkipOnboarding(true);
  }, []);

  const updateProfileDetails = useCallback(
    (
      updates: Partial<
        Pick<
          StudentProfile,
          'fullName' | 'course' | 'department' | 'yearOfStudy' | 'semester' | 'dietaryPreference'
        >
      >,
    ) => {
      if (!session) return;
      const updated = updateStudentProfile(session.userId, updates);
      if (updated) {
        setProfile(updated);
      }
    },
    [session],
  );

  const cancelPendingOtp = useCallback(() => {
    clearPendingOtp();
    setPendingOtp(null);
  }, []);

  const logout = useCallback(() => {
    clearAuthSession();
    saveSkipOnboarding(false);
    setOnboardingSkipped(false);
    setSession(null);
    setProfile(null);
    setPendingOtp(null);
  }, []);

  const refreshProfileFromStorage = useCallback(() => {
    if (!session) {
      setProfile(null);
      return;
    }
    setProfile(getProfileById(session.userId) ?? getProfileByPhone(session.phoneNumber));
  }, [session]);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      profile,
      pendingOtp,
      isAuthenticated: Boolean(session),
      needsOnboarding: Boolean(session && !profile && !onboardingSkipped),
      sendOtp,
      resendOtp,
      verifyOtp,
      completeOnboarding,
      skipOnboardingForPreview,
      updateProfileDetails,
      cancelPendingOtp,
      logout,
      refreshProfileFromStorage,
    }),
    [
      session,
      profile,
      pendingOtp,
      onboardingSkipped,
      sendOtp,
      resendOtp,
      verifyOtp,
      completeOnboarding,
      skipOnboardingForPreview,
      updateProfileDetails,
      cancelPendingOtp,
      logout,
      refreshProfileFromStorage,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
