import { motion } from 'framer-motion';
import {
  Check,
  ClipboardList,
  Clock,
  FileText,
  MapPin,
  MessageSquare,
  Plus,
  Search,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { TicketPriorityBadge, TicketStatusBadge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { Modal } from '../components/ui/Modal';
import { usePortal } from '../context/portalStore';
import { TICKET_CATEGORIES } from '../data/mockData';
import type { SupportTicket, TicketCategory, TicketStatus } from '../types/portal';
import { formatDateTime, formatFileSize, formatShortDate } from '../utils/formatters';

const STATUS_FILTERS: ('All' | TicketStatus)[] = [
  'All',
  'Submitted',
  'Under Review',
  'In Progress',
  'Resolved',
  'Closed',
];

const TIMELINE_STEPS: TicketStatus[] = [
  'Submitted',
  'Under Review',
  'In Progress',
  'Resolved',
  'Closed',
];

export function TrackTicketPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { tickets, settings, addTicketComment, advanceDemoTicketStatus } = usePortal();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | TicketStatus>('All');
  const [categoryFilter, setCategoryFilter] = useState<'All' | TicketCategory>('All');
  const [followUpNote, setFollowUpNote] = useState('');

  const paramTicketId = searchParams.get('ticketId');
  const selectedTicketId = paramTicketId ?? tickets[0]?.id ?? null;
  const mobileDetailOpen = Boolean(paramTicketId);

  const countsByStatus = useMemo(() => {
    return {
      total: tickets.length,
      Submitted: tickets.filter((t) => t.status === 'Submitted').length,
      'Under Review': tickets.filter((t) => t.status === 'Under Review').length,
      'In Progress': tickets.filter((t) => t.status === 'In Progress').length,
      Resolved: tickets.filter((t) => t.status === 'Resolved').length,
      Closed: tickets.filter((t) => t.status === 'Closed').length,
    };
  }, [tickets]);

  const filteredTickets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tickets.filter((t) => {
      if (statusFilter !== 'All' && t.status !== statusFilter) return false;
      if (categoryFilter !== 'All' && t.category !== categoryFilter) return false;
      if (
        q &&
        !t.id.toLowerCase().includes(q) &&
        !t.subject.toLowerCase().includes(q) &&
        !t.description.toLowerCase().includes(q) &&
        !t.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [tickets, statusFilter, categoryFilter, searchQuery]);

  const selectedTicket: SupportTicket | undefined = useMemo(() => {
    return (
      tickets.find((t) => t.id === selectedTicketId) ??
      filteredTickets[0] ??
      undefined
    );
  }, [tickets, selectedTicketId, filteredTickets]);

  const handleSelectTicket = (ticketId: string) => {
    const next = new URLSearchParams(searchParams);
    next.set('ticketId', ticketId);
    setSearchParams(next, { replace: true });
  };

  const handleCloseMobileDetail = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('ticketId');
    setSearchParams(next, { replace: true });
  };

  const handlePostComment = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedTicket || !followUpNote.trim()) return;
    addTicketComment(selectedTicket.id, followUpNote);
    setFollowUpNote('');
  };

  const renderDetailContent = (ticket: SupportTicket) => {
    const currentStepIndex = TIMELINE_STEPS.indexOf(ticket.status);

    return (
      <div className="space-y-6">
        {/* Header Metadata */}
        <div className="space-y-3 border-b border-slate-100 pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold text-brand-800">{ticket.id}</span>
            <div className="flex items-center gap-2">
              <TicketPriorityBadge priority={ticket.priority} />
              <TicketStatusBadge status={ticket.status} />
            </div>
          </div>

          <h2 className="font-display text-lg font-bold leading-snug text-slate-900">
            {ticket.subject}
          </h2>

          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <ClipboardList className="h-3.5 w-3.5 text-slate-400" />
              {ticket.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-slate-400" />
              {ticket.assignedTeam}
            </span>
            {ticket.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                {ticket.location}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              Submitted {formatDateTime(ticket.createdAt)}
            </span>
          </div>
        </div>

        {/* 4-Stage Status Progression Stepper */}
        <div>
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Status Progression
            </p>
            {ticket.status !== 'Closed' && (
              <button
                type="button"
                onClick={() => advanceDemoTicketStatus(ticket.id)}
                className="inline-flex items-center gap-1 rounded-lg border border-gold-200 bg-gold-50 px-2.5 py-1 text-[11px] font-semibold text-gold-700 transition-colors hover:bg-gold-100"
                title="Advance ticket status for demonstration"
              >
                <Sparkles className="h-3 w-3" />
                Demo: Advance Status
              </button>
            )}
          </div>

          <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
            {TIMELINE_STEPS.map((step, idx) => {
              const completed = idx <= currentStepIndex;
              const isCurrent = idx === currentStepIndex;
              return (
                <div key={step} className="flex flex-col items-center text-center">
                  <div className="flex w-full items-center">
                    <div
                      className={`h-0.5 flex-1 ${
                        idx === 0
                          ? 'bg-transparent'
                          : idx <= currentStepIndex
                            ? 'bg-brand-600'
                            : 'bg-slate-200'
                      }`}
                    />
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                        completed
                          ? isCurrent
                            ? 'bg-brand-900 text-white ring-4 ring-brand-100'
                            : 'bg-sage-500 text-white'
                          : 'border border-slate-200 bg-white text-slate-400'
                      }`}
                    >
                      {idx < currentStepIndex ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                    </div>
                    <div
                      className={`h-0.5 flex-1 ${
                        idx === TIMELINE_STEPS.length - 1
                          ? 'bg-transparent'
                          : idx < currentStepIndex
                            ? 'bg-brand-600'
                            : 'bg-slate-200'
                      }`}
                    />
                  </div>
                  <span
                    className={`mt-1.5 text-[11px] font-medium ${
                      completed ? 'text-slate-900' : 'text-slate-400'
                    }`}
                  >
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Description & Attachments */}
        <div className="space-y-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
          <p className="text-xs font-semibold text-slate-700">Issue Description</p>
          <p className="text-xs leading-relaxed text-slate-700">{ticket.description}</p>

          {ticket.attachments.length > 0 && (
            <div className="border-t border-slate-200/70 pt-3">
              <p className="mb-2 text-[11px] font-semibold text-slate-500">
                Attachments ({ticket.attachments.length})
              </p>
              <div className="flex flex-wrap gap-2">
                {ticket.attachments.map((att) => (
                  <span
                    key={att.id}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700"
                  >
                    <FileText className="h-3.5 w-3.5 text-brand-600" />
                    {att.name} ({formatFileSize(att.sizeBytes)})
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Detailed Activity Timeline */}
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Activity Timeline
          </p>
          <ol className="relative ml-2.5 space-y-4 border-l border-slate-200 pl-5">
            {ticket.timeline.map((event) => (
              <li key={event.id} className="relative">
                <span className="absolute -left-[25px] top-1 flex h-3 w-3 items-center justify-center rounded-full border-2 border-white bg-brand-700 ring-1 ring-brand-200" />
                <div className="rounded-xl border border-slate-100 bg-white p-3 shadow-2xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-900">{event.actor}</span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                        {event.role}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400">
                      {formatDateTime(event.timestamp)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{event.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Student Follow-up Box */}
        {ticket.status !== 'Closed' && (
          <form onSubmit={handlePostComment} className="space-y-2 border-t border-slate-100 pt-4">
            <label
              htmlFor={`comment-${ticket.id}`}
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700"
            >
              <MessageSquare className="h-3.5 w-3.5 text-brand-700" />
              Add Student Follow-up Note
            </label>
            <div className="flex gap-2">
              <input
                id={`comment-${ticket.id}`}
                type="text"
                value={followUpNote}
                onChange={(e) => setFollowUpNote(e.target.value)}
                placeholder="Share additional context or confirm resolution..."
                className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!followUpNote.trim()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-800 disabled:opacity-45"
              >
                <Send className="h-3.5 w-3.5" />
                Post
              </button>
            </div>
          </form>
        )}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="space-y-6"
    >
      {/* Top KPI Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <button
          type="button"
          onClick={() => setStatusFilter('All')}
          className={`rounded-2xl border p-4 text-left shadow-xs transition-all ${
            statusFilter === 'All'
              ? 'border-[#123B68] bg-white ring-1 ring-[#123B68]'
              : 'border-[#DCE7EE] bg-white hover:border-slate-300'
          }`}
        >
          <p className="text-[11px] font-medium text-slate-500">All Tickets</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#18334F]">
            {countsByStatus.total}
          </p>
        </button>
        {(
          ['Submitted', 'Under Review', 'In Progress', 'Resolved', 'Closed'] as TicketStatus[]
        ).map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setStatusFilter(statusFilter === status ? 'All' : status)}
            className={`rounded-2xl border p-4 text-left shadow-xs transition-all ${
              statusFilter === status
                ? 'border-brand-600 bg-brand-50/70 ring-1 ring-brand-600'
                : 'border-slate-200/90 bg-white hover:border-slate-300'
            }`}
          >
            <p className="text-[11px] font-medium text-slate-500">{status}</p>
            <p className="mt-1 font-display text-2xl font-bold text-slate-900">
              {countsByStatus[status]}
            </p>
          </button>
        ))}
      </div>

      {/* Search & Filters Bar */}
      <Card className="p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Ticket ID, subject, or keyword..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100 focus:outline-none"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as 'All' | TicketCategory)}
              aria-label="Filter by category"
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:outline-none"
            >
              <option value="All">All Categories</option>
              {TICKET_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.value}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {STATUS_FILTERS.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    statusFilter === status
                      ? 'bg-brand-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <Link
              to="/raise-ticket"
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-800"
            >
              <Plus className="h-3.5 w-3.5" />
              New Ticket
            </Link>
          </div>
        </div>
      </Card>

      {/* Master-Detail Split Layout */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Ticket List */}
        <div className="space-y-3 lg:col-span-6">
          {filteredTickets.length === 0 ? (
            <EmptyState
              icon={ClipboardList}
              title="No tickets match your filters"
              description="Try clearing your search query or selecting 'All' status."
              action={
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setStatusFilter('All');
                    setCategoryFilter('All');
                  }}
                  className="rounded-xl bg-brand-900 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-800"
                >
                  Reset Filters
                </button>
              }
            />
          ) : (
            filteredTickets.map((ticket) => {
              const isSelected = selectedTicket?.id === ticket.id;
              return (
                <button
                  key={ticket.id}
                  type="button"
                  onClick={() => handleSelectTicket(ticket.id)}
                  className={`w-full rounded-2xl border text-left transition-all ${
                    settings.compactTables ? 'p-3.5' : 'p-4 sm:p-5'
                  } ${
                    isSelected
                      ? 'border-brand-700 bg-white shadow-md ring-1 ring-brand-700'
                      : 'border-slate-200/90 bg-white shadow-xs hover:border-slate-300 hover:shadow-sm'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-brand-800">
                        {ticket.id}
                      </span>
                      <TicketPriorityBadge priority={ticket.priority} />
                    </div>
                    <TicketStatusBadge status={ticket.status} />
                  </div>

                  <h3 className="mt-2 font-display text-sm font-semibold text-slate-900">
                    {ticket.subject}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                    {ticket.description}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-[11px] text-slate-500">
                    <span className="font-medium text-slate-600">{ticket.category}</span>
                    <span>Submitted {formatShortDate(ticket.createdAt)}</span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Desktop Detail Pane */}
        <aside className="hidden lg:sticky lg:top-24 lg:col-span-6 lg:block">
          {selectedTicket ? (
            <Card className="p-6">{renderDetailContent(selectedTicket)}</Card>
          ) : (
            <EmptyState
              icon={ClipboardList}
              title="Select a ticket"
              description="Choose any support ticket from the list to inspect its details and timeline."
            />
          )}
        </aside>
      </div>

      {/* Mobile & Tablet Ticket Detail Modal */}
      <div className="lg:hidden">
        <Modal
          open={mobileDetailOpen && Boolean(selectedTicket)}
          onClose={handleCloseMobileDetail}
          title={selectedTicket?.id ?? 'Ticket Details'}
          subtitle={selectedTicket?.category}
          maxWidthClass="max-w-2xl"
        >
          {selectedTicket && renderDetailContent(selectedTicket)}
        </Modal>
      </div>
    </motion.div>
  );
}
