import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  LogOut,
  Menu,
  MessageSquarePlus,
  RotateCcw,
  Search,
  Settings,
  Trash2,
  UserCircle,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/authStore';
import { usePortal } from '../../context/portalStore';
import { formatMaskedPhone } from '../../services/authService';
import { computeInitials, FALLBACK_DEMO_NAME } from '../../services/profileService';
import { formatCurrency } from '../../utils/formatters';
import { SmruLogo } from '../branding/SmruLogo';

interface RouteMeta {
  title: string;
  breadcrumb: string;
}

const ROUTE_META: Record<string, RouteMeta> = {
  '/': { title: 'Student Dashboard', breadcrumb: 'Overview' },
  '/canteen': { title: 'Campus Canteen', breadcrumb: 'Canteen & Dining' },
  '/raise-ticket': { title: 'Raise Support Ticket', breadcrumb: 'Raise Ticket' },
  '/track-ticket': { title: 'Track Tickets', breadcrumb: 'Track Ticket' },
  '/profile': { title: 'Student Profile', breadcrumb: 'Profile' },
  '/settings': { title: 'Portal Settings', breadcrumb: 'Settings' },
};

export function TopNavbar({ onOpenMobileMenu }: { onOpenMobileMenu: () => void }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { profile, logout } = useAuth();
  const {
    notifications,
    unreadNotificationsCount,
    markNotificationRead,
    markAllNotificationsRead,
    clearNotifications,
    tickets,
    menuItems,
    resetDemoData,
  } = usePortal();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const meta = ROUTE_META[location.pathname] ?? {
    title: 'SMRU Student Services Portal',
    breadcrumb: 'Portal',
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (searchRef.current && !searchRef.current.contains(target)) setSearchOpen(false);
      if (mobileSearchRef.current && !mobileSearchRef.current.contains(target)) {
        setSearchOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { tickets: [], menu: [] };
    return {
      tickets: tickets
        .filter(
          (t) =>
            t.id.toLowerCase().includes(q) ||
            t.subject.toLowerCase().includes(q) ||
            t.category.toLowerCase().includes(q),
        )
        .slice(0, 4),
      menu: menuItems
        .filter(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.category.toLowerCase().includes(q),
        )
        .slice(0, 4),
    };
  }, [searchQuery, tickets, menuItems]);

  const hasSearchMatches =
    searchResults.tickets.length > 0 || searchResults.menu.length > 0;

  const displayName = profile?.fullName?.trim() || FALLBACK_DEMO_NAME;
  const displayInitials = profile?.initials || computeInitials(displayName);
  const displaySubtitle = profile
    ? `${profile.yearOfStudy} · ${formatMaskedPhone(profile.phoneNumber)}`
    : 'Demo Preview';

  const renderSearchResultsList = (onPickResult: () => void) =>
    !hasSearchMatches ? (
      <div className="p-4 text-center text-xs text-slate-500">
        No matching demo tickets or menu items for &ldquo;{searchQuery}&rdquo;.
      </div>
    ) : (
      <div className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
        {searchResults.tickets.length > 0 && (
          <div className="p-2">
            <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Demo Support Tickets
            </p>
            {searchResults.tickets.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  onPickResult();
                  setSearchQuery('');
                  navigate(`/track-ticket?ticketId=${t.id}`);
                }}
                className="flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-slate-50"
              >
                <ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-slate-900">{t.subject}</p>
                  <p className="font-mono text-[11px] text-slate-500">
                    {t.id} · {t.status}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
        {searchResults.menu.length > 0 && (
          <div className="p-2">
            <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Sample Canteen Menu
            </p>
            {searchResults.menu.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  onPickResult();
                  setSearchQuery('');
                  navigate(`/canteen?search=${encodeURIComponent(m.name)}`);
                }}
                className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-slate-50"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <UtensilsCrossed className="h-4 w-4 shrink-0 text-gold-600" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-900">{m.name}</p>
                    <p className="text-[11px] text-slate-500">{m.category}</p>
                  </div>
                </div>
                <span className="shrink-0 text-xs font-semibold text-brand-900">
                  {formatCurrency(m.price)}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    );

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile Trigger + Compact Brand Mark + Title & Breadcrumb */}
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-brand-900 focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:outline-none lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link
            to="/"
            aria-label="SMRU Home"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white p-1 lg:hidden"
          >
            <SmruLogo size="sm" className="h-7 w-7" />
          </Link>

          <div className="min-w-0">
            <nav
              aria-label="Breadcrumb"
              className="hidden items-center gap-1 text-[11px] font-medium text-slate-400 sm:flex"
            >
              <Link to="/" className="hover:text-brand-800">
                SMRU Portal
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-slate-600">{meta.breadcrumb}</span>
            </nav>
            <div className="flex items-center gap-2">
              <h1 className="truncate font-display text-sm font-bold text-brand-900 sm:text-base lg:text-lg">
                {meta.title}
              </h1>
              <span className="hidden shrink-0 whitespace-nowrap rounded-md bg-gold-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-gold-700 ring-1 ring-gold-200 sm:inline-flex">
                Demo Prototype
              </span>
            </div>
          </div>
        </div>

        {/* Center/Right: Search + Notifications + Profile Menu */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3.5">
          {/* Desktop & Tablet Quick Search */}
          <div ref={searchRef} className="relative hidden md:block">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="Search tickets or menu..."
                aria-label="Search portal"
                className="w-60 rounded-xl border border-slate-200 bg-smru-bg py-2 pr-8 pl-10 text-sm text-slate-800 placeholder:text-slate-400 transition-all focus:w-72 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100 focus:outline-none lg:w-72 lg:focus:w-84"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 text-slate-400 hover:text-slate-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <AnimatePresence>
              {searchOpen && searchQuery.trim().length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.14 }}
                  className="absolute right-0 z-40 mt-2 w-84 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
                >
                  {renderSearchResultsList(() => setSearchOpen(false))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Search Toggle */}
          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen((prev) => !prev);
              setNotifOpen(false);
              setProfileOpen(false);
            }}
            aria-label={mobileSearchOpen ? 'Close search' : 'Search portal'}
            aria-expanded={mobileSearchOpen}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:outline-none md:hidden ${
              mobileSearchOpen
                ? 'border-brand-300 bg-brand-50 text-brand-900'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-brand-900'
            }`}
          >
            {mobileSearchOpen ? <X className="h-[18px] w-[18px]" /> : <Search className="h-[18px] w-[18px]" />}
          </button>

          {/* Notifications Dropdown */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                setProfileOpen(false);
              }}
              aria-label="Open notifications"
              aria-expanded={notifOpen}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-brand-900 focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:outline-none"
            >
              <Bell className="h-[18px] w-[18px]" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-500 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>

            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 z-40 mt-2 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl sm:w-96"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                    <div>
                      <p className="font-display text-sm font-semibold text-slate-900">
                        Sample Notifications
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {unreadNotificationsCount} unread demo update(s)
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      {unreadNotificationsCount > 0 && (
                        <button
                          type="button"
                          onClick={markAllNotificationsRead}
                          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-brand-800 hover:bg-brand-50"
                        >
                          <CheckCheck className="h-3.5 w-3.5" />
                          Mark read
                        </button>
                      )}
                      {notifications.length > 0 && (
                        <button
                          type="button"
                          onClick={clearNotifications}
                          aria-label="Clear all notifications"
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="px-4 py-8 text-center text-xs text-slate-500">
                        You&apos;re all caught up. No demo notifications right now.
                      </div>
                    ) : (
                      notifications.map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => {
                            markNotificationRead(n.id);
                            setNotifOpen(false);
                            navigate(n.linkTo);
                          }}
                          className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-slate-50 ${
                            n.read ? 'bg-white' : 'bg-brand-50'
                          }`}
                        >
                          <span
                            className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                              n.read ? 'bg-slate-200' : 'bg-brand-700'
                            }`}
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-slate-900">{n.title}</p>
                            <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                              {n.message}
                            </p>
                            <p className="mt-1 text-[11px] text-slate-400">{n.timestamp}</p>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Student Profile Dropdown */}
          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setProfileOpen((prev) => !prev);
                setNotifOpen(false);
              }}
              aria-label="Student profile menu"
              aria-expanded={profileOpen}
              className={`flex h-10 items-center gap-2.5 rounded-xl border py-1 pr-2.5 pl-1.5 transition-all focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:outline-none ${
                profileOpen
                  ? 'border-brand-300 bg-brand-50/60 shadow-2xs'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-900 font-display text-xs font-semibold text-white">
                {displayInitials}
              </div>
              <div className="hidden text-left sm:block">
                <p className="max-w-[145px] truncate text-xs font-semibold leading-none text-slate-900">
                  {displayName}
                </p>
                <p className="mt-1 whitespace-nowrap text-[10px] leading-none text-slate-500">
                  {displaySubtitle}
                </p>
              </div>
              <ChevronDown
                className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-150 ${
                  profileOpen ? 'rotate-180 text-brand-700' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 z-40 mt-2 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
                >
                  <div className="border-b border-slate-100 bg-smru-bg px-4 py-3">
                    <p className="text-xs font-semibold text-slate-900">{displayName}</p>
                    <p className="truncate text-[11px] text-slate-500">
                      {profile?.course ?? 'Demo Student Preview'}
                    </p>
                    {profile && (
                      <p className="mt-1.5 inline-block rounded-md bg-brand-50 px-1.5 py-0.5 text-[10px] font-medium text-brand-900">
                        {profile.yearOfStudy}
                        {profile.semester ? ` · ${profile.semester}` : ''}
                      </p>
                    )}
                  </div>
                  <div className="p-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate('/profile');
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-brand-900"
                    >
                      <UserCircle className="h-4 w-4 text-slate-400" />
                      Student Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate('/raise-ticket');
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-brand-900"
                    >
                      <MessageSquarePlus className="h-4 w-4 text-slate-400" />
                      Raise Support Ticket
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate('/settings');
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-brand-900"
                    >
                      <Settings className="h-4 w-4 text-slate-400" />
                      Portal Settings
                    </button>
                  </div>
                  <div className="space-y-0.5 border-t border-slate-100 p-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        resetDemoData();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-gold-700 transition-colors hover:bg-gold-50"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Reset Demonstration Data
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        logout();
                        navigate('/login', { replace: true });
                      }}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-rose-700 transition-colors hover:bg-rose-50"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Expandable Mobile Search Bar */}
      <AnimatePresence>
        {mobileSearchOpen && (
          <motion.div
            ref={mobileSearchRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.16 }}
            className="border-t border-slate-100 bg-white px-4 py-2.5 md:hidden"
          >
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                autoFocus
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="Search tickets or menu..."
                aria-label="Search portal mobile"
                className="w-full rounded-xl border border-slate-200 bg-smru-bg py-2 pr-8 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear mobile search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {searchQuery.trim().length > 0 && (
              <div className="mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                {renderSearchResultsList(() => {
                  setSearchOpen(false);
                  setMobileSearchOpen(false);
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
