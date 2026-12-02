import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Info,
  Loader2,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { WelcomeBannerRibbons } from '../components/branding/RibbonDecor';
import { SmruLogo } from '../components/branding/SmruLogo';
import { NetworkStatusBanner } from '../components/notifications/NetworkStatusBanner';
import { useAuth } from '../context/authStore';
import { RETURNING_DEMO_PHONE } from '../data/mockData';

export function LoginPage() {
  const navigate = useNavigate();
  const { isAuthenticated, needsOnboarding, sendOtp } = useAuth();

  const [mobileInput, setMobileInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);

  if (isAuthenticated) {
    return <Navigate to={needsOnboarding ? '/onboarding' : '/'} replace />;
  }

  const handleMobileChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
    setMobileInput(digitsOnly);
    if (error) setError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSending(true);
    const result = await sendOtp(mobileInput);
    setIsSending(false);

    if (!result.ok) {
      setError(result.error ?? 'Unable to initiate demonstration OTP.');
      return;
    }

    navigate('/verify-otp');
  };

  const returningTenDigits = RETURNING_DEMO_PHONE.replace(/\D/g, '').slice(-10);

  return (
    <div className="flex min-h-screen flex-col bg-smru-bg">
      <NetworkStatusBanner />

      <div className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm lg:grid lg:grid-cols-12"
        >
          {/* Left Institutional Panel */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#123B68] via-[#164A80] to-[#1D5B9B] p-7 text-white sm:p-9 lg:col-span-5">
            <WelcomeBannerRibbons />
            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-3.5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 shadow-sm">
                  <SmruLogo size="md" className="h-11 w-11" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#F7B652]">
                    Student Portal
                  </p>
                  <h1 className="font-display text-sm font-bold leading-snug tracking-wide text-white sm:text-base">
                    ST. MARY&apos;S REHABILITATION UNIVERSITY
                  </h1>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <h2 className="font-display text-2xl font-bold leading-tight text-white">
                  Campus services, unified for students.
                </h2>
                <p className="text-xs leading-relaxed text-blue-100/90">
                  Access sample canteen pre-ordering, raise support tickets, and track
                  demonstration ticket timelines from one clean student workspace.
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-8 space-y-3 border-t border-white/15 pt-5 pb-6 lg:pb-8">
              <div className="flex items-start gap-2.5 text-xs text-blue-100">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#A0D6C2]" />
                <span>
                  Proposed Phone + OTP Sign-In Prototype. No real SMS is dispatched and no official
                  university credentials are collected.
                </span>
              </div>
            </div>
          </div>

          {/* Right Login Form */}
          <div className="p-7 sm:p-10 lg:col-span-7">
            <div className="mx-auto max-w-md space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-50 px-3 py-1 text-[11px] font-semibold text-gold-700 ring-1 ring-gold-200">
                  <Sparkles className="h-3.5 w-3.5 text-gold-500" />
                  Demonstration Authentication Flow
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold text-brand-900">
                  Student Sign In
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Welcome! Enter your 10-digit Indian mobile number to continue to the student
                  services prototype.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="student-mobile"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Mobile Number <span className="text-rose-500">*</span>
                  </label>
                  <div
                    className={`mt-1.5 flex items-center overflow-hidden rounded-xl border bg-white transition-all focus-within:ring-2 ${
                      error
                        ? 'border-rose-300 focus-within:border-rose-400 focus-within:ring-rose-100'
                        : 'border-slate-200 focus-within:border-brand-600 focus-within:ring-brand-100'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 border-r border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-semibold text-brand-900">
                      <Phone className="h-3.5 w-3.5 text-brand-700" />
                      +91
                    </span>
                    <input
                      id="student-mobile"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={10}
                      value={mobileInput}
                      onChange={(e) => handleMobileChange(e.target.value)}
                      placeholder="Enter 10-digit mobile number"
                      aria-invalid={Boolean(error)}
                      className="w-full bg-white px-3.5 py-3 font-mono text-sm tracking-wide text-slate-900 placeholder:font-sans placeholder:tracking-normal placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>
                  {error ? (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {error}
                    </p>
                  ) : (
                    <p className="mt-1.5 text-[11px] text-slate-500">
                      Returning numbers open the dashboard directly; new numbers launch first-time
                      student onboarding.
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-900 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-800 disabled:opacity-70"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Preparing Demo OTP...
                    </>
                  ) : (
                    <>
                      Send OTP
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Demo Helper Box */}
              <div className="space-y-2.5 rounded-2xl border border-slate-200/90 bg-smru-bg p-4">
                <div className="flex items-start gap-2 text-xs text-slate-600">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
                  <div>
                    <p className="font-semibold text-brand-900">Prototype Demo Guide</p>
                    <p className="mt-0.5 leading-relaxed">
                      This demonstration simulates SMS OTP locally. Try any new 10-digit mobile
                      number for <span className="font-semibold text-slate-800">first-time onboarding</span>,
                      or test a returning student profile below:
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleMobileChange(returningTenDigits)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sage-200 bg-sage-50 px-3 py-1.5 text-xs font-semibold text-sage-700 transition-colors hover:bg-sage-100"
                >
                  Fill Returning Demo Student (+91 {returningTenDigits})
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
