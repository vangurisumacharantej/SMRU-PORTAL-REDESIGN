import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Building2,
  ClipboardList,
  GraduationCap,
  Megaphone,
  MessageSquarePlus,
  PencilLine,
  RefreshCw,
  UtensilsCrossed,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
import { formatCurrency, formatShortDate } from '../utils/formatters';

export function DashboardPage() {
  const navigate = useNavigate();
  const { profile, session } = useAuth();
  const {
    tickets,
    orders,
    announcements,
    cartCount,
    reorderOrder,
  } = usePortal();

  const [selectedAnnouncement, setSelectedAnnouncement] =
    useState<PortalAnnouncement | null>(null);

  const displayName = profile?.fullName?.trim() || FALLBACK_DEMO_NAME;
  const displayInitials = profile?.initials || computeInitials(displayName);

  const openTicketsCount = tickets.filter(
    (t) => t.status === 'Submitted' || t.status === 'In Progress',
  ).length;
  const resolvedTicketsCount = tickets.filter(
    (t) => t.status === 'Resolved' || t.status === 'Closed',
  ).length;
  const readyOrdersCount = orders.filter((o) => o.status === 'Ready for Pickup').length;

  const recentTickets = tickets.slice(0, 4);
  const recentOrders = orders.slice(0, 3);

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
      {/* Welcome Hero Section */}
      <section className="overflow-hidden rounded-2xl border border-brand-800/30 bg-brand-900 text-white shadow-xs">
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-7 lg:flex-row lg:items-center lg:gap-8">
          <div className="flex items-start gap-4 sm:items-center sm:gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 shadow-sm sm:h-16 sm:w-16">
              <SmruLogo size="md" className="h-11 w-11 sm:h-13 sm:w-13" />
            </div>

            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-sage-500/25 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-sage-100 ring-1 ring-sage-200/35">
                  ST. MARY&apos;S REHABILITATION UNIVERSITY
                </span>
                <span className="inline-flex items-center rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-gold-300 ring-1 ring-white/15">
                  {profile?.yearOfStudy ?? 'Demo Preview'}
                  {profile?.semester ? ` · ${profile.semester}` : ''}
                </span>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-[28px]">
                  Welcome back, {displayName}!
                </h2>
                <p className="mt-1 text-sm font-medium text-brand-50/95">
                  Your campus services, all in one place.
                </p>
                {profile ? (
                  <p className="mt-1.5 text-xs leading-relaxed text-brand-100/90">
                    {profile.course} · {profile.department}
                  </p>
                ) : (
                  <p className="mt-1.5 text-xs text-brand-100/90">
                    Demo Preview Mode ·{' '}
                    <Link
                      to="/profile"
                      className="font-semibold text-gold-300 underline-offset-2 hover:underline"
                    >
                      Register your student profile
                    </Link>
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row lg:shrink-0">
            <Link
              to="/canteen"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-gold-500 px-4 py-2.5 text-xs font-semibold text-brand-950 transition-colors hover:bg-gold-400 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              <UtensilsCrossed className="h-4 w-4 shrink-0" />
              Campus Canteen
            </Link>
            <Link
              to="/raise-ticket"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-white/12 px-4 py-2.5 text-xs font-semibold text-white ring-1 ring-white/25 transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:outline-none"
            >
              <MessageSquarePlus className="h-4 w-4 shrink-0" />
              Raise Support Ticket
            </Link>
          </div>
        </div>
      </section>

      {/* Quick-Access Service Cards */}
      <section aria-label="Campus services" className="grid gap-4 md:grid-cols-3">
        <Link
          to="/canteen"
          className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-[0_10px_24px_-10px_rgba(23,59,112,0.16)] focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:outline-none sm:p-6"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-50 text-gold-700 ring-1 ring-gold-200">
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
            <h3 className="mt-4 font-display text-base font-semibold text-brand-900">
              Campus Canteen
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              Browse sample breakfast, meals, snacks, and beverages with demo counter pickup slots.
            </p>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs font-semibold text-brand-800 group-hover:text-brand-950">
            <span>Browse Menu &amp; Order</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </div>
        </Link>

        <Link
          to="/raise-ticket"
          className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-[0_10px_24px_-10px_rgba(23,59,112,0.16)] focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:outline-none sm:p-6"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-900 ring-1 ring-brand-200">
                <MessageSquarePlus className="h-5 w-5" />
              </div>
              <Badge variant="brand">7 Demo Categories</Badge>
            </div>
            <h3 className="mt-4 font-display text-base font-semibold text-brand-900">
              Raise Support Ticket
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              Log demonstration IT, hostel maintenance, library, dining, or transport requests.
            </p>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs font-semibold text-brand-800 group-hover:text-brand-950">
            <span>Submit a Request</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </div>
        </Link>

        <Link
          to="/track-ticket"
          className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-[0_10px_24px_-10px_rgba(23,59,112,0.16)] focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:outline-none sm:p-6"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sage-50 text-sage-700 ring-1 ring-sage-200">
                <ClipboardList className="h-5 w-5" />
              </div>
              <Badge variant={openTicketsCount > 0 ? 'amber' : 'emerald'}>
                {openTicketsCount > 0
                  ? `${openTicketsCount} active (demo)`
                  : `${resolvedTicketsCount} resolved (demo)`}
              </Badge>
            </div>
            <h3 className="mt-4 font-display text-base font-semibold text-brand-900">
              Track My Tickets
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              View ticket progression timelines, status updates, and demonstration staff remarks.
            </p>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs font-semibold text-brand-800 group-hover:text-brand-950">
            <span>Open Ticket Tracker</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </div>
        </Link>
      </section>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column: Recent Tickets & Recent Orders */}
        <div className="space-y-6 lg:col-span-7">
          <Card>
            <CardHeader
              title="Recent Support Tickets"
              subtitle="Sample demonstration records · Select a ticket to open its timeline"
              action={
                <div className="flex items-center gap-2">
                  <Badge variant="neutral">Demo Data</Badge>
                  <Link
                    to="/track-ticket"
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-brand-800 transition-colors hover:bg-brand-50 hover:text-brand-950"
                  >
                    View all <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              }
            />
            <div className="p-4 sm:p-5">
              {recentTickets.length === 0 ? (
                <EmptyState
                  icon={ClipboardList}
                  title="No demo tickets raised yet"
                  description="Tickets you submit will be associated with your student profile and appear here."
                  action={
                    <Link
                      to="/raise-ticket"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-brand-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-800"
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
                      className="group flex w-full flex-col gap-2.5 rounded-xl border border-slate-200/80 bg-smru-bg/60 p-3.5 text-left transition-all hover:border-brand-300 hover:bg-white hover:shadow-xs focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:outline-none"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-white px-2 py-0.5 font-mono text-xs font-bold text-brand-900 ring-1 ring-slate-200/90">
                            {ticket.id}
                          </span>
                          <TicketPriorityBadge priority={ticket.priority} />
                        </div>
                        <TicketStatusBadge status={ticket.status} />
                      </div>

                      <p className="text-sm font-semibold text-slate-900 group-hover:text-brand-900">
                        {ticket.subject}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/60 pt-2 text-xs">
                        <span className="text-slate-500">
                          {ticket.category} · Updated {formatShortDate(ticket.updatedAt)}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-brand-800 group-hover:text-brand-950">
                          View timeline
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Recent Canteen Orders"
              subtitle="Sample dining orders & pickup tokens (demo data)"
              action={
                <div className="flex items-center gap-2">
                  <Badge variant="neutral">Demo Data</Badge>
                  <Link
                    to="/canteen?tab=orders"
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-brand-800 transition-colors hover:bg-brand-50 hover:text-brand-950"
                  >
                    Order history <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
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
                      className="inline-flex items-center gap-1.5 rounded-xl bg-brand-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-800"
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
                      className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200/80 bg-smru-bg/60 p-3.5 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-slate-900">
                            {order.id}
                          </span>
                          <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-brand-900 ring-1 ring-slate-200">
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
                        className="inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-brand-300 hover:text-brand-900 focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:outline-none"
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
        </div>

        {/* Right Column: Student Profile Summary & Sample Announcements */}
        <div className="space-y-6 lg:col-span-5">
          <Card>
            <CardHeader
              title="Student Profile"
              subtitle={profile ? 'Saved demonstration profile' : 'Fallback demo profile preview'}
              action={
                <Link
                  to="/profile"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-brand-800 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-950"
                >
                  <PencilLine className="h-3.5 w-3.5" />
                  {profile ? 'Edit Profile' : 'Register Profile'}
                </Link>
              }
            />
            <div className="space-y-4 p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-900 font-display text-base font-bold text-white shadow-2xs">
                    {displayInitials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-base font-bold text-slate-900">
                      {displayName}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-slate-500">
                      {profile
                        ? formatMaskedPhone(profile.phoneNumber)
                        : session
                          ? formatMaskedPhone(session.phoneNumber)
                          : 'Demo Mode'}
                    </p>
                  </div>
                </div>
                <Badge variant={profile ? 'emerald' : 'gold'}>
                  {profile ? 'Demo Saved' : 'Fallback'}
                </Badge>
              </div>

              <dl className="divide-y divide-slate-200/70 rounded-xl border border-slate-200/70 bg-smru-bg/70 px-3.5 text-xs">
                <div className="flex items-start justify-between gap-3 py-3">
                  <dt className="flex shrink-0 items-center gap-1.5 font-medium text-slate-500">
                    <GraduationCap className="h-3.5 w-3.5 text-brand-700" />
                    Course
                  </dt>
                  <dd className="text-right font-semibold text-slate-900">
                    {profile?.course ?? 'Not yet registered (Demo)'}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3 py-3">
                  <dt className="flex shrink-0 items-center gap-1.5 font-medium text-slate-500">
                    <Building2 className="h-3.5 w-3.5 text-brand-700" />
                    Department
                  </dt>
                  <dd className="text-right font-semibold text-slate-900">
                    {profile?.department ?? "St. Mary's Rehabilitation University"}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-3">
                  <dt className="flex items-center gap-1.5 font-medium text-slate-500">
                    <BookOpen className="h-3.5 w-3.5 text-brand-700" />
                    Study Year
                  </dt>
                  <dd className="font-semibold text-slate-900">
                    {profile
                      ? `${profile.yearOfStudy}${profile.semester ? ` (${profile.semester})` : ''}`
                      : 'Demo Preview'}
                  </dd>
                </div>
              </dl>
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Sample Announcements"
              subtitle="Demonstration portal notices (not official university circulars)"
              action={
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-800">
                  <Megaphone className="h-4 w-4" />
                </span>
              }
            />
            <div className="divide-y divide-slate-100 p-2">
              {announcements.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedAnnouncement(item)}
                  className="flex w-full flex-col gap-1.5 rounded-xl p-3 text-left transition-colors hover:bg-smru-bg focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:outline-none"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={announcementCategoryBadge[item.category]}>
                      {item.category}
                    </Badge>
                    <span className="text-[11px] font-medium text-slate-400">{item.date}</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-500">
                    {item.summary}
                  </p>
                </button>
              ))}
            </div>
          </Card>
        </div>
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
            <div className="rounded-xl bg-smru-bg p-3 text-xs text-slate-500">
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
                className="rounded-xl bg-brand-900 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-800"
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
