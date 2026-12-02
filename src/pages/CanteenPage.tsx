import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  CreditCard,
  History,
  Leaf,
  Loader2,
  Minus,
  Plus,
  RefreshCw,
  Search,
  ShoppingBag,
  Trash2,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Badge, DietaryIndicator, OrderStatusBadge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { FoodImage } from '../components/ui/FoodImage';
import { Modal } from '../components/ui/Modal';
import { useAuth } from '../context/authStore';
import { usePortal } from '../context/portalStore';
import { CANTEEN_CATEGORIES, PICKUP_SLOTS } from '../data/mockData';
import type { CanteenCategory, CanteenOrder, DemoPaymentMethod } from '../types/portal';
import { formatCurrency, formatDateTime } from '../utils/formatters';

export function CanteenPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { profile } = useAuth();
  const {
    settings,
    menuItems,
    cart,
    orders,
    cartCount,
    cartSubtotal,
    cartTax,
    cartTotal,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    placeOrder,
    reorderOrder,
    advanceDemoOrderStatus,
  } = usePortal();

  const activeTab: 'menu' | 'orders' =
    searchParams.get('tab') === 'orders' ? 'orders' : 'menu';
  const searchQuery = searchParams.get('search') ?? '';
  const [selectedCategory, setSelectedCategory] = useState<CanteenCategory>('All');
  const [vegOnly, setVegOnly] = useState(
    settings.vegFilterDefault || profile?.dietaryPreference === 'Veg Only',
  );

  // Cart / Checkout State
  const [mobileCartOpen, setMobileCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [pickupSlot, setPickupSlot] = useState(settings.defaultPickupSlot || PICKUP_SLOTS[0]);
  const [paymentMethod, setPaymentMethod] = useState<DemoPaymentMethod>('Pay at Counter (Demo)');
  const [kitchenNotes, setKitchenNotes] = useState('');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<CanteenOrder | null>(null);

  const setSearchQuery = (nextValue: string) => {
    const next = new URLSearchParams(searchParams);
    if (nextValue) next.set('search', nextValue);
    else next.delete('search');
    setSearchParams(next, { replace: true });
  };

  const filteredMenu = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (vegOnly && item.dietary !== 'Veg') return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [menuItems, selectedCategory, vegOnly, searchQuery]);

  const getItemQtyInCart = (itemId: string) =>
    cart.find((c) => c.item.id === itemId)?.quantity ?? 0;

  const handleConfirmOrder = () => {
    if (cart.length === 0) return;
    setIsPlacingOrder(true);
    window.setTimeout(() => {
      const order = placeOrder({
        pickupSlot,
        paymentMethod,
        notes: kitchenNotes,
      });
      setIsPlacingOrder(false);
      setCheckoutOpen(false);
      setMobileCartOpen(false);
      setKitchenNotes('');
      setConfirmedOrder(order);
    }, 550);
  };

  const switchTab = (tab: 'menu' | 'orders') => {
    const next = new URLSearchParams(searchParams);
    if (tab === 'orders') next.set('tab', 'orders');
    else next.delete('tab');
    setSearchParams(next, { replace: true });
  };

  const renderCartContent = () => (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900">Your Meal Tray</h2>
          <p className="text-xs text-slate-500">
            {cartCount} {cartCount === 1 ? 'item' : 'items'} selected
          </p>
        </div>
        {cart.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <p className="font-display text-sm font-semibold text-slate-900">Your tray is empty</p>
          <p className="mt-1 text-xs text-slate-500">
            Add meals, snacks, or beverages from the menu to start a demonstration order.
          </p>
        </div>
      ) : (
        <>
          <div className="flex-1 divide-y divide-slate-100 overflow-y-auto px-5 py-2">
            {cart.map(({ item, quantity }) => (
              <div key={item.id} className="flex items-start justify-between gap-3 py-3.5">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-medium text-slate-900">{item.name}</p>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {formatCurrency(item.price)} each · {item.dietary}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="mt-1 text-[11px] font-medium text-slate-400 hover:text-rose-600"
                  >
                    Remove
                  </button>
                </div>

                <div className="flex flex-col items-end gap-1.5">
                  <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50">
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item.id, quantity - 1)}
                      aria-label={`Decrease ${item.name} quantity`}
                      className="p-1.5 text-slate-600 hover:text-brand-800"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-7 text-center font-mono text-xs font-semibold text-slate-900">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item.id, quantity + 1)}
                      aria-label={`Increase ${item.name} quantity`}
                      className="p-1.5 text-slate-600 hover:text-brand-800"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="text-xs font-semibold text-slate-900">
                    {formatCurrency(item.price * quantity)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-100 bg-slate-50/70 p-5">
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-medium text-slate-900">{formatCurrency(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Campus GST (5%)</span>
                <span className="font-medium text-slate-900">{formatCurrency(cartTax)}</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-bold text-slate-900">
                <span>Total Payable (Demo)</span>
                <span className="text-brand-900">{formatCurrency(cartTotal)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCheckoutOpen(true)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-800"
            >
              Proceed to Demo Checkout
            </button>
            <p className="mt-2 text-center text-[11px] text-slate-400">
              Prototype simulation · No real payment is charged
            </p>
          </div>
        </>
      )}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="space-y-6 pb-20 lg:pb-6"
    >
      {/* Top Banner & Tabs */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Campus Canteen (Demo)
            </h2>
            <Badge variant="emerald">Sample Menu · Counter Pickup Demo</Badge>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Express Counter Pickup · Sample menu and prices for prototype demonstration
          </p>
        </div>

        <div className="inline-flex shrink-0 self-start rounded-xl border border-slate-200 bg-slate-100/80 p-1">
          <button
            type="button"
            onClick={() => switchTab('menu')}
            className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
              activeTab === 'menu'
                ? 'bg-white text-brand-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UtensilsCrossed className="h-3.5 w-3.5 shrink-0" />
            Menu
          </button>
          <button
            type="button"
            onClick={() => switchTab('orders')}
            className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
              activeTab === 'orders'
                ? 'bg-white text-brand-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <History className="h-3.5 w-3.5 shrink-0" />
            Orders &amp; Status
            <span className="rounded-full bg-brand-100 px-1.5 py-0.5 text-[10px] font-bold text-brand-800">
              {orders.length}
            </span>
          </button>
        </div>
      </div>

      {activeTab === 'menu' ? (
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Filters + Menu Items */}
          <div className="space-y-5 lg:col-span-8">
            {/* Search & Veg Filter Bar */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dosa, biryani, coffee, snacks..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => setVegOnly((v) => !v)}
                aria-pressed={vegOnly}
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors ${
                  vegOnly
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Leaf className="h-4 w-4" />
                Pure Veg Only
              </button>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {CANTEEN_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-brand-900 text-white shadow-xs'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Food Grid */}
            {filteredMenu.length === 0 ? (
              <EmptyState
                icon={UtensilsCrossed}
                title="No matching dishes found"
                description="Try clearing your search term or switching off the dietary/category filter."
                action={
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                      setVegOnly(false);
                    }}
                    className="rounded-xl bg-brand-900 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-800"
                  >
                    Reset Filters
                  </button>
                }
              />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {filteredMenu.map((item) => {
                  const qty = getItemQtyInCart(item.id);
                  return (
                    <Card key={item.id} hover className="flex flex-col overflow-hidden">
                      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                        <FoodImage
                          src={item.imageUrl}
                          alt={item.name}
                          category={item.category}
                          className="h-full w-full transition-transform duration-300 hover:scale-105"
                        />
                        <div className="absolute top-3 left-3 flex items-center gap-1.5">
                          <span className="rounded-full bg-white/95 px-2.5 py-1 shadow-xs backdrop-blur-xs">
                            <DietaryIndicator dietary={item.dietary} />
                          </span>
                          {item.popular && (
                            <span className="rounded-full bg-brand-900/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-gold-300">
                              Popular
                            </span>
                          )}
                        </div>
                        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-lg bg-slate-900/75 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
                          <Clock className="h-3 w-3" />
                          {item.prepTimeMins} min
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-sm font-semibold text-slate-900">
                              {item.name}
                            </h3>
                            <span className="shrink-0 font-display text-sm font-bold text-brand-900">
                              {formatCurrency(item.price)}
                            </span>
                          </div>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
                            {item.description}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                          <span className="text-[11px] font-medium text-slate-400">
                            {item.calories}
                          </span>

                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={() => addToCart(item)}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-800"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              Add
                            </button>
                          ) : (
                            <div className="inline-flex items-center rounded-xl border border-brand-200 bg-brand-50">
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.id, qty - 1)}
                                aria-label={`Decrease ${item.name} quantity`}
                                className="px-2.5 py-1.5 text-brand-800 hover:text-brand-950"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-6 text-center font-mono text-xs font-bold text-brand-900">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQuantity(item.id, qty + 1)}
                                aria-label={`Increase ${item.name} quantity`}
                                className="px-2.5 py-1.5 text-brand-800 hover:text-brand-950"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Sticky Desktop Cart Summary */}
          <aside className="hidden lg:sticky lg:top-24 lg:col-span-4 lg:block">
            <Card className="overflow-hidden">{renderCartContent()}</Card>
          </aside>
        </div>
      ) : (
        /* Order History & Status Tab */
        <div className="space-y-4">
          {orders.length === 0 ? (
            <EmptyState
              icon={History}
              title="No canteen orders recorded"
              description="Orders you place in this prototype will appear here with demo order status progression."
              action={
                <button
                  type="button"
                  onClick={() => switchTab('menu')}
                  className="rounded-xl bg-brand-900 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-800"
                >
                  Browse Canteen Menu
                </button>
              }
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {orders.map((order) => (
                <Card key={order.id} className="flex flex-col justify-between p-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-bold text-slate-900">
                            {order.id}
                          </span>
                          <span className="rounded-md bg-brand-50 px-2 py-0.5 font-mono text-xs font-semibold text-brand-800 ring-1 ring-brand-200">
                            Token {order.tokenNumber}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                          {formatDateTime(order.placedAt)} · {order.pickupSlot}
                        </p>
                      </div>
                      <OrderStatusBadge status={order.status} />
                    </div>

                    <div className="divide-y divide-slate-100 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2">
                      {order.items.map((line) => (
                        <div
                          key={line.itemId}
                          className="flex items-center justify-between py-2 text-xs"
                        >
                          <span className="text-slate-700">
                            <span className="font-mono font-semibold text-slate-900">
                              {line.quantity}×
                            </span>{' '}
                            {line.name}
                          </span>
                          <span className="font-medium text-slate-900">
                            {formatCurrency(line.price * line.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {order.notes && (
                      <p className="text-xs text-slate-500">
                        <span className="font-semibold text-slate-700">Note:</span> {order.notes}
                      </p>
                    )}

                    <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                      <span className="text-slate-500">{order.paymentMethod}</span>
                      <span className="font-display text-sm font-bold text-brand-900">
                        {formatCurrency(order.total)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    {order.status !== 'Completed' ? (
                      <button
                        type="button"
                        onClick={() => advanceDemoOrderStatus(order.id)}
                        className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-100"
                      >
                        Demo: Advance Status
                      </button>
                    ) : (
                      <span className="text-[11px] font-medium text-slate-400">
                        Order fulfilled
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        reorderOrder(order);
                        switchTab('menu');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-brand-300 hover:text-brand-800"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Reorder to Tray
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Mobile Floating Cart Bar */}
      {activeTab === 'menu' && cartCount > 0 && (
        <div className="fixed right-4 bottom-4 left-4 z-30 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileCartOpen(true)}
            className="flex w-full items-center justify-between rounded-2xl bg-brand-900 px-5 py-3.5 text-white shadow-xl ring-1 ring-white/10"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 font-mono text-xs font-bold">
                {cartCount}
              </span>
              <div className="text-left">
                <p className="text-xs font-semibold">View Meal Tray</p>
                <p className="text-[11px] text-brand-200">Includes 5% GST</p>
              </div>
            </div>
            <span className="font-display text-sm font-bold text-gold-300">
              {formatCurrency(cartTotal)} →
            </span>
          </button>
        </div>
      )}

      {/* Mobile Cart Drawer */}
      <AnimatePresence>
        {mobileCartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileCartOpen(false)}
              className="fixed inset-0 bg-slate-900/50"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
            >
              <div className="flex items-center justify-end border-b border-slate-100 px-4 py-2">
                <button
                  type="button"
                  onClick={() => setMobileCartOpen(false)}
                  aria-label="Close cart drawer"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-hidden">{renderCartContent()}</div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Checkout Confirmation Modal */}
      <Modal
        open={checkoutOpen}
        onClose={() => !isPlacingOrder && setCheckoutOpen(false)}
        title="Confirm Canteen Order (Demo)"
        subtitle="Review pickup slot and mock payment method. No real transaction occurs."
      >
        <div className="space-y-5">
          <div>
            <label
              htmlFor="pickup-slot"
              className="block text-xs font-semibold text-slate-700"
            >
              Pickup Window
            </label>
            <select
              id="pickup-slot"
              value={pickupSlot}
              onChange={(e) => setPickupSlot(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:outline-none"
            >
              {PICKUP_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-700">
              Demonstration Payment Method
            </p>
            <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('Pay at Counter (Demo)')}
                className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition-colors ${
                  paymentMethod === 'Pay at Counter (Demo)'
                    ? 'border-brand-700 bg-brand-50/70 ring-1 ring-brand-700'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <UtensilsCrossed className="mt-0.5 h-4 w-4 shrink-0 text-brand-800" />
                <div>
                  <p className="text-xs font-semibold text-slate-900">Pay at Counter</p>
                  <p className="text-[11px] text-slate-500">Mock counter token</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('UPI / Card at Counter (Demo)')}
                className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition-colors ${
                  paymentMethod === 'UPI / Card at Counter (Demo)'
                    ? 'border-brand-700 bg-brand-50/70 ring-1 ring-brand-700'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-brand-800" />
                <div>
                  <p className="text-xs font-semibold text-slate-900">UPI / Card at Counter</p>
                  <p className="text-[11px] text-slate-500">Simulated counter option</p>
                </div>
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="kitchen-notes"
              className="block text-xs font-semibold text-slate-700"
            >
              Special Preparation Note (Optional)
            </label>
            <input
              id="kitchen-notes"
              type="text"
              maxLength={120}
              value={kitchenNotes}
              onChange={(e) => setKitchenNotes(e.target.value)}
              placeholder="e.g., Less spicy, pack separately"
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:outline-none"
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Items Subtotal ({cartCount})</span>
              <span>{formatCurrency(cartSubtotal)}</span>
            </div>
            <div className="mt-1.5 flex justify-between text-slate-600">
              <span>Campus GST (5%)</span>
              <span>{formatCurrency(cartTax)}</span>
            </div>
            <div className="mt-2.5 flex justify-between border-t border-slate-200 pt-2.5 text-sm font-bold text-slate-900">
              <span>Total</span>
              <span className="text-brand-900">{formatCurrency(cartTotal)}</span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              disabled={isPlacingOrder}
              onClick={() => setCheckoutOpen(false)}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={isPlacingOrder}
              onClick={handleConfirmOrder}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-brand-800 disabled:opacity-70"
            >
              {isPlacingOrder && <Loader2 className="h-4 w-4 animate-spin" />}
              {isPlacingOrder ? 'Confirming Demo Order...' : 'Confirm Demo Order'}
            </button>
          </div>
        </div>
      </Modal>

      {/* Order Success Confirmation Modal */}
      <Modal
        open={Boolean(confirmedOrder)}
        onClose={() => setConfirmedOrder(null)}
        title="Order Confirmed (Demonstration)"
        subtitle="Your local prototype order has been queued."
      >
        {confirmedOrder && (
          <div className="space-y-5 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Pickup Token Number
              </p>
              <p className="mt-1 font-mono text-3xl font-bold text-brand-900">
                {confirmedOrder.tokenNumber}
              </p>
              <p className="mt-1 font-mono text-xs text-slate-500">
                Order ID: {confirmedOrder.id}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Pickup Slot</span>
                <span className="font-semibold text-slate-900">{confirmedOrder.pickupSlot}</span>
              </div>
              <div className="mt-1.5 flex justify-between">
                <span className="text-slate-500">Payment Mode</span>
                <span className="font-semibold text-slate-900">
                  {confirmedOrder.paymentMethod}
                </span>
              </div>
              <div className="mt-1.5 flex justify-between">
                <span className="text-slate-500">Total Paid (Demo)</span>
                <span className="font-bold text-brand-900">
                  {formatCurrency(confirmedOrder.total)}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-slate-500">
              Prototype Notice: This order is stored locally in your browser and was not sent to
              the live SMRU canteen counter.
            </p>

            <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  switchTab('orders');
                }}
                className="rounded-xl bg-brand-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-brand-800"
              >
                View Order Status
              </button>
              <button
                type="button"
                onClick={() => setConfirmedOrder(null)}
                className="rounded-xl border border-slate-200 px-5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Back to Menu
              </button>
            </div>
          </div>
        )}
      </Modal>
    </motion.div>
  );
}
