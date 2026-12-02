import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from 'lucide-react';
import { usePortal } from '../../context/portalStore';
import type { ToastMessage } from '../../types/portal';

const VARIANT_STYLES: Record<
  ToastMessage['variant'],
  { icon: typeof CheckCircle2; accent: string; bg: string }
> = {
  success: {
    icon: CheckCircle2,
    accent: 'text-emerald-600',
    bg: 'border-emerald-200 bg-white',
  },
  info: {
    icon: Info,
    accent: 'text-brand-600',
    bg: 'border-brand-200 bg-white',
  },
  warning: {
    icon: TriangleAlert,
    accent: 'text-amber-600',
    bg: 'border-amber-200 bg-white',
  },
  error: {
    icon: AlertCircle,
    accent: 'text-rose-600',
    bg: 'border-rose-200 bg-white',
  },
};

export function ToastContainer() {
  const { toasts, dismissToast } = usePortal();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed top-20 right-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2.5 sm:right-6"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const style = VARIANT_STYLES[toast.variant];
          const Icon = style.icon;
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className={`pointer-events-auto flex items-start gap-3 rounded-xl border p-3.5 shadow-lg ${style.bg}`}
            >
              <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${style.accent}`} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-900">{toast.title}</p>
                {toast.description && (
                  <p className="mt-0.5 text-xs text-slate-500">{toast.description}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
