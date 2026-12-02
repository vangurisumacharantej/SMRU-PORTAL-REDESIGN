import { createContext, useContext } from 'react';
import type {
  AuthSession,
  PendingOtpVerification,
  StudentProfile,
  StudyYear,
} from '../types/portal';
import type { OtpDispatchResult, OtpVerifyResult } from '../services/authService';

export interface OnboardingInput {
  fullName: string;
  course: string;
  department: string;
  yearOfStudy: StudyYear;
  semester?: string;
}

export interface AuthContextValue {
  session: AuthSession | null;
  profile: StudentProfile | null;
  pendingOtp: PendingOtpVerification | null;
  isAuthenticated: boolean;
  needsOnboarding: boolean;
  sendOtp: (rawPhone: string) => Promise<OtpDispatchResult>;
  resendOtp: () => Promise<OtpDispatchResult>;
  verifyOtp: (otpCode: string) => Promise<OtpVerifyResult & { needsOnboarding?: boolean }>;
  completeOnboarding: (input: OnboardingInput) => StudentProfile | null;
  skipOnboardingForPreview: () => void;
  updateProfileDetails: (
    updates: Partial<
      Pick<
        StudentProfile,
        'fullName' | 'course' | 'department' | 'yearOfStudy' | 'semester' | 'dietaryPreference'
      >
    >,
  ) => void;
  cancelPendingOtp: () => void;
  logout: () => void;
  refreshProfileFromStorage: () => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
