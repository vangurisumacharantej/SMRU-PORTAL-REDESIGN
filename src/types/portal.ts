export type TicketCategory =
  | 'IT & Campus Wi-Fi'
  | 'Hostel & Maintenance'
  | 'Academics & Exams'
  | 'Canteen & Dining'
  | 'Campus Transport'
  | 'Library & Labs'
  | 'Fees & Administration';

export type TicketPriority = 'Low' | 'Medium' | 'High' | 'Urgent';

export type TicketStatus =
  | 'Submitted'
  | 'Under Review'
  | 'In Progress'
  | 'Resolved'
  | 'Closed';

export interface TicketAttachment {
  id: string;
  name: string;
  sizeBytes: number;
  type: string;
}

export interface TicketTimelineEvent {
  id: string;
  status: TicketStatus;
  timestamp: string;
  actor: string;
  role: string;
  note: string;
}

export interface SupportTicket {
  id: string;
  studentId: string;
  studentName: string;
  subject: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  location?: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  assignedTeam: string;
  attachments: TicketAttachment[];
  timeline: TicketTimelineEvent[];
}

export type CanteenCategory =
  | 'All'
  | 'Breakfast & Tiffins'
  | 'Meals & Bowls'
  | 'Snacks & Chaats'
  | 'Beverages'
  | 'Bakery & Desserts';

export type DietaryType = 'Veg' | 'Egg' | 'Non-Veg';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<CanteenCategory, 'All'>;
  description: string;
  price: number;
  prepTimeMins: number;
  dietary: DietaryType;
  calories: string;
  imageUrl: string;
  popular?: boolean;
  available: boolean;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export type OrderStatus = 'Confirmed' | 'Preparing' | 'Ready for Pickup' | 'Completed';

export type DemoPaymentMethod = 'Pay at Counter (Demo)' | 'UPI / Card at Counter (Demo)';

export interface OrderLineItem {
  itemId: string;
  name: string;
  price: number;
  quantity: number;
  dietary: DietaryType;
}

export interface CanteenOrder {
  id: string;
  studentId: string;
  tokenNumber: string;
  items: OrderLineItem[];
  subtotal: number;
  taxAmount: number;
  total: number;
  pickupSlot: string;
  paymentMethod: DemoPaymentMethod;
  notes?: string;
  status: OrderStatus;
  placedAt: string;
}

export type StudyYear = '1st Year' | '2nd Year' | '3rd Year' | '4th Year' | '5th Year';

export interface StudentProfile {
  id: string;
  phoneNumber: string; // E.164 format e.g. +919848012345
  fullName: string;
  initials: string;
  course: string;
  department: string;
  yearOfStudy: StudyYear;
  semester?: string;
  dietaryPreference: 'All' | 'Veg Only';
  createdAt: string;
  updatedAt: string;
}

export interface AuthSession {
  userId: string;
  phoneNumber: string;
  authenticatedAt: string;
  mode: 'demo-otp';
}

export interface PendingOtpVerification {
  phoneNumber: string;
  sentAt: number;
  expiresAt: number;
}

export interface PortalNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'ticket' | 'canteen' | 'announcement';
  linkTo: string;
}

export interface PortalAnnouncement {
  id: string;
  title: string;
  category: 'Campus Dining' | 'Student Support' | 'Campus Facilities' | 'Transport';
  date: string;
  summary: string;
  details: string;
  issuedBy: string;
}

export interface PortalSettings {
  emailAlerts: boolean;
  ticketStatusAlerts: boolean;
  canteenReadyAlerts: boolean;
  announcementDigest: boolean;
  defaultPickupSlot: string;
  compactTables: boolean;
  vegFilterDefault: boolean;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'info' | 'warning' | 'error';
}
