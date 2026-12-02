import type { AuthSession, PendingOtpVerification } from '../types/portal';

const AUTH_SESSION_KEY = 'smru_proto_auth_session_v1';
const PENDING_OTP_KEY = 'smru_proto_pending_otp_v1';

/**
 * Configurable demonstration OTP for local prototype testing.
 * Production builds must replace this with server-side OTP delivery
 * (e.g., Supabase Auth Phone OTP via an approved SMS provider).
 */
export const DEMO_OTP_CODE: string =
  (import.meta.env.VITE_DEMO_OTP as string | undefined)?.trim() || '123456';

export const OTP_RESEND_COOLDOWN_SECONDS = 30;
const OTP_EXPIRY_MS = 5 * 60 * 1000;

export function normalizeIndianMobile(rawInput: string): string | null {
  const digits = rawInput.replace(/\D/g, '');
  // Accept 10 digits or 91 + 10 digits
  const tenDigits =
    digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;

  if (!/^[6-9]\d{9}$/.test(tenDigits)) {
    return null;
  }
  return `+91${tenDigits}`;
}

export function formatMaskedPhone(e164Phone: string): string {
  const digits = e164Phone.replace(/\D/g, '');
  const local = digits.length >= 10 ? digits.slice(-10) : digits;
  if (local.length !== 10) return e164Phone;
  return `+91 ••••• ${local.slice(5)}`;
}

export function formatDisplayPhone(e164Phone: string): string {
  const digits = e164Phone.replace(/\D/g, '');
  const local = digits.length >= 10 ? digits.slice(-10) : digits;
  if (local.length !== 10) return e164Phone;
  return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
}

export interface OtpDispatchResult {
  ok: boolean;
  pending?: PendingOtpVerification;
  error?: string;
}

export interface OtpVerifyResult {
  ok: boolean;
  session?: AuthSession;
  error?: string;
}

/**
 * Prototype OTP dispatch. Does NOT send an actual SMS.
 * Future Supabase integration point:
 *   await supabase.auth.signInWithOtp({ phone: normalizedPhone })
 */
export async function requestDemoOtp(rawInput: string): Promise<OtpDispatchResult> {
  const normalized = normalizeIndianMobile(rawInput);
  if (!normalized) {
    return {
      ok: false,
      error: 'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.',
    };
  }

  await new Promise((resolve) => window.setTimeout(resolve, 260));

  const now = Date.now();
  const pending: PendingOtpVerification = {
    phoneNumber: normalized,
    sentAt: now,
    expiresAt: now + OTP_EXPIRY_MS,
  };

  try {
    window.sessionStorage.setItem(PENDING_OTP_KEY, JSON.stringify(pending));
  } catch {
    // Ignore storage restriction
  }

  return { ok: true, pending };
}

/**
 * Prototype OTP verification against configured DEMO_OTP_CODE.
 * Future Supabase integration point:
 *   await supabase.auth.verifyOtp({ phone, token, type: 'sms' })
 */
export async function verifyDemoOtp(
  phoneNumber: string,
  otpInput: string,
): Promise<OtpVerifyResult> {
  const sanitizedOtp = otpInput.replace(/\D/g, '');
  if (sanitizedOtp.length !== 6) {
    return { ok: false, error: 'Please enter the complete 6-digit demonstration OTP.' };
  }

  await new Promise((resolve) => window.setTimeout(resolve, 280));

  if (sanitizedOtp !== DEMO_OTP_CODE) {
    return {
      ok: false,
      error: `Invalid demonstration OTP. Enter ${DEMO_OTP_CODE} to continue in demo mode.`,
    };
  }

  const session: AuthSession = {
    userId: `stu-demo-${phoneNumber.replace(/\D/g, '').slice(-10)}`,
    phoneNumber,
    authenticatedAt: new Date().toISOString(),
    mode: 'demo-otp',
  };

  saveAuthSession(session);
  clearPendingOtp();

  return { ok: true, session };
}

export function loadPendingOtp(): PendingOtpVerification | null {
  try {
    const raw = window.sessionStorage.getItem(PENDING_OTP_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PendingOtpVerification;
    if (Date.now() > parsed.expiresAt) {
      clearPendingOtp();
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearPendingOtp(): void {
  try {
    window.sessionStorage.removeItem(PENDING_OTP_KEY);
  } catch {
    // Ignore
  }
}

export function loadAuthSession(): AuthSession | null {
  try {
    const raw = window.localStorage.getItem(AUTH_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthSession;
  } catch {
    return null;
  }
}

export function saveAuthSession(session: AuthSession): void {
  try {
    window.localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
  } catch {
    // Ignore
  }
}

export function clearAuthSession(): void {
  try {
    window.localStorage.removeItem(AUTH_SESSION_KEY);
  } catch {
    // Ignore
  }
  clearPendingOtp();
}
