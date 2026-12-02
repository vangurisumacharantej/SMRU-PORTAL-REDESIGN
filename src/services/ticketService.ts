import { INITIAL_TICKETS, TICKET_CATEGORIES } from '../data/mockData';
import type {
  SupportTicket,
  TicketAttachment,
  TicketCategory,
  TicketPriority,
  TicketStatus,
} from '../types/portal';

const TICKETS_STORAGE_KEY = 'smru_proto_v4_tickets';
const TICKET_STATUS_SEQUENCE: TicketStatus[] = [
  'Submitted',
  'Under Review',
  'In Progress',
  'Resolved',
  'Closed',
];

export interface CreateTicketPayload {
  studentId: string;
  studentName: string;
  category: TicketCategory;
  subject: string;
  description: string;
  priority: TicketPriority;
  location?: string;
  attachments: TicketAttachment[];
}

export function loadStoredTickets(): SupportTicket[] {
  try {
    const raw = window.localStorage.getItem(TICKETS_STORAGE_KEY);
    if (!raw) return INITIAL_TICKETS;
    const parsed = JSON.parse(raw) as SupportTicket[];
    return Array.isArray(parsed) ? parsed : INITIAL_TICKETS;
  } catch {
    return INITIAL_TICKETS;
  }
}

export function saveStoredTickets(tickets: SupportTicket[]): void {
  try {
    window.localStorage.setItem(TICKETS_STORAGE_KEY, JSON.stringify(tickets));
  } catch {
    // Ignore storage quota errors
  }
}

export function buildDemoTicket(payload: CreateTicketPayload): SupportTicket {
  const now = new Date().toISOString();
  const serial = Math.floor(1050 + Math.random() * 8900);
  const categoryMeta = TICKET_CATEGORIES.find((c) => c.value === payload.category);
  const assignedTeam = categoryMeta?.team ?? 'SMRU Student Helpdesk';

  return {
    id: `SMRU-TKT-2026-${serial}`,
    studentId: payload.studentId,
    studentName: payload.studentName,
    subject: payload.subject.trim(),
    category: payload.category,
    priority: payload.priority,
    status: 'Submitted',
    location: payload.location?.trim() || undefined,
    description: payload.description.trim(),
    createdAt: now,
    updatedAt: now,
    assignedTeam,
    attachments: payload.attachments,
    timeline: [
      {
        id: `tl-${serial}-1`,
        status: 'Submitted',
        timestamp: now,
        actor: payload.studentName,
        role: 'Student',
        note: `Demonstration ticket logged locally and routed to ${assignedTeam}.`,
      },
    ],
  };
}

export function getNextTicketStatus(current: TicketStatus): TicketStatus | null {
  const idx = TICKET_STATUS_SEQUENCE.indexOf(current);
  if (idx === -1 || idx >= TICKET_STATUS_SEQUENCE.length - 1) return null;
  return TICKET_STATUS_SEQUENCE[idx + 1];
}

export function resetStoredTickets(): void {
  try {
    window.localStorage.removeItem(TICKETS_STORAGE_KEY);
  } catch {
    // Ignore
  }
}
