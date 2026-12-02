import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  ClipboardList,
  GraduationCap,
  Headset,
  Megaphone,
  MessageSquarePlus,
  RefreshCw,
  Ticket,
  UtensilsCrossed,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CardCornerRibbon,
  ServiceCardBottomRibbon,
  WelcomeBannerRibbons,
} from '../components/branding/RibbonDecor';
import { SmruLogo } from '../components/branding/SmruLogo';
import {
  Badge,
  OrderStatusBadge,
  TicketPriorityBadge,
  TicketStatusBadge,
} from '../components/ui/Badge';
import { Card, CardHeader } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { Modal } from '../components/ui/Modal';
import { useAuth } from '../context/authStore';
import { usePortal } from '../context/portalStore';
import { formatMaskedPhone } from '../services/authService';
import { computeInitials, FALLBACK_DEMO_NAME } from '../services/profileService';
import type { PortalAnnouncement } from '../types/portal';
import { formatCurrency, formatDateTime } from '../utils/formatters';

export function DashboardPage() {
  const navigate = useNavigate();
  const { profile, session } = useAuth();
  const { tickets, orders, announcements, cartCount, reorderOrder } = usePortal();

  const [selectedAnnouncement, setSelectedAnnouncement] =
    useState<PortalAnnouncement | null>(null);

  const displayName = profile?.fullName?.trim() || FALLBACK_DEMO_NAME;
  const displayInitials = profile?.initials || computeInitials(displayName);

  const openTicketsCount = tickets.filter(
    (t) =>
      t.status === 'Submitted' ||
      t.status === 'Under Review' ||
      t.status === 'In Progress',
  ).length;
  const resolvedTicketsCount = tickets.filter(
    (t) => t.status === 'Resolved' || t.status === 'Closed',
  ).length;
  const readyOrdersCount = orders.filter((o) => o.status === 'Ready for Pickup').length;

  const recentTickets = tickets.slice(0, 3);
  const recentOrders = orders.slice(0, 2);

  const announcementCategoryBadge: Record<
    PortalAnnouncement['category'],
    'brand' | 'emerald' | 'gold' | 'amber'
  > = {
    'Campus Dining': 'gold',
    'Student Support': 'brand',
    'Campus Facilities': 'emerald',
    Transport: 'amber',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="space-y-6"
    >
      {/* Welcome Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#123B68] via-[#174A80] to-[#1E5C9A] text-white shadow-[0_12px_30px_-12px_rgba(18,59,104,0.45)]">
        <WelcomeBannerRibbons />

        <div className="relative z-10 flex flex-col justify-between gap-6 px-6 py-7 sm:px-8 sm:py-8 lg:flex-row lg:items-center lg:gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
                <SmruLogo size="sm" className="h-9 w-9" />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#278568] px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow-2xs">
                  ST. MARY&apos;S REHABILITATION UNIVERSITY
                </span>
                <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-[#FDE7C4] ring-1 ring-white/20">
                  {profile?.yearOfStudy ?? 'Demo Preview'}
                  {profile?.semester ? ` · ${profile.semester}` : ''}
                </span>
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Welcome back, <span className="text-[#F2A23A]">{displayName}!</span>
              </h2>
              <p className="mt-1.5 text-sm font-medium text-blue-50/95">
                Your campus services, all in one place.
              </p>
              {profile ? (
                <p className="mt-1.5 text-xs text-blue-100/85">
                  {profile.course} · {profile.department}
                </p>
              ) : (
                <p className="mt-1.5 text-xs text-blue-100/85">
                  Demo Preview Mode ·{' '}
                  <Link
                    to="/profile"
                    className="font-semibold text-[#F7B652] underline-offset-2 hover:underline"
                  >
                    Register your student profile
                  </Link>
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
            <Link
              to="/canteen"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#F2A23A] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#E09129] focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              <UtensilsCrossed className="h-4 w-4 shrink-0" />
              <span>Campus Canteen</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
            <Link
              to="/raise-ticket"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-white/12 px-5 py-2.5 text-xs font-semibold text-white ring-1 ring-white/30 transition-all hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-[#F2A23A] focus-visible:outline-none"
            >
              <MessageSquarePlus className="h-4 w-4 shrink-0" />
              <span>Raise Support Ticket</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Service Cards */}
      <section aria-label="Campus services" className="grid gap-5 md:grid-cols-3">
        {/* 1. Campus Canteen — Green Accent */}
        <Link
          to="/canteen"
          className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE7EE] bg-white p-5 pb-9 shadow-[0_4px_20px_-8px_rgba(18,59,104,0.09)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#278568]/45 hover:shadow-[0_12px_28px_-10px_rgba(39,133,104,0.22)] focus-visible:ring-2 focus-visible:ring-[#278568] focus-visible:outline-none sm:p-6 sm:pb-9"
        >
          <UtensilsCrossed
            aria-hidden="true"
            className="pointer-events-none absolute right-4 bottom-7 h-16 w-16 text-[#278568]/[0.07] transition-transform duration-200 group-hover:scale-105"
          />
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E9F5F0] text-[#278568] ring-1 ring-[#278568]/20">
                <UtensilsCrossed className="h-5 w-5" />
              </div>
              {cartCount > 0 ? (
                <Badge variant="gold">{cartCount} in tray</Badge>
              ) : readyOrdersCount > 0 ? (
                <Badge variant="emerald">{readyOrdersCount} ready (demo)</Badge>
              ) : (
                <Badge variant="neutral">Sample Menu</Badge>
              )}
            </div>
            <h3 className="mt-4 font-display text-base font-bold text-[#18334F]">
              Campus Canteen
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              Browse sample breakfast, meals, snacks, and beverages with express pickup demos.
            </p>
          </div>

          <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-[#18334F] group-hover:text-[#278568]">
            <span>Browse Menu &amp; Order</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </div>

          <ServiceCardBottomRibbon accent="green" />
        </Link>

        {/* 2. Raise Support Ticket — Blue Accent */}
        <Link
          to="/raise-ticket"
          className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE7EE] bg-white p-5 pb-9 shadow-[0_4px_20px_-8px_rgba(18,59,104,0.09)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2A72BA]/45 hover:shadow-[0_12px_28px_-10px_rgba(18,59,104,0.22)] focus-visible:ring-2 focus-visible:ring-[#123B68] focus-visible:outline-none sm:p-6 sm:pb-9"
        >
          <Headset
            aria-hidden="true"
            className="pointer-events-none absolute right-4 bottom-7 h-16 w-16 text-[#2A72BA]/[0.07] transition-transform duration-200 group-hover:scale-105"
          />
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FC] text-[#1D5A9B] ring-1 ring-[#1D5A9B]/20">
                <MessageSquarePlus className="h-5 w-5" />
              </div>
              <Badge variant="brand">7 Demo Categories</Badge>
            </div>
            <h3 className="mt-4 font-display text-base font-bold text-[#18334F]">
              Raise Support Ticket
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              Submit demonstration IT, hostel maintenance, library, dining, or transport requests.
            </p>
          </div>

          <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-[#18334F] group-hover:text-[#123B68]">
            <span>Submit a Request</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </div>

          <ServiceCardBottomRibbon accent="blue" />
        </Link>

        {/* 3. Track My Tickets — Orange Accent */}
        <Link
          to="/track-ticket"
          className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE7EE] bg-white p-5 pb-9 shadow-[0_4px_20px_-8px_rgba(18,59,104,0.09)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F2A23A]/55 hover:shadow-[0_12px_28px_-10px_rgba(242,162,58,0.25)] focus-visible:ring-2 focus-visible:ring-[#F2A23A] focus-visible:outline-none sm:p-6 sm:pb-9"
        >
          <ClipboardList
            aria-hidden="true"
            className="pointer-events-none absolute right-4 bottom-7 h-16 w-16 text-[#F2A23A]/[0.09] transition-transform duration-200 group-hover:scale-105"
          />
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FEF5E7] text-[#D98219] ring-1 ring-[#F2A23A]/25">
                <ClipboardList className="h-5 w-5" />
              </div>
              <Badge variant={openTicketsCount > 0 ? 'amber' : 'emerald'}>
                {openTicketsCount > 0
                  ? `${openTicketsCount} active (demo)`
                  : `${resolvedTicketsCount} resolved (demo)`}
              </Badge>
            </div>
            <h3 className="mt-4 font-display text-base font-bold text-[#18334F]">
              Track My Tickets
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              View ticket progression timelines, status updates, and demonstration staff remarks.
            </p>
          </div>

          <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-[#18334F] group-hover:text-[#D98219]">
            <span>Open Ticket Tracker</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </div>

          <ServiceCardBottomRibbon accent="orange" />
        </Link>
      </section>

      {/* Primary Data Row: Recent Support Tickets + Student Profile Summary */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Recent Support Tickets */}
        <Card className="lg:col-span-7">
          <CardHeader
            title="Recent Support Tickets"
            subtitle="Click any ticket to inspect its status timeline (demo data)"
            action={
              <Link
                to="/track-ticket"
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#123B68] transition-colors hover:bg-[#EAF3F7]"
              >
                <span>View all</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
          <div className="p-4 sm:p-5">
            {recentTickets.length === 0 ? (
              <EmptyState
                icon={ClipboardList}
                title="No demo tickets raised yet"
                description="Tickets you submit will be associated with your demo profile and appear here."
                action={
                  <Link
                    to="/raise-ticket"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#123B68] px-4 py-2 text-xs font-semibold text-white hover:bg-[#174A80]"
                  >
                    Raise Your First Ticket
                  </Link>
                }
              />
            ) : (
              <div className="space-y-3">
                {recentTickets.map((ticket) => (
                  <button
                    key={ticket.id}
                    type="button"
                    onClick={() => navigate(`/track-ticket?ticketId=${ticket.id}`)}
                    className="group flex w-full items-center justify-between gap-3 rounded-xl border border-[#E2ECF2] bg-[#F8FBFD] p-3.5 text-left transition-all hover:border-[#1D5A9B]/40 hover:bg-white hover:shadow-xs focus-visible:ring-2 focus-visible:ring-[#123B68] focus-visible:outline-none"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FC] text-[#1D5A9B]">
                        <Ticket className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#123B68]">
                            {ticket.id}
                          </span>
                          <TicketPriorityBadge priority={ticket.priority} />
                        </div>
                        <p className="truncate text-sm font-semibold text-[#18334F] group-hover:text-[#123B68]">
                          {ticket.subject}
                        </p>
                        <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
                          <Calendar className="h-3 w-3 text-slate-400" />
                          <span>
                            {ticket.category} · {formatDateTime(ticket.updatedAt)}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <TicketStatusBadge status={ticket.status} />
                      <ArrowRight className="hidden h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#123B68] sm:block" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </Card>

        {/* Student Profile Summary */}
        <Card className="relative overflow-hidden lg:col-span-5">
          <CardHeader
            title="Student Profile"
            subtitle={profile ? 'Saved demonstration profile' : 'Fallback demo profile preview'}
            action={
              <Link
                to="/profile"
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#123B68] transition-colors hover:bg-[#EAF3F7]"
              >
                <span>{profile ? 'Edit Profile' : 'Register'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
          <div className="relative z-10 space-y-5 p-5 pb-12">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#123B68] font-display text-lg font-bold text-white shadow-sm ring-4 ring-[#EAF3F7]">
                {displayInitials}
              </div>
              <div className="min-w-0">
                <p className="truncate font-display text-base font-bold text-[#18334F]">
                  {displayName}
                </p>
                <p className="mt-0.5 truncate text-xs text-slate-500">
                  {profile
                    ? `${profile.yearOfStudy} · ${profile.course}`
                    : 'Demo Preview · Register profile'}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                  {profile
                    ? formatMaskedPhone(profile.phoneNumber)
                    : session
                      ? formatMaskedPhone(session.phoneNumber)
                      : 'Demo Mode'}
                </p>
              </div>
            </div>

            <dl className="space-y-2.5 text-xs">
              <div className="flex items-start justify-between gap-3">
                <dt className="flex shrink-0 items-center gap-2 font-medium text-slate-500">
                  <GraduationCap className="h-4 w-4 text-[#123B68]" />
                  Course:
                </dt>
                <dd className="text-right font-semibold text-[#18334F]">
                  {profile?.course ?? 'Not registered (Demo)'}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="flex shrink-0 items-center gap-2 font-medium text-slate-500">
                  <Building2 className="h-4 w-4 text-[#123B68]" />
                  Department:
                </dt>
                <dd className="text-right font-semibold text-[#18334F]">
                  {profile?.department ?? "St. Mary's Rehabilitation University"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 font-medium text-slate-500">
                  <Calendar className="h-4 w-4 text-[#123B68]" />
                  Year:
                </dt>
                <dd className="font-semibold text-[#18334F]">
                  {profile?.yearOfStudy ?? 'Demo Preview'}
                </dd>
              </div>
              {profile?.semester && (
                <div className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 font-medium text-slate-500">
                    <BookOpen className="h-4 w-4 text-[#123B68]" />
                    Semester:
                  </dt>
                  <dd className="font-semibold text-[#18334F]">{profile.semester}</dd>
                </div>
              )}
            </dl>
          </div>
          <CardCornerRibbon />
        </Card>
      </div>

      {/* Secondary Row: Recent Canteen Orders & Sample Announcements */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader
            title="Recent Canteen Orders"
            subtitle="Sample dining orders & pickup tokens (demo data)"
            action={
              <Link
                to="/canteen?tab=orders"
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#123B68] transition-colors hover:bg-[#EAF3F7]"
              >
                <span>Order history</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
          <div className="p-4 sm:p-5">
            {recentOrders.length === 0 ? (
              <EmptyState
                icon={UtensilsCrossed}
                title="No demo canteen orders yet"
                description="Explore the sample canteen menu and place a demonstration order."
                action={
                  <Link
                    to="/canteen"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#123B68] px-4 py-2 text-xs font-semibold text-white hover:bg-[#174A80]"
                  >
                    Browse Menu
                  </Link>
                }
              />
            ) : (
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-[#E2ECF2] bg-[#F8FBFD] p-3.5 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#18334F]">
                          {order.id}
                        </span>
                        <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-[#123B68] ring-1 ring-slate-200">
                          Token {order.tokenNumber}
                        </span>
                        <OrderStatusBadge status={order.status} />
                      </div>
                      <p className="truncate text-xs font-medium text-slate-700">
                        {order.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {order.pickupSlot} · {formatCurrency(order.total)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        reorderOrder(order);
                        navigate('/canteen');
                      }}
                      className="inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#D7E4EC] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#18334F] transition-colors hover:border-[#123B68]/40 hover:bg-[#EAF3F7] focus-visible:ring-2 focus-visible:ring-[#123B68] focus-visible:outline-none"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Reorder
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader
            title="Sample Announcements"
            subtitle="Demonstration notices (not official circulars)"
            action={
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF3F7] text-[#123B68]">
                <Megaphone className="h-4 w-4" />
              </span>
            }
          />
          <div className="divide-y divide-slate-100 p-2">
            {announcements.slice(0, 3).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedAnnouncement(item)}
                className="flex w-full flex-col gap-1.5 rounded-xl p-3 text-left transition-colors hover:bg-[#F4F9FC] focus-visible:ring-2 focus-visible:ring-[#123B68] focus-visible:outline-none"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={announcementCategoryBadge[item.category]}>
                    {item.category}
                  </Badge>
                  <span className="text-[11px] font-medium text-slate-400">{item.date}</span>
                </div>
                <p className="text-sm font-semibold text-[#18334F]">{item.title}</p>
                <p className="line-clamp-2 text-xs leading-relaxed text-slate-500">
                  {item.summary}
                </p>
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* Announcement Detail Modal */}
      <Modal
        open={Boolean(selectedAnnouncement)}
        onClose={() => setSelectedAnnouncement(null)}
        title={selectedAnnouncement?.title ?? ''}
        subtitle={
          selectedAnnouncement
            ? `${selectedAnnouncement.issuedBy} · ${selectedAnnouncement.date}`
            : undefined
        }
      >
        {selectedAnnouncement && (
          <div className="space-y-4">
            <Badge variant={announcementCategoryBadge[selectedAnnouncement.category]}>
              {selectedAnnouncement.category}
            </Badge>
            <p className="text-sm leading-relaxed text-slate-700">
              {selectedAnnouncement.details}
            </p>
            <div className="rounded-xl bg-[#EAF3F7] p-3 text-xs text-slate-600">
              Sample content for UI/UX prototype demonstration. Refer to official university
              channels for verified announcements.
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setSelectedAnnouncement(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <Link
                to="/raise-ticket"
                onClick={() => setSelectedAnnouncement(null)}
                className="rounded-xl bg-[#123B68] px-4 py-2 text-xs font-semibold text-white hover:bg-[#174A80]"
              >
                Ask Helpdesk
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </motion.div>
  );
}
