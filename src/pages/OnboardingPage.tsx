import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  GraduationCap,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { WelcomeBannerRibbons } from '../components/branding/RibbonDecor';
import { SmruLogo } from '../components/branding/SmruLogo';
import { BrandedLoader } from '../components/loading/BrandedLoader';
import { NetworkStatusBanner } from '../components/notifications/NetworkStatusBanner';
import { useAuth } from '../context/authStore';
import {
  SEMESTERS,
  SMRU_COURSES,
  SMRU_DEPARTMENTS,
  STUDY_YEARS,
} from '../data/mockData';
import { formatDisplayPhone } from '../services/authService';
import type { StudyYear } from '../types/portal';

interface OnboardingErrors {
  fullName?: string;
  course?: string;
  department?: string;
}

export function OnboardingPage() {
  const navigate = useNavigate();
  const {
    isAuthenticated,
    needsOnboarding,
    session,
    completeOnboarding,
    skipOnboardingForPreview,
    logout,
  } = useAuth();

  const [fullName, setFullName] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(SMRU_COURSES[0]);
  const [customCourse, setCustomCourse] = useState('');
  const [department, setDepartment] = useState(SMRU_DEPARTMENTS[0]);
  const [yearOfStudy, setYearOfStudy] = useState<StudyYear>('1st Year');
  const [semester, setSemester] = useState('Semester I');
  const [errors, setErrors] = useState<OnboardingErrors>({});
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isAuthenticated || !session) {
    return <Navigate to="/login" replace />;
  }

  if (!needsOnboarding && !savedSuccess) {
    return <Navigate to="/" replace />;
  }

  const resolvedCourse =
    selectedCourse === 'Other Programme' ? customCourse.trim() : selectedCourse;

  const validate = (): boolean => {
    const next: OnboardingErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!resolvedCourse) {
      next.course = 'Please specify your course or programme.';
    }
    if (!department.trim()) {
      next.department = 'Please select your department or school.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const created = completeOnboarding({
      fullName: fullName.trim(),
      course: resolvedCourse,
      department,
      yearOfStudy,
      semester: semester || undefined,
    });

    if (created) {
      setSavedSuccess(true);
      window.setTimeout(() => {
        navigate('/', { replace: true });
      }, 650);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-smru-bg">
      <NetworkStatusBanner />

      <div className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="w-full max-w-xl overflow-hidden rounded-3xl border border-[#DCE7EE] bg-white shadow-sm"
        >
          {savedSuccess ? (
            <div className="space-y-4 p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-50 text-sage-600 ring-1 ring-sage-200">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h2 className="font-display text-lg font-bold text-[#18334F]">
                Student Profile Saved
              </h2>
              <BrandedLoader message="Opening your student services dashboard..." />
            </div>
          ) : (
            <>
              <div className="relative overflow-hidden bg-gradient-to-r from-[#123B68] via-[#164A80] to-[#1D5B9B] px-7 py-6 text-center text-white">
                <WelcomeBannerRibbons />
                <div className="relative z-10 flex flex-col items-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white p-1.5 shadow-sm">
                    <SmruLogo size="md" className="h-11 w-11" />
                  </div>
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-widest text-[#F7B652]">
                    ST. MARY&apos;S REHABILITATION UNIVERSITY
                  </p>
                  <h1 className="mt-1 font-display text-2xl font-bold text-white">
                    Complete Your Student Profile
                  </h1>
                  <p className="mt-1 max-w-md text-xs leading-relaxed text-blue-100/90">
                    First-time demonstration setup. Enter your basic academic details so we can
                    personalize your portal.
                  </p>
                  <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/25">
                    <Phone className="h-3.5 w-3.5 text-[#A0D6C2]" />
                    Verified Mobile: {formatDisplayPhone(session.phoneNumber)}
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4 p-7 sm:p-9">
                <div>
                  <label
                    htmlFor="onboard-name"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="onboard-name"
                    type="text"
                    maxLength={80}
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                    }}
                    placeholder="e.g., Karthikeya Sharma"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none ${
                      errors.fullName
                        ? 'border-rose-300 bg-rose-50/30 focus:border-rose-400 focus:ring-rose-100'
                        : 'border-slate-200 bg-white focus:border-brand-600 focus:ring-brand-100'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="onboard-course"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Course / Programme <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="onboard-course"
                    value={selectedCourse}
                    onChange={(e) => {
                      setSelectedCourse(e.target.value);
                      if (errors.course) setErrors((p) => ({ ...p, course: undefined }));
                    }}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:ring-2 focus:ring-brand-100 focus:outline-none"
                  >
                    {SMRU_COURSES.map((course) => (
                      <option key={course} value={course}>
                        {course}
                      </option>
                    ))}
                  </select>
                  {selectedCourse === 'Other Programme' && (
                    <input
                      type="text"
                      maxLength={80}
                      value={customCourse}
                      onChange={(e) => {
                        setCustomCourse(e.target.value);
                        if (errors.course) setErrors((p) => ({ ...p, course: undefined }));
                      }}
                      placeholder="Enter your programme name"
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-100 focus:outline-none"
                    />
                  )}
                  {errors.course && (
                    <p className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.course}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="onboard-dept"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Department / School <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="onboard-dept"
                    value={department}
                    onChange={(e) => {
                      setDepartment(e.target.value);
                      if (errors.department) setErrors((p) => ({ ...p, department: undefined }));
                    }}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:ring-2 focus:ring-brand-100 focus:outline-none"
                  >
                    {SMRU_DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                  {errors.department && (
                    <p className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.department}
                    </p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="onboard-year"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Current Year of Study <span className="text-rose-500">*</span>
                    </label>
                    <select
                      id="onboard-year"
                      value={yearOfStudy}
                      onChange={(e) => setYearOfStudy(e.target.value as StudyYear)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:ring-2 focus:ring-brand-100 focus:outline-none"
                    >
                      {STUDY_YEARS.map((yr) => (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="onboard-sem"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Current Semester (Optional)
                    </label>
                    <select
                      id="onboard-sem"
                      value={semester}
                      onChange={(e) => setSemester(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:ring-2 focus:ring-brand-100 focus:outline-none"
                    >
                      <option value="">Prefer not to specify</option>
                      {SEMESTERS.map((sem) => (
                        <option key={sem} value={sem}>
                          {sem}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex items-start gap-2 rounded-xl bg-smru-bg p-3 text-[11px] text-slate-500">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" />
                  <span>
                    Prototype storage only: Your profile stays in browser storage for returning-student
                    login demos. No sensitive documents or passwords are requested.
                  </span>
                </div>

                <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        navigate('/login', { replace: true });
                      }}
                      className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      Use Another Number
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        skipOnboardingForPreview();
                        navigate('/', { replace: true });
                      }}
                      className="rounded-xl px-3 py-2.5 text-xs font-semibold text-brand-700 hover:bg-brand-50"
                    >
                      Skip for now
                    </button>
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-900 px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-800"
                  >
                    <GraduationCap className="h-4 w-4" />
                    Save Profile &amp; Continue
                  </button>
                </div>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
