import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  DEFAULT_SETTINGS,
  INITIAL_MENU_ITEMS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  PORTAL_ANNOUNCEMENTS,
} from '../data/mockData';
import { FALLBACK_DEMO_NAME, resetSeededProfiles } from '../services/profileService';
import {
  buildDemoTicket,
  getNextTicketStatus,
  loadStoredTickets,
  resetStoredTickets,
  saveStoredTickets,
} from '../services/ticketService';
import type {
  CanteenOrder,
  CartItem,
  MenuItem,
  OrderStatus,
  PortalNotification,
  PortalSettings,
  SupportTicket,
  TicketStatus,
  ToastMessage,
} from '../types/portal';
import { useAuth } from './authStore';
import {
  PortalContext,
  type PlaceOrderInput,
  type PortalContextValue,
  type SubmitTicketInput,
} from './portalStore';

const STORAGE_KEYS = {
  orders: 'smru_proto_v2_orders',
  cart: 'smru_proto_v2_cart',
  notifications: 'smru_proto_v2_notifications',
  settings: 'smru_proto_v2_settings',
} as const;

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in prototype mode
  }
}

const ORDER_STATUS_SEQUENCE: OrderStatus[] = [
  'Confirmed',
  'Preparing',
  'Ready for Pickup',
  'Completed',
];

