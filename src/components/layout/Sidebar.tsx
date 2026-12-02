import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  MessageSquarePlus,
  Settings,
  UserCircle,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/authStore';
import { usePortal } from '../../context/portalStore';
import { SidebarBottomRibbon } from '../branding/RibbonDecor';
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
    (t) =>
      t.status === 'Submitted' ||
      t.status === 'Under Review' ||
      t.status === 'In Progress',
  ).length;

  const primaryNav: NavItem[] = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/canteen', label: 'Campus Canteen', icon: UtensilsCrossed, badge: cartCount || undefined },
    { to: '/raise-ticket', label: 'Raise Ticket', icon: MessageSquarePlus },
    {
      to: '/track-ticket',
      label: 'Track My Tickets',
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
      className={`relative z-10 flex h-18 items-center border-b border-white/10 px-4 ${
        isCompact ? 'justify-center' : 'justify-between'
      }`}
    >
      <NavLink
        to="/"
        onClick={onCloseMobile}
        className="flex min-w-0 items-center gap-3 focus:outline-none"
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-xs">
          <SmruLogo size="sm" className="h-8 w-8" />
        </div>
        {!isCompact && (
          <div className="min-w-0">
            <p className="truncate font-display text-xs font-bold leading-tight text-white">
              St. Mary&apos;s Rehabilitation
            </p>
            <p className="truncate font-display text-xs font-bold leading-tight text-white">
              University
            </p>
            <p className="truncate text-[10px] font-medium text-blue-200/80">
              Student Services Portal
            </p>
          </div>
        )}
      </NavLink>

      <button
        type="button"
        onClick={onCloseMobile}
        aria-label="Close navigation menu"
        className="rounded-lg p-1.5 text-blue-100 hover:bg-white/10 hover:text-white lg:hidden"
      >
        <X className="h-5 w-5" />
      </button>
    </div>
  );

  const renderNavSection = (title: string, items: NavItem[], isCompact: boolean) => (
    <div className="space-y-1">
      {!isCompact && (
        <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-blue-200/60">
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
                  ? 'bg-gradient-to-r from-[#225C99] to-[#1A4B80] text-white shadow-sm ring-1 ring-white/20'
                  : 'text-blue-100/85 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                    isActive ? 'text-gold-300' : 'text-blue-200/75 group-hover:text-white'
                  }`}
                />
                {!isCompact && <span className="flex-1 truncate">{item.label}</span>}
                {!isCompact && item.badge !== undefined && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[#2A72BA] text-white'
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
        className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-300 transition-colors hover:bg-rose-500/15 hover:text-rose-200 ${
          isCompact ? 'justify-center' : ''
        }`}
      >
        <LogOut className="h-[18px] w-[18px] shrink-0 text-rose-400 group-hover:text-rose-200" />
        {!isCompact && <span className="flex-1 text-left">Logout</span>}
      </button>
    </div>
  );

  const renderFooter = () => (
    <div className="relative z-10 border-t border-white/10 p-3 pb-16">
      <button
        type="button"
        onClick={onToggleCollapse}
        className="hidden w-full items-center justify-center gap-2 rounded-xl bg-white/8 py-2 text-xs font-medium text-blue-100/85 transition-colors hover:bg-white/15 hover:text-white lg:flex"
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
        className={`relative hidden shrink-0 flex-col overflow-hidden bg-gradient-to-b from-[#123B68] via-[#0F335B] to-[#0B2646] text-white shadow-xl transition-all duration-200 lg:flex ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        {renderBrandHeader(collapsed)}
        <nav
          aria-label="Primary navigation"
          className="relative z-10 flex-1 space-y-6 overflow-y-auto px-3 py-5"
        >
          {renderNavSection('Campus Services', primaryNav, collapsed)}
          {renderAccountActions(collapsed)}
        </nav>
        {renderFooter()}
        <SidebarBottomRibbon />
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
              className="fixed inset-0 bg-[#0B2646]/60 backdrop-blur-[2px]"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="relative z-10 flex w-72 max-w-[85vw] flex-col overflow-hidden bg-gradient-to-b from-[#123B68] via-[#0F335B] to-[#0B2646] text-white shadow-2xl"
            >
              {renderBrandHeader(false)}
              <nav
                aria-label="Mobile navigation"
                className="relative z-10 flex-1 space-y-6 overflow-y-auto px-3 py-5"
              >
                {renderNavSection('Campus Services', primaryNav, false)}
                {renderAccountActions(false)}
              </nav>
              <div className="relative z-10 px-4 pb-16 pt-2 text-[11px] text-blue-200/70">
                Demo Prototype · Local Browser Data
              </div>
              <SidebarBottomRibbon />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
