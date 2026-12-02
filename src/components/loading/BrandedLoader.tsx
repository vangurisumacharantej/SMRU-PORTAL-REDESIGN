import { motion } from 'framer-motion';
import { SmruLogo } from '../branding/SmruLogo';

export function BrandedLoader({
  message = 'Loading campus services...',
}: {
  message?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      role="status"
      aria-live="polite"
      className="flex min-h-[240px] flex-col items-center justify-center px-4 py-12 text-center"
    >
      <div className="relative flex h-16 w-16 items-center justify-center">
        {/* Subtle rotating ring in SMRU Navy, Green, and restrained Orange accent */}
        <motion.span
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-2 border-slate-200 border-t-brand-900 border-r-sage-500 border-b-gold-500/70"
          aria-hidden="true"
        />
        <motion.div
          animate={{ scale: [0.96, 1.02, 0.96] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white p-1 shadow-2xs"
        >
          <SmruLogo size="md" className="h-10 w-10" />
        </motion.div>
      </div>

      <p className="mt-4 font-display text-xs font-semibold tracking-wide text-brand-900">
        {message}
      </p>
      <p className="mt-1 text-[11px] text-slate-500">
        St. Mary&apos;s Rehabilitation University
      </p>
    </motion.div>
  );
}