export function PortalProvider({ children }: { children: ReactNode }) {
  const { session, profile, refreshProfileFromStorage } = useAuth();

  const [settings, setSettings] = useState<PortalSettings>(() =>
    loadFromStorage(STORAGE_KEYS.settings, DEFAULT_SETTINGS),
  );
  const [allTickets, setAllTickets] = useState<SupportTicket[]>(() => loadStoredTickets());
  const [allOrders, setAllOrders] = useState<CanteenOrder[]>(() =>
    loadFromStorage(STORAGE_KEYS.orders, INITIAL_ORDERS),
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.cart, []),
  );
  const [notifications, setNotifications] = useState<PortalNotification[]>(() =>
    loadFromStorage(STORAGE_KEYS.notifications, INITIAL_NOTIFICATIONS),
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => saveToStorage(STORAGE_KEYS.settings, settings), [settings]);
  useEffect(() => saveStoredTickets(allTickets), [allTickets]);
  useEffect(() => saveToStorage(STORAGE_KEYS.orders, allOrders), [allOrders]);
  useEffect(() => saveToStorage(STORAGE_KEYS.cart, cart), [cart]);
  useEffect(() => saveToStorage(STORAGE_KEYS.notifications, notifications), [notifications]);

  const currentStudentId = session?.userId ?? '';

  const tickets = useMemo(
    () => allTickets.filter((t) => t.studentId === currentStudentId),
    [allTickets, currentStudentId],
  );

  const orders = useMemo(
    () => allOrders.filter((o) => o.studentId === currentStudentId),
    [allOrders, currentStudentId],
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 4200);
    },
    [dismissToast],
  );

  const addToCart = useCallback(
    (item: MenuItem) => {
      setCart((prev) => {
        const existing = prev.find((c) => c.item.id === item.id);
        if (existing) {
          return prev.map((c) =>
            c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c,
          );
        }
        return [...prev, { item, quantity: 1 }];
      });
      addToast({
        title: 'Added to tray',
        description: `${item.name} added to your canteen tray.`,
        variant: 'success',
      });
    },
    [addToast],
  );

  const updateCartQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((c) => c.item.id !== itemId));
      return;
    }
    setCart((prev) =>
      prev.map((c) => (c.item.id === itemId ? { ...c, quantity: Math.min(quantity, 20) } : c)),
    );
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setCart((prev) => prev.filter((c) => c.item.id !== itemId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart],
  );

  const cartSubtotal = useMemo(
    () =>
      Number(
        cart
          .reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0)
          .toFixed(2),
      ),
    [cart],
  );

  const cartTax = useMemo(
    () => Number((cartSubtotal * 0.05).toFixed(2)),
    [cartSubtotal],
  );

  const cartTotal = useMemo(
    () => Number((cartSubtotal + cartTax).toFixed(2)),
    [cartSubtotal, cartTax],
  );

  const placeOrder = useCallback(
    (input: PlaceOrderInput): CanteenOrder => {
      const randomNum = Math.floor(4830 + Math.random() * 5000);
      const tokenNum = Math.floor(50 + Math.random() * 140);
      const newOrder: CanteenOrder = {
        id: `SMRU-ORD-${randomNum}`,
        studentId: currentStudentId || 'stu-demo',
        tokenNumber: `T-${tokenNum}`,
        items: cart.map((entry) => ({
          itemId: entry.item.id,
          name: entry.item.name,
          price: entry.item.price,
          quantity: entry.quantity,
          dietary: entry.item.dietary,
        })),
        subtotal: cartSubtotal,
        taxAmount: cartTax,
        total: cartTotal,
        pickupSlot: input.pickupSlot,
        paymentMethod: input.paymentMethod,
        notes: input.notes?.trim() || undefined,
        status: 'Confirmed',
        placedAt: new Date().toISOString(),
      };

      setAllOrders((prev) => [newOrder, ...prev]);
      setCart([]);

      const newNotification: PortalNotification = {
        id: `notif-${Date.now()}`,
        title: `Demo Order ${newOrder.id} Confirmed`,
        message: `Token ${newOrder.tokenNumber} scheduled for ${input.pickupSlot}.`,
        timestamp: 'Just now',
        read: false,
        type: 'canteen',
        linkTo: '/canteen?tab=orders',
      };
      setNotifications((prev) => [newNotification, ...prev]);

      addToast({
        title: 'Demo order placed',
        description: `Order ${newOrder.id} · Token ${newOrder.tokenNumber}`,
        variant: 'success',
      });

      return newOrder;
    },
    [currentStudentId, cart, cartSubtotal, cartTax, cartTotal, addToast],
  );

  const reorderOrder = useCallback(
    (order: CanteenOrder) => {
      const nextItems: CartItem[] = [];
      for (const line of order.items) {
        const menuItem = INITIAL_MENU_ITEMS.find((m) => m.id === line.itemId);
        if (menuItem && menuItem.available) {
          nextItems.push({ item: menuItem, quantity: line.quantity });
        }
      }
      if (nextItems.length === 0) {
        addToast({
          title: 'Items unavailable',
          description: 'Could not match items from this historical order.',
          variant: 'warning',
        });
        return;
      }
      setCart(nextItems);
      addToast({
        title: 'Tray updated',
        description: `Loaded ${nextItems.length} item(s) from ${order.id} into your cart.`,
        variant: 'info',
      });
    },
    [addToast],
  );

  const advanceDemoOrderStatus = useCallback(
    (orderId: string) => {
      setAllOrders((prev) =>
        prev.map((order) => {
          if (order.id !== orderId) return order;
          const idx = ORDER_STATUS_SEQUENCE.indexOf(order.status);
          if (idx === -1 || idx >= ORDER_STATUS_SEQUENCE.length - 1) return order;
          const nextStatus = ORDER_STATUS_SEQUENCE[idx + 1];
          addToast({
            title: `Order ${order.id} → ${nextStatus}`,
            description: 'Updated demonstration order status.',
            variant: 'info',
          });
          return { ...order, status: nextStatus };
        }),
      );
    },
    [addToast],
  );

  const submitTicket = useCallback(
    (input: SubmitTicketInput): SupportTicket => {
      const studentName = profile?.fullName?.trim() || FALLBACK_DEMO_NAME;
      const newTicket = buildDemoTicket({
        studentId: currentStudentId || 'stu-demo',
        studentName,
        category: input.category,
        subject: input.subject,
        description: input.description,
        priority: input.priority,
        location: input.location,
        attachments: input.attachments,
      });

      setAllTickets((prev) => [newTicket, ...prev]);

      const newNotification: PortalNotification = {
        id: `notif-${Date.now()}`,
        title: `Ticket ${newTicket.id} Submitted`,
        message: `${newTicket.subject} routed to ${newTicket.assignedTeam}.`,
        timestamp: 'Just now',
        read: false,
        type: 'ticket',
        linkTo: `/track-ticket?ticketId=${newTicket.id}`,
      };
      setNotifications((prev) => [newNotification, ...prev]);

      addToast({
        title: 'Ticket submitted (Demo)',
        description: `Reference ID: ${newTicket.id}`,
        variant: 'success',
      });

      return newTicket;
    },
    [currentStudentId, profile?.fullName, addToast],
  );

  const addTicketComment = useCallback(
    (ticketId: string, note: string) => {
      const trimmed = note.trim();
      if (!trimmed) return;
      const now = new Date().toISOString();
      const actorName = profile?.fullName?.trim() || FALLBACK_DEMO_NAME;
      setAllTickets((prev) =>
        prev.map((ticket) => {
          if (ticket.id !== ticketId) return ticket;
          return {
            ...ticket,
            updatedAt: now,
            timeline: [
              ...ticket.timeline,
              {
                id: `tl-${Date.now()}`,
                status: ticket.status,
                timestamp: now,
                actor: actorName,
                role: 'Student Follow-up',
                note: trimmed,
              },
            ],
          };
        }),
      );
      addToast({
        title: 'Follow-up note added',
        description: `Updated timeline for ${ticketId}.`,
        variant: 'success',
      });
    },
    [profile?.fullName, addToast],
  );

  const advanceDemoTicketStatus = useCallback(
    (ticketId: string) => {
      const now = new Date().toISOString();
      const studentName = profile?.fullName?.trim() || FALLBACK_DEMO_NAME;
      setAllTickets((prev) =>
        prev.map((ticket) => {
          if (ticket.id !== ticketId) return ticket;
          const nextStatus = getNextTicketStatus(ticket.status);
          if (!nextStatus) return ticket;

          const remarksByStatus: Record<TicketStatus, string> = {
            Submitted: 'Ticket received at student desk.',
            'Under Review': `${ticket.assignedTeam} is reviewing the request details (Demo).`,
            'In Progress': `${ticket.assignedTeam} specialist assigned and actively addressing the issue (Demo).`,
            Resolved: `Resolution implemented by ${ticket.assignedTeam} (Demo).`,
            Closed: 'Confirmed resolved and archived in demonstration log.',
          };

          addToast({
            title: `${ticketId} → ${nextStatus}`,
            description: 'Simulated status progression in prototype.',
            variant: 'info',
          });

          return {
            ...ticket,
            status: nextStatus,
            updatedAt: now,
            timeline: [
              ...ticket.timeline,
              {
                id: `tl-${Date.now()}`,
                status: nextStatus,
                timestamp: now,
                actor: nextStatus === 'Closed' ? studentName : ticket.assignedTeam,
                role: nextStatus === 'Closed' ? 'Student' : 'Support Staff (Demo)',
                note: remarksByStatus[nextStatus],
              },
            ],
          };
        }),
      );
    },
    [profile?.fullName, addToast],
  );

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  const updateSettings = useCallback(
    (updates: Partial<PortalSettings>) => {
      setSettings((prev) => ({ ...prev, ...updates }));
      addToast({
        title: 'Settings updated',
        description: 'Portal preferences saved locally.',
        variant: 'success',
      });
    },
    [addToast],
  );

  const resetDemoData = useCallback(() => {
    resetSeededProfiles();
    resetStoredTickets();
    refreshProfileFromStorage();
    setSettings(DEFAULT_SETTINGS);
    setAllTickets(loadStoredTickets());
    setAllOrders(INITIAL_ORDERS);
    setCart([]);
    setNotifications(INITIAL_NOTIFICATIONS);
    Object.values(STORAGE_KEYS).forEach((key) => {
      try {
        window.localStorage.removeItem(key);
      } catch {
        // Ignore
      }
    });
    addToast({
      title: 'Demonstration data restored',
      description: 'Sample tickets, orders, and preferences were reset.',
      variant: 'info',
    });
  }, [addToast, refreshProfileFromStorage]);

  const unreadNotificationsCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  const value = useMemo<PortalContextValue>(
    () => ({
      settings,
      menuItems: INITIAL_MENU_ITEMS,
      announcements: PORTAL_ANNOUNCEMENTS,
      tickets,
      orders,
      cart,
      notifications,
      toasts,
      cartCount,
      cartSubtotal,
      cartTax,
      cartTotal,
      unreadNotificationsCount,
      addToast,
      dismissToast,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      placeOrder,
      reorderOrder,
      advanceDemoOrderStatus,
      submitTicket,
      addTicketComment,
      advanceDemoTicketStatus,
      markNotificationRead,
      markAllNotificationsRead,
      clearNotifications,
      updateSettings,
      resetDemoData,
    }),
    [
      settings,
      tickets,
      orders,
      cart,
      notifications,
      toasts,
      cartCount,
      cartSubtotal,
      cartTax,
      cartTotal,
      unreadNotificationsCount,
      addToast,
      dismissToast,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      placeOrder,
      reorderOrder,
      advanceDemoOrderStatus,
      submitTicket,
      addTicketComment,
      advanceDemoTicketStatus,
      markNotificationRead,
      markAllNotificationsRead,
      clearNotifications,
      updateSettings,
      resetDemoData,
    ],
  );

  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
}
