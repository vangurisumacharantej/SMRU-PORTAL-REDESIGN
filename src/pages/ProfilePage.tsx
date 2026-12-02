import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Lock,
  Phone,
  Save,
  ShieldCheck,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { WelcomeBannerRibbons } from '../components/branding/RibbonDecor';
import { Badge } from '../components/ui/Badge';
import { Card, CardHeader } from '../components/ui/Card';
import { useAuth } from '../context/authStore';
import { usePortal } from '../context/portalStore';
import {
  SEMESTERS,
  SMRU_COURSES,
  SMRU_DEPARTMENTS,
  STUDY_YEARS,
} from '../data/mockData';
import { formatDisplayPhone } from '../services/authService';
import { computeInitials, FALLBACK_DEMO_NAME } from '../services/profileService';
import type { StudyYear } from '../types/portal';

export function ProfilePage() {
  const { profile, session, completeOnboarding, updateProfileDetails } = useAuth();
  const { addToast } = usePortal();

  const initialCourseIsStandard = profile ? SMRU_COURSES.includes(profile.course) : true;

  const [fullName, setFullName] = useState(profile?.fullName ?? '');
  const [selectedCourse, setSelectedCourse] = useState(
    profile ? (initialCourseIsStandard ? profile.course : 'Other Programme') : SMRU_COURSES[0],
  );
  const [customCourse, setCustomCourse] = useState(
    profile && !initialCourseIsStandard ? profile.course : '',
  );
  const [department, setDepartment] = useState(profile?.department ?? SMRU_DEPARTMENTS[0]);
  const [yearOfStudy, setYearOfStudy] = useState<StudyYear>(profile?.yearOfStudy ?? '1st Year');
  const [semester, setSemester] = useState(profile?.semester ?? 'Semester I');
  const [dietaryPreference, setDietaryPreference] = useState<'All' | 'Veg Only'>(
    profile?.dietaryPreference ?? 'All',
  );
  const [nameError, setNameError] = useState<string | null>(null);
  const [courseError, setCourseError] = useState<string | null>(null);

  const headerName = profile?.fullName?.trim() || FALLBACK_DEMO_NAME;
  const headerInitials = profile?.initials || computeInitials(headerName);
  const displayPhone = profile?.phoneNumber ?? session?.phoneNumber ?? '';

  const resolvedCourse =
    selectedCourse === 'Other Programme' ? customCourse.trim() : selectedCourse;

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    let hasError = false;

    if (fullName.trim().length < 2) {
      setNameError('Full name must be at least 2 characters.');
      hasError = true;
    } else {
      setNameError(null);
    }

    if (!resolvedCourse) {
      setCourseError('Please enter your programme name.');
      hasError = true;
    } else {
      setCourseError(null);
    }

    if (hasError) return;

    if (!profile) {
      const created = completeOnboarding({
        fullName: fullName.trim(),
        course: resolvedCourse,
        department,
        yearOfStudy,
        semester: semester || undefined,
      });
      if (created && dietaryPreference !== created.dietaryPreference) {
        updateProfileDetails({ dietaryPreference });
      }
      addToast({
        title: 'Profile registered',
        description: `Welcome, ${fullName.trim()}! Your demonstration profile is saved.`,
        variant: 'success',
      });
      return;
    }

    updateProfileDetails({
      fullName: fullName.trim(),
      course: resolvedCourse,
      department,
      yearOfStudy,
      semester: semester || undefined,
      dietaryPreference,
    });

    addToast({
      title: 'Profile updated',
      description: 'Your saved demonstration profile was updated.',
      variant: 'success',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="mx-auto max-w-4xl space-y-6"
    >
      {/* Profile Identity Header */}
      <Card className="overflow-hidden">
        <div className="relative overflow-hidden bg-gradient-to-r from-[#123B68] via-[#174A80] to-[#1E5C9A] px-6 py-7 text-white sm:px-8">
          <WelcomeBannerRibbons />
          <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 font-display text-xl font-bold text-white ring-2 ring-gold-400/60">
                {headerInitials}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display text-xl font-bold">{headerName}</h2>
                  <span className="rounded-full bg-sage-500/25 px-2.5 py-0.5 text-[11px] font-semibold text-sage-100 ring-1 ring-sage-200/40">
                    {profile ? 'Saved Demo Profile' : 'Demo Fallback Preview'}
                  </span>
                </div>
                <p className="mt-1 text-sm text-brand-100">
                  {profile?.course ?? 'Register your programme details below'}
                </p>
                {profile && (
                  <p className="mt-0.5 text-xs text-brand-200">
                    {profile.department} · {profile.yearOfStudy}
                    {profile.semester ? ` · ${profile.semester}` : ''}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Editable Profile Form */}
        <Card className="lg:col-span-8">
          <CardHeader
            title="Student Profile Details"
            subtitle={
              profile
                ? 'View and update your saved demonstration profile'
                : 'Complete your student details to replace the fallback demo name'
            }
            action={
              <Badge variant={profile ? 'emerald' : 'gold'}>
                {profile ? 'Active Demo Account' : 'Unregistered Preview'}
              </Badge>
            }
          />
          <form onSubmit={handleSave} noValidate className="space-y-4 p-5 sm:p-6">
            <div>
              <label htmlFor="profile-name" className="block text-xs font-semibold text-slate-700">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="profile-name"
                type="text"
                maxLength={80}
                value={fullName}
                placeholder={`e.g., ${FALLBACK_DEMO_NAME}`}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (nameError) setNameError(null);
                }}
                className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none ${
                  nameError
                    ? 'border-rose-300 bg-rose-50/30 focus:border-rose-400 focus:ring-rose-100'
                    : 'border-slate-200 bg-white focus:border-brand-600 focus:ring-brand-100'
                }`}
              />
              {nameError && (
                <p className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-600">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {nameError}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="profile-course" className="block text-xs font-semibold text-slate-700">
                Course / Programme <span className="text-rose-500">*</span>
              </label>
              <select
                id="profile-course"
                value={selectedCourse}
                onChange={(e) => {
                  setSelectedCourse(e.target.value);
                  if (courseError) setCourseError(null);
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
                    if (courseError) setCourseError(null);
                  }}
                  placeholder="Enter your programme name"
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:ring-2 focus:ring-brand-100 focus:outline-none"
                />
              )}
              {courseError && (
                <p className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-600">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {courseError}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="profile-dept" className="block text-xs font-semibold text-slate-700">
                Department / School <span className="text-rose-500">*</span>
              </label>
              <select
                id="profile-dept"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:ring-2 focus:ring-brand-100 focus:outline-none"
              >
                {SMRU_DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="profile-year" className="block text-xs font-semibold text-slate-700">
                  Year of Study <span className="text-rose-500">*</span>
                </label>
                <select
                  id="profile-year"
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
                <label htmlFor="profile-sem" className="block text-xs font-semibold text-slate-700">
                  Semester (Optional)
                </label>
                <select
                  id="profile-sem"
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:ring-2 focus:ring-brand-100 focus:outline-none"
                >
                  <option value="">Not specified</option>
                  {SEMESTERS.map((sem) => (
                    <option key={sem} value={sem}>
                      {sem}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700">
                Canteen Dietary Filter Preference
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:max-w-xs">
                {(['All', 'Veg Only'] as const).map((pref) => (
                  <button
                    key={pref}
                    type="button"
                    onClick={() => setDietaryPreference(pref)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-semibold transition-colors ${
                      dietaryPreference === pref
                        ? 'border-brand-800 bg-brand-50 text-brand-900 ring-1 ring-brand-800'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {dietaryPreference === pref && <Check className="h-3.5 w-3.5" />}
                    {pref}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end border-t border-slate-100 pt-4">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-900 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-800"
              >
                <Save className="h-4 w-4" />
                {profile ? 'Save Profile Changes' : 'Save Profile'}
              </button>
            </div>
          </form>
        </Card>

        {/* Verified Mobile Number Card (Read-Only) */}
        <aside className="space-y-4 lg:col-span-4">
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-slate-900">
                Verified Mobile Number
              </h3>
              <Lock className="h-4 w-4 text-slate-400" />
            </div>

            <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-smru-bg px-3.5 py-3">
              <Phone className="h-4 w-4 text-sage-600" />
              <span className="font-mono text-sm font-semibold text-slate-900">
                {displayPhone ? formatDisplayPhone(displayPhone) : 'Not verified'}
              </span>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-slate-500">
              Verified mobile numbers are locked here and cannot be modified without completing a
              separate mobile OTP verification flow.
            </p>
          </Card>

          <Card className="p-5">
            <div className="flex items-start gap-2.5 text-xs text-slate-600">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" />
              <p className="leading-relaxed">
                Demonstration prototype only. Profile fields are stored in browser{' '}
                <code className="font-mono text-[11px]">localStorage</code> so returning students
                can sign back in cleanly.
              </p>
            </div>
          </Card>
        </aside>
      </div>
    </motion.div>
  );
}
