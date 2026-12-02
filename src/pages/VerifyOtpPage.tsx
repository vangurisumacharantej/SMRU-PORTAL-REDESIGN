import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { WelcomeBannerRibbons } from '../components/branding/RibbonDecor';
import { SmruLogo } from '../components/branding/SmruLogo';
import { NetworkStatusBanner } from '../components/notifications/NetworkStatusBanner';
import { useAuth } from '../context/authStore';
import {
  DEMO_OTP_CODE,
  formatMaskedPhone,
  OTP_RESEND_COOLDOWN_SECONDS,
} from '../services/authService';

export function VerifyOtpPage() {
  const navigate = useNavigate();
  const { isAuthenticated, needsOnboarding, pendingOtp, verifyOtp, resendOtp, cancelPendingOtp } =
    useAuth();

  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [cooldown, setCooldown] = useState<number>(OTP_RESEND_COOLDOWN_SECONDS);

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const id = window.setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [cooldown]);

  if (isAuthenticated) {
    return <Navigate to={needsOnboarding ? '/onboarding' : '/'} replace />;
  }

  if (!pendingOtp) {
    return <Navigate to="/login" replace />;
  }

  const handleDigitChange = (index: number, raw: string) => {
    const clean = raw.replace(/\D/g, '');
    setError(null);
    if (!clean) {
      setDigits((prev) => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    // Handle multi-digit typing/autofill
    if (clean.length > 1) {
      const chars = clean.slice(0, 6).split('');
      setDigits((prev) => {
        const next = [...prev];
        chars.forEach((ch, idx) => {
          if (index + idx < 6) next[index + idx] = ch;
        });
        return next;
      });
      const focusIdx = Math.min(index + chars.length, 5);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    setDigits((prev) => {
      const next = [...prev];
      next[index] = clean;
      return next;
    });

    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    setError(null);
    const next = ['', '', '', '', '', ''];
    pasted.split('').forEach((ch, i) => {
      next[i] = ch;
    });
    setDigits(next);
    inputRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);
    const code = digits.join('');

    setIsVerifying(true);
    const result = await verifyOtp(code);
    setIsVerifying(false);

    if (!result.ok) {
      setError(result.error ?? 'Verification failed.');
      return;
    }

    if (result.needsOnboarding) {
      navigate('/onboarding', { replace: true });
    } else {
      navigate('/', { replace: true });
    }
  };

  const handleResend = async () => {
    if (cooldown > 0 || isResending) return;
    setError(null);
    setIsResending(true);
    const result = await resendOtp();
    setIsResending(false);
    if (result.ok) {
      setCooldown(OTP_RESEND_COOLDOWN_SECONDS);
      setInfoMessage('Demonstration OTP timer reset. No actual SMS was sent.');
    } else {
      setError(result.error ?? 'Could not reset demo OTP.');
    }
  };

  const handleEditMobile = () => {
    cancelPendingOtp();
    navigate('/login', { replace: true });
  };

  return (
    <div className="flex min-h-screen flex-col bg-smru-bg">
      <NetworkStatusBanner />

      <div className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="w-full max-w-md overflow-hidden rounded-3xl border border-[#DCE7EE] bg-white shadow-sm"
        >
          <div className="relative overflow-hidden bg-gradient-to-r from-[#123B68] via-[#164A80] to-[#1D5B9B] px-7 py-6 text-center text-white">
            <WelcomeBannerRibbons />
            <div className="relative z-10 flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white p-1.5 shadow-sm">
                <SmruLogo size="md" className="h-11 w-11" />
              </div>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-widest text-[#F7B652]">
                ST. MARY&apos;S REHABILITATION UNIVERSITY
              </p>
              <h1 className="mt-1 font-display text-xl font-bold text-white">
                Verify Demonstration OTP
              </h1>
            </div>
          </div>

          <div className="p-7 sm:p-8">
            <div className="flex flex-col items-center text-center">
              <p className="text-xs leading-relaxed text-slate-500">
                Enter the 6-digit demo code for{' '}
                <span className="font-mono font-semibold text-[#18334F]">
                  {formatMaskedPhone(pendingOtp.phoneNumber)}
                </span>
              </p>
              <button
                type="button"
                onClick={handleEditMobile}
                className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#123B68] hover:text-[#1D5A9B]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Edit mobile number
              </button>
            </div>

          {/* Clearly Labeled DEMO OTP Mode Notice */}
          <div className="mt-5 rounded-2xl border border-gold-200 bg-gold-50/70 p-3.5 text-xs text-slate-700">
            <div className="flex items-start gap-2">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-700" />
              <div>
                <p className="font-semibold text-brand-900">
                  DEMO OTP MODE (No Real SMS Sent)
                </p>
                <p className="mt-0.5 leading-relaxed">
                  Use configurable test code{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setDigits(DEMO_OTP_CODE.split(''));
                      setError(null);
                    }}
                    className="rounded bg-white px-1.5 py-0.5 font-mono font-bold text-brand-900 ring-1 ring-gold-300 hover:bg-gold-100"
                    title="Click to autofill demo OTP"
                  >
                    {DEMO_OTP_CODE}
                  </button>{' '}
                  to verify in this frontend prototype.
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label className="sr-only" htmlFor="otp-digit-0">
                6-digit demonstration OTP
              </label>
              <div className="grid grid-cols-6 gap-2 sm:gap-2.5">
                {digits.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-digit-${index}`}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={digit}
                    onChange={(e) => handleDigitChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    aria-label={`OTP digit ${index + 1}`}
                    className={`h-12 w-full rounded-xl border text-center font-mono text-lg font-bold text-brand-900 transition-all focus:ring-2 focus:outline-none ${
                      error
                        ? 'border-rose-300 bg-rose-50/30 focus:border-rose-400 focus:ring-rose-100'
                        : 'border-slate-200 bg-white focus:border-brand-700 focus:ring-brand-100'
                    }`}
                  />
                ))}
              </div>

              {error && (
                <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-rose-600">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {error}
                </p>
              )}

              {infoMessage && (
                <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-sage-700">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  {infoMessage}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isVerifying}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-900 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-800 disabled:opacity-70"
            >
              {isVerifying ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying Demo OTP...
                </>
              ) : (
                'Verify OTP'
              )}
            </button>
          </form>

          {/* Resend + Countdown */}
          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              {cooldown > 0 ? `Resend available in ${cooldown}s` : 'Ready to resend demo OTP'}
            </span>
            <button
              type="button"
              disabled={cooldown > 0 || isResending}
              onClick={handleResend}
              className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-900 disabled:cursor-not-allowed disabled:text-slate-400"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isResending ? 'animate-spin' : ''}`} />
              Resend OTP
            </button>
          </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
