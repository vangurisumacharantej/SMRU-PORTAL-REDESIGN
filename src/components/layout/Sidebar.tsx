import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  MessageSquarePlus,
  Settings,
  ShieldCheck,
  UserCircle,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/authStore';
import { usePortal } from '../../context/portalStore';
import { SmruLogo } from '../branding/SmruLogo';

export interface NavItem {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  badge?: number;
}

export function Sidebar({
  mobileOpen,
  onCloseMobile,
  collapsed,
  onToggleCollapse,
}: {
  mobileOpen: boolean;
  onCloseMobile: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}) {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { cartCount, tickets } = usePortal();
  const activeTicketsCount = tickets.filter(
    (t) => t.status === 'Submitted' || t.status === 'In Progress',
  ).length;

  const primaryNav: NavItem[] = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/canteen', label: 'Canteen', icon: UtensilsCrossed, badge: cartCount || undefined },
    { to: '/raise-ticket', label: 'Raise Ticket', icon: MessageSquarePlus },
    {
      to: '/track-ticket',
      label: 'Track Ticket',
      icon: ClipboardList,
      badge: activeTicketsCount || undefined,
    },
  ];

  const accountNav: NavItem[] = [
    { to: '/profile', label: 'Profile', icon: UserCircle },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  const handleLogout = () => {
    onCloseMobile();
    logout();
    navigate('/login', { replace: true });
  };

  const renderBrandHeader = (isCompact: boolean) => (
    <div
      className={`flex h-16 items-center border-b border-slate-200/80 px-3.5 ${
        isCompact ? 'justify-center' : 'justify-between'
      }`}
    >
      <NavLink
        to="/"
        onClick={onCloseMobile}
        className="flex min-w-0 items-center gap-2.5 focus:outline-none"
      >
        <SmruLogo size="sm" />
        {!isCompact && (
          <div className="min-w-0">
            <p className="truncate font-display text-xs font-bold leading-tight text-brand-900">
              St. Mary&apos;s Rehabilitation
            </p>
            <p className="truncate font-display text-xs font-bold leading-tight text-brand-900">
              University
            </p>
            <p className="truncate text-[10px] font-medium text-slate-500">
              Student Services Portal
            </p>
          </div>
        )}
      </NavLink>

      <button
        type="button"
        onClick={onCloseMobile}
        aria-label="Close navigation menu"
        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700 lg:hidden"
      >
        <X className="h-5 w-5" />
      </button>
    </div>
  );

  const renderNavSection = (title: string, items: NavItem[], isCompact: boolean) => (
    <div className="space-y-1">
      {!isCompact && (
        <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          {title}
        </p>
      )}
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            onClick={onCloseMobile}
            title={isCompact ? item.label : undefined}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                isCompact ? 'justify-center' : ''
              } ${
                isActive
                  ? 'bg-brand-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                    isActive ? 'text-gold-400' : 'text-slate-400 group-hover:text-brand-800'
                  }`}
                />
                {!isCompact && <span className="flex-1 truncate">{item.label}</span>}
                {!isCompact && item.badge !== undefined && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-brand-50 text-brand-900 ring-1 ring-brand-200/80'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
                {isCompact && item.badge !== undefined && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-gold-500" />
                )}
              </>
            )}
          </NavLink>
        );
      })}
    </div>
  );

  const renderAccountActions = (isCompact: boolean) => (
    <div className="space-y-1">
      {renderNavSection('Account', accountNav, isCompact)}
      <button
        type="button"
        onClick={handleLogout}
        title={isCompact ? 'Logout' : undefined}
        className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-700 transition-colors hover:bg-rose-50 ${
          isCompact ? 'justify-center' : ''
        }`}
      >
        <LogOut className="h-[18px] w-[18px] shrink-0 text-rose-500 group-hover:text-rose-700" />
        {!isCompact && <span className="flex-1 text-left">Logout</span>}
      </button>
    </div>
  );

  const renderFooter = (isCompact: boolean) => (
    <div className="border-t border-slate-200/80 p-3">
      {!isCompact ? (
        <div className="rounded-xl border border-slate-200/80 bg-smru-bg p-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-brand-900">
            <ShieldCheck className="h-4 w-4 text-sage-600" />
            <span>Demo Prototype</span>
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
            Independent SMRU frontend concept. All records stay local to your browser.
          </p>
        </div>
      ) : (
        <div
          className="flex justify-center py-1 text-sage-600"
          title="Independent SMRU frontend prototype"
        >
          <ShieldCheck className="h-5 w-5" />
        </div>
      )}

      <button
        type="button"
        onClick={onToggleCollapse}
        className="mt-2 hidden w-full items-center justify-center gap-2 rounded-lg py-1.5 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 lg:flex"
      >
        {collapsed ? (
          <ChevronRight className="h-4 w-4" />
        ) : (
          <>
            <ChevronLeft className="h-4 w-4" />
            <span>Collapse sidebar</span>
          </>
        )}
      </button>
    </div>
  );

  return (
    <>
      <aside
        className={`hidden shrink-0 flex-col border-r border-slate-200/90 bg-white transition-all duration-200 lg:flex ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        {renderBrandHeader(collapsed)}
        <nav aria-label="Primary navigation" className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
          {renderNavSection('Campus Services', primaryNav, collapsed)}
          {renderAccountActions(collapsed)}
        </nav>
        {renderFooter(collapsed)}
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px]"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="relative z-10 flex w-72 max-w-[85vw] flex-col bg-white shadow-2xl"
            >
              {renderBrandHeader(false)}
              <nav aria-label="Mobile navigation" className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
                {renderNavSection('Campus Services', primaryNav, false)}
                {renderAccountActions(false)}
              </nav>
              {renderFooter(false)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
