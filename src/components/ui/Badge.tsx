import type { ReactNode } from 'react';
import type { DietaryType, OrderStatus, TicketPriority, TicketStatus } from '../../types/portal';

type BadgeVariant =
  | 'neutral'
  | 'brand'
  | 'blue'
  | 'amber'
  | 'emerald'
  | 'rose'
  | 'gold';

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'bg-slate-100 text-slate-700 ring-slate-200',
  brand: 'bg-brand-50 text-brand-800 ring-brand-200',
  blue: 'bg-blue-50 text-blue-700 ring-blue-200',
  amber: 'bg-gold-50 text-gold-700 ring-gold-200',
  emerald: 'bg-sage-50 text-sage-700 ring-sage-200',
  rose: 'bg-rose-50 text-rose-700 ring-rose-200',
  gold: 'bg-gold-50 text-gold-700 ring-gold-200',
};

export function Badge({
  children,
  variant = 'neutral',
  className = '',
}: {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

export function TicketStatusBadge({ status }: { status: TicketStatus }) {
  const map: Record<TicketStatus, { variant: BadgeVariant; dot: string }> = {
    Submitted: { variant: 'blue', dot: 'bg-blue-500' },
    'Under Review': { variant: 'brand', dot: 'bg-brand-600' },
    'In Progress': { variant: 'amber', dot: 'bg-gold-500' },
    Resolved: { variant: 'emerald', dot: 'bg-sage-500' },
    Closed: { variant: 'neutral', dot: 'bg-slate-400' },
  };
  const cfg = map[status];
  return (
    <Badge variant={cfg.variant}>
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} aria-hidden="true" />
      {status}
    </Badge>
  );
}

export function TicketPriorityBadge({ priority }: { priority: TicketPriority }) {
  const map: Record<TicketPriority, BadgeVariant> = {
    Low: 'neutral',
    Medium: 'brand',
    High: 'amber',
    Urgent: 'rose',
  };
  return <Badge variant={map[priority]}>{priority}</Badge>;
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const map: Record<OrderStatus, { variant: BadgeVariant; dot: string }> = {
    Confirmed: { variant: 'blue', dot: 'bg-blue-500' },
    Preparing: { variant: 'amber', dot: 'bg-gold-500' },
    'Ready for Pickup': { variant: 'emerald', dot: 'bg-sage-500 animate-pulse' },
    Completed: { variant: 'neutral', dot: 'bg-slate-400' },
  };
  const cfg = map[status];
  return (
    <Badge variant={cfg.variant}>
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} aria-hidden="true" />
      {status}
    </Badge>
  );
}

export function DietaryIndicator({ dietary }: { dietary: DietaryType }) {
  const colorMap: Record<DietaryType, { border: string; dot: string; label: string }> = {
    Veg: { border: 'border-emerald-600', dot: 'bg-emerald-600', label: 'Veg' },
    Egg: { border: 'border-amber-600', dot: 'bg-amber-600', label: 'Egg' },
    'Non-Veg': { border: 'border-rose-600', dot: 'bg-rose-600', label: 'Non-Veg' },
  };
  const cfg = colorMap[dietary];
  return (
    <span
      className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600"
      title={cfg.label}
    >
      <span
        className={`flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border ${cfg.border}`}
        aria-hidden="true"
      >
        <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
      </span>
      <span>{cfg.label}</span>
    </span>
  );
}
