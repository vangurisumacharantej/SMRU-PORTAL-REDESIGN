import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileText,
  Info,
  Loader2,
  Paperclip,
  Plus,
  Send,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge, TicketPriorityBadge } from '../components/ui/Badge';
import { Card, CardHeader } from '../components/ui/Card';
import { useAuth } from '../context/authStore';
import { usePortal } from '../context/portalStore';
import { TICKET_CATEGORIES } from '../data/mockData';
import { FALLBACK_DEMO_NAME } from '../services/profileService';
import type {
  SupportTicket,
  TicketAttachment,
  TicketCategory,
  TicketPriority,
} from '../types/portal';
import { formatFileSize } from '../utils/formatters';

interface FormErrors {
  subject?: string;
  description?: string;
  attachment?: string;
}

const PRIORITIES: { value: TicketPriority; hint: string }[] = [
  { value: 'Low', hint: 'General enquiry' },
  { value: 'Medium', hint: 'Standard issue' },
  { value: 'High', hint: 'Impacting coursework' },
  { value: 'Urgent', hint: 'Critical / safety' },
];

export function RaiseTicketPage() {
  const navigate = useNavigate();
  const { profile } = useAuth();
  const { submitTicket } = usePortal();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [category, setCategory] = useState<TicketCategory>(TICKET_CATEGORIES[0].value);
  const [priority, setPriority] = useState<TicketPriority>('Medium');
  const [subject, setSubject] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [attachments, setAttachments] = useState<TicketAttachment[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdTicket, setCreatedTicket] = useState<SupportTicket | null>(null);

  const selectedCategoryMeta =
    TICKET_CATEGORIES.find((c) => c.value === category) ?? TICKET_CATEGORIES[0];

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const next: TicketAttachment[] = [...attachments];
    let attachmentError: string | undefined;

    for (const file of Array.from(files)) {
      if (next.length >= 3) {
        attachmentError = 'Maximum of 3 attachments allowed per ticket.';
        break;
      }
      if (file.size > 5 * 1024 * 1024) {
        attachmentError = `${file.name} exceeds the 5 MB prototype limit.`;
        continue;
      }
      next.push({
        id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: file.name,
        sizeBytes: file.size,
        type: file.type || 'application/octet-stream',
      });
    }

    setAttachments(next);
    setErrors((prev) => ({ ...prev, attachment: attachmentError }));
    event.target.value = '';
  };

  const removeAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((a) => a.id !== id));
    setErrors((prev) => ({ ...prev, attachment: undefined }));
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (subject.trim().length < 6) {
      nextErrors.subject = 'Please enter a concise subject (at least 6 characters).';
    }
    if (description.trim().length < 20) {
      nextErrors.description =
        'Please provide enough detail so the campus desk can act (at least 20 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      const ticket = submitTicket({
        category,
        priority,
        subject,
        location,
        description,
        attachments,
      });
      setIsSubmitting(false);
      setCreatedTicket(ticket);
    }, 500);
  };

  const handleResetForm = () => {
    setCreatedTicket(null);
    setCategory(TICKET_CATEGORIES[0].value);
    setPriority('Medium');
    setSubject('');
    setLocation('');
    setDescription('');
    setAttachments([]);
    setErrors({});
  };

  if (createdTicket) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="mx-auto max-w-2xl py-4"
      >
        <Card className="p-6 sm:p-8">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-emerald-700">
              Support Request Logged (Demo)
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
              Ticket Submitted Successfully
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your demonstration reference ID has been generated and added to Track Ticket.
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <p className="text-[11px] font-medium text-slate-500">Demonstration Ticket ID</p>
                <p className="font-mono text-lg font-bold text-brand-900">{createdTicket.id}</p>
              </div>
              <div className="flex items-center gap-2">
                <TicketPriorityBadge priority={createdTicket.priority} />
                <Badge variant="blue">{createdTicket.status}</Badge>
              </div>
            </div>

            <dl className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
              <div>
                <dt className="text-slate-500">Subject</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">{createdTicket.subject}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Assigned Desk</dt>
                <dd className="mt-0.5 font-semibold text-slate-900">
                  {createdTicket.assignedTeam}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Category</dt>
                <dd className="mt-0.5 font-medium text-slate-800">{createdTicket.category}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Attachments</dt>
                <dd className="mt-0.5 font-medium text-slate-800">
                  {createdTicket.attachments.length} file(s)
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-brand-200/70 bg-brand-50/60 p-3.5 text-xs text-brand-900">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
            <span>
              Prototype Notice: This ticket is persisted locally in your browser for demonstration
              and is not transmitted to official SMRU administrative systems.
            </span>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => navigate(`/track-ticket?ticketId=${createdTicket.id}`)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-brand-800"
            >
              <ClipboardList className="h-4 w-4" />
              Track This Ticket
            </button>
            <button
              type="button"
              onClick={handleResetForm}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Plus className="h-4 w-4" />
              Raise Another Ticket
            </button>
          </div>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="grid gap-6 lg:grid-cols-12 lg:items-start"
    >
      {/* Left: Ticket Form */}
      <Card className="lg:col-span-8">
        <CardHeader
          title="New Campus Support Request"
          subtitle={`Submitting as ${profile?.fullName?.trim() || FALLBACK_DEMO_NAME} (${profile?.course ?? 'Demo Mode'}) · Prototype Mode`}
        />
        <form onSubmit={handleSubmit} noValidate className="space-y-6 p-5 sm:p-6">
          {/* Category Selection */}
          <div>
            <label
              htmlFor="ticket-category"
              className="block text-xs font-semibold text-slate-700"
            >
              Support Category <span className="text-rose-500">*</span>
            </label>
            <select
              id="ticket-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as TicketCategory)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:outline-none"
            >
              {TICKET_CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.value}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-slate-500">{selectedCategoryMeta.description}</p>
          </div>

          {/* Priority Selection */}
          <div>
            <span className="block text-xs font-semibold text-slate-700">
              Priority Level <span className="text-rose-500">*</span>
            </span>
            <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {PRIORITIES.map((p) => {
                const active = priority === p.value;
                return (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => setPriority(p.value)}
                    className={`rounded-xl border p-3 text-left transition-all ${
                      active
                        ? 'border-brand-700 bg-brand-50/80 ring-1 ring-brand-700'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <p
                      className={`text-xs font-semibold ${
                        active ? 'text-brand-900' : 'text-slate-900'
                      }`}
                    >
                      {p.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">{p.hint}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subject & Location */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label
                htmlFor="ticket-subject"
                className="block text-xs font-semibold text-slate-700"
              >
                Subject <span className="text-rose-500">*</span>
              </label>
              <input
                id="ticket-subject"
                type="text"
                maxLength={120}
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                }}
                placeholder="Brief summary of the issue or request"
                aria-invalid={Boolean(errors.subject)}
                className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none ${
                  errors.subject
                    ? 'border-rose-300 bg-rose-50/30 focus:border-rose-400 focus:ring-rose-100'
                    : 'border-slate-200 bg-white focus:border-brand-400 focus:ring-brand-100'
                }`}
              />
              {errors.subject && (
                <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="ticket-location"
                className="block text-xs font-semibold text-slate-700"
              >
                Campus Location (Optional)
              </label>
              <input
                id="ticket-location"
                type="text"
                maxLength={60}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Block B · Lab 2"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:outline-none"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="ticket-description"
                className="block text-xs font-semibold text-slate-700"
              >
                Detailed Description <span className="text-rose-500">*</span>
              </label>
              <span className="font-mono text-[11px] text-slate-400">
                {description.length}/1000
              </span>
            </div>
            <textarea
              id="ticket-description"
              rows={5}
              maxLength={1000}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description) {
                  setErrors((prev) => ({ ...prev, description: undefined }));
                }
              }}
              placeholder="Include relevant dates, room numbers, device details, or steps already tried..."
              aria-invalid={Boolean(errors.description)}
              className={`mt-1.5 w-full resize-y rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none ${
                errors.description
                  ? 'border-rose-300 bg-rose-50/30 focus:border-rose-400 focus:ring-rose-100'
                  : 'border-slate-200 bg-white focus:border-brand-400 focus:ring-brand-100'
              }`}
            />
            {errors.description && (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.description}
              </p>
            )}
          </div>

          {/* Optional Attachments */}
          <div>
            <span className="block text-xs font-semibold text-slate-700">
              Attachments (Optional)
            </span>
            <div className="mt-1.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-4">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*,.pdf,.doc,.docx,.txt"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-700 shadow-xs ring-1 ring-slate-200">
                    <Paperclip className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-800">
                      Attach screenshots or supporting documents
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Up to 3 files (PNG, JPG, PDF, DOCX · max 5 MB each). Metadata saved locally.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="shrink-0 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-brand-300 hover:text-brand-800"
                >
                  Choose Files
                </button>
              </div>

              {errors.attachment && (
                <p className="mt-2.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.attachment}
                </p>
              )}

              {attachments.length > 0 && (
                <ul className="mt-3 space-y-2 border-t border-slate-200/80 pt-3">
                  {attachments.map((att) => (
                    <li
                      key={att.id}
                      className="flex items-center justify-between gap-2 rounded-lg bg-white px-3 py-2 text-xs ring-1 ring-slate-200/80"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <FileText className="h-4 w-4 shrink-0 text-brand-600" />
                        <span className="truncate font-medium text-slate-800">{att.name}</span>
                        <span className="shrink-0 text-[11px] text-slate-400">
                          ({formatFileSize(att.sizeBytes)})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeAttachment(att.id)}
                        aria-label={`Remove ${att.name}`}
                        className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Submit Row */}
          <div className="flex flex-col-reverse items-stretch justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
            <p className="text-[11px] text-slate-500">
              Demonstration form: generates a mock ticket ID stored locally.
            </p>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-900 px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-800 disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Submit Support Ticket
                </>
              )}
            </button>
          </div>
        </form>
      </Card>

      {/* Right: Routing & SLA Info Panel */}
      <aside className="space-y-4 lg:col-span-4">
        <Card className="p-5">
          <h3 className="font-display text-sm font-bold text-slate-900">
            Routing &amp; Response Preview
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Based on your selected category, requests are routed automatically:
          </p>

          <div className="mt-4 space-y-3 rounded-xl bg-slate-50 p-4 text-xs">
            <div>
              <p className="text-[11px] font-medium text-slate-400">Assigned Desk</p>
              <p className="mt-0.5 font-semibold text-brand-900">{selectedCategoryMeta.team}</p>
            </div>
            <div className="flex items-center justify-between border-t border-slate-200/70 pt-2.5">
              <span className="flex items-center gap-1.5 text-slate-500">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                Target Response
              </span>
              <span className="font-semibold text-slate-900">{selectedCategoryMeta.sla}</span>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
            <ShieldAlert className="h-4 w-4 text-gold-600" />
            <span>Helpful Tips</span>
          </div>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
            <li>• Mention exact hostel block, classroom, or lab terminal numbers for faster resolution.</li>
            <li>• Attach error screenshots for LMS, Wi-Fi, or exam hall ticket queries.</li>
            <li>• Use <span className="font-semibold text-slate-800">Urgent</span> only for safety or time-critical exam issues.</li>
          </ul>
        </Card>
      </aside>
    </motion.div>
  );
}
