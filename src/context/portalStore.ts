import { createContext, useContext } from 'react';
import type {
  CanteenOrder,
  CartItem,
  DemoPaymentMethod,
  MenuItem,
  PortalAnnouncement,
  PortalNotification,
  PortalSettings,
  SupportTicket,
  TicketAttachment,
  TicketCategory,
  TicketPriority,
  ToastMessage,
} from '../types/portal';

export interface SubmitTicketInput {
  category: TicketCategory;
  subject: string;
  description: string;
  priority: TicketPriority;
  location?: string;
  attachments: TicketAttachment[];
}

export interface PlaceOrderInput {
  pickupSlot: string;
  paymentMethod: DemoPaymentMethod;
  notes?: string;
}

export interface PortalContextValue {
  settings: PortalSettings;
  menuItems: MenuItem[];
  announcements: PortalAnnouncement[];
  tickets: SupportTicket[];
  orders: CanteenOrder[];
  cart: CartItem[];
  notifications: PortalNotification[];
  toasts: ToastMessage[];
  cartCount: number;
  cartSubtotal: number;
  cartTax: number;
  cartTotal: number;
  unreadNotificationsCount: number;
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
  addToCart: (item: MenuItem) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  placeOrder: (input: PlaceOrderInput) => CanteenOrder;
  reorderOrder: (order: CanteenOrder) => void;
  advanceDemoOrderStatus: (orderId: string) => void;
  submitTicket: (input: SubmitTicketInput) => SupportTicket;
  addTicketComment: (ticketId: string, note: string) => void;
  advanceDemoTicketStatus: (ticketId: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  clearNotifications: () => void;
  updateSettings: (updates: Partial<PortalSettings>) => void;
  resetDemoData: () => void;
}

export const PortalContext = createContext<PortalContextValue | undefined>(undefined);

export function usePortal(): PortalContextValue {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error('usePortal must be used within a PortalProvider');
  }
  return ctx;
}
