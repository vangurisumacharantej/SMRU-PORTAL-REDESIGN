import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, WifiOff, X } from 'lucide-react';
import { useNetwork } from '../../context/networkStore';

export function NetworkStatusBanner() {
  const { isOnline, showBackOnline, dismissBackOnline } = useNetwork();

  return (
    <AnimatePresence initial={false}>
      {!isOnline ? (
        <motion.div
          key="offline-banner"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          role="status"
          aria-live="assertive"
          className="overflow-hidden border-b border-rose-200 bg-rose-50 text-rose-900"
        >
          <div className="mx-auto flex max-w-7xl items-center gap-2.5 px-4 py-2 text-xs font-medium sm:px-6 lg:px-8">
            <WifiOff className="h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
            <span className="min-w-0 flex-1">
              You&apos;re offline. Check your internet connection. Some services may be unavailable.
            </span>
          </div>
        </motion.div>
      ) : showBackOnline ? (
        <motion.div
          key="online-banner"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          role="status"
          aria-live="polite"
          className="overflow-hidden border-b border-sage-200 bg-sage-500 text-white"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2.5 px-4 py-2 text-xs font-semibold sm:px-6 lg:px-8">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
              <span>You&apos;re back online!</span>
            </div>
            <button
              type="button"
              onClick={dismissBackOnline}
              aria-label="Dismiss online notice"
              className="rounded p-0.5 text-white/85 transition-colors hover:bg-white/15 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
