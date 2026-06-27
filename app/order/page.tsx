"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Plus, Minus, Star, CheckCircle, ChevronLeft } from "lucide-react";
import { MENU_ITEMS, CATEGORIES, type Category } from "@/lib/data/menu";
import { useCart } from "@/components/order/CartProvider";
import { CartDrawer } from "@/components/order/CartDrawer";

type Step = "browse" | "checkout" | "confirmed";

interface CheckoutData {
  name:     string;
  phone:    string;
  mode:     "pickup" | "delivery";
  address:  string;
  notes:    string;
}

const INITIAL_CHECKOUT: CheckoutData = {
  name: "", phone: "", mode: "pickup", address: "", notes: "",
};

function formatTime(mins: number) {
  if (mins < 60) return `${mins} min`;
  return `${Math.floor(mins / 60)}h ${mins % 60}min`;
}

export default function OrderPage() {
  const { items, count, subtotal, addItem, setQty, clear } = useCart();
  const [activeCategory, setActiveCategory] = useState<Category>("lauk-utama");
  const [drawerOpen, setDrawerOpen]         = useState(false);
  const [step, setStep]                     = useState<Step>("browse");
  const [checkout, setCheckout]             = useState<CheckoutData>(INITIAL_CHECKOUT);
  const [loading, setLoading]               = useState(false);
  const [orderRef, setOrderRef]             = useState("");

  const visibleItems = MENU_ITEMS.filter((i) => i.category === activeCategory);

  function getItemQty(id: string) {
    return items.find((i) => i.id === id)?.quantity ?? 0;
  }

  async function submitOrder(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // TODO: wire up to real backend / payment provider
    await new Promise((r) => setTimeout(r, 1100));
    const ref = `HKL-${Date.now().toString(36).toUpperCase()}`;
    setOrderRef(ref);
    setLoading(false);
    setStep("confirmed");
    clear();
  }

  if (step === "confirmed") {
    const eta = checkout.mode === "delivery" ? 45 : 20;
    return (
      <div className="min-h-screen pt-24 pb-20 px-5 md:px-8 bg-cream-dark flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-sm border border-wood/10"
        >
          <CheckCircle size={56} className="text-sage mx-auto mb-5" />
          <h1 className="font-heading text-3xl font-bold text-charcoal mb-1">Pesanan Diterima!</h1>
          <p className="text-charcoal/50 text-sm mb-8">Order Confirmed</p>
          <div className="bg-cream-dark rounded-2xl p-5 text-sm text-left space-y-3 mb-6">
            <Row label="Order Ref"     value={orderRef} />
            <Row label="Name"          value={checkout.name} />
            <Row label="Type"          value={checkout.mode === "delivery" ? "Delivery" : "Pickup"} />
            <Row label="Est. Time"     value={formatTime(eta)} />
          </div>
          <p className="text-charcoal/45 text-xs leading-relaxed mb-6">
            We'll confirm your order via WhatsApp shortly.
            <br /><strong className="text-charcoal">+60 13-460 0663</strong>
          </p>
          <button
            onClick={() => { setStep("browse"); setCheckout(INITIAL_CHECKOUT); }}
            className="text-terracotta text-sm font-semibold underline underline-offset-2"
          >
            Place another order
          </button>
        </motion.div>
      </div>
    );
  }

  if (step === "checkout") {
    return (
      <div className="min-h-screen pt-24 pb-20 px-5 md:px-8 bg-cream-dark">
        <div className="max-w-xl mx-auto">
          <button
            onClick={() => setStep("browse")}
            className="flex items-center gap-2 text-charcoal/60 hover:text-charcoal text-sm mb-8 transition-colors"
          >
            <ChevronLeft size={16} /> Back to Menu
          </button>

          <h1 className="font-heading text-4xl font-bold text-charcoal mb-2">Checkout</h1>
          <p className="text-charcoal/50 text-sm mb-8">Review your tray and confirm your order.</p>

          {/* Order summary */}
          <div className="bg-white rounded-2xl p-6 border border-wood/10 shadow-sm mb-6">
            <h2 className="font-heading font-bold text-charcoal mb-4">Your Tray</h2>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-charcoal/70">
                    {item.name} <span className="text-charcoal/40">× {item.quantity}</span>
                  </span>
                  <span className="font-semibold text-charcoal">RM {(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-wood/10 mt-4 pt-4 flex justify-between font-heading font-bold text-charcoal">
              <span>Total</span>
              <span className="text-wood">RM {subtotal.toFixed(2)}</span>
            </div>
          </div>

          {/* Checkout form */}
          <form onSubmit={submitOrder} className="bg-white rounded-2xl p-6 border border-wood/10 shadow-sm space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Name" required>
                <input
                  id="co-name" name="name" type="text" required autoComplete="name"
                  value={checkout.name} onChange={(e) => setCheckout((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Ahmad Faris" className={inputCls}
                />
              </Field>
              <Field label="Phone / WhatsApp" required>
                <input
                  id="co-phone" name="phone" type="tel" required autoComplete="tel"
                  value={checkout.phone} onChange={(e) => setCheckout((p) => ({ ...p, phone: e.target.value }))}
                  placeholder="+60 1X-XXX XXXX" className={inputCls}
                />
              </Field>
            </div>

            {/* Mode toggle */}
            <Field label="Order Type" required>
              <div className="flex rounded-xl overflow-hidden border border-border">
                {(["pickup", "delivery"] as const).map((m) => (
                  <button
                    key={m} type="button"
                    onClick={() => setCheckout((p) => ({ ...p, mode: m }))}
                    className={`flex-1 py-2.5 text-sm font-medium capitalize transition-colors ${
                      checkout.mode === m
                        ? "bg-terracotta text-cream"
                        : "bg-cream text-charcoal/60 hover:text-charcoal"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </Field>

            <AnimatePresence>
              {checkout.mode === "delivery" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <Field label="Delivery Address" required>
                    <textarea
                      id="co-address" name="address" rows={2} required
                      value={checkout.address} onChange={(e) => setCheckout((p) => ({ ...p, address: e.target.value }))}
                      placeholder="Full delivery address including postcode"
                      className={`${inputCls} resize-none`}
                    />
                  </Field>
                </motion.div>
              )}
            </AnimatePresence>

            <Field label="Order Notes (optional)">
              <textarea
                id="co-notes" name="notes" rows={2}
                value={checkout.notes} onChange={(e) => setCheckout((p) => ({ ...p, notes: e.target.value }))}
                placeholder="Spice level, allergies, etc."
                className={`${inputCls} resize-none`}
              />
            </Field>

            <p className="text-charcoal/40 text-xs">
              Payment is collected on {checkout.mode === "delivery" ? "delivery" : "pickup"}.
              {/* TODO: wire up to real payment provider */}
            </p>

            <button
              type="submit" disabled={loading}
              className="w-full py-4 rounded-2xl bg-terracotta text-cream font-semibold text-base hover:bg-terra-dark transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
            >
              {loading ? "Confirming…" : `Confirm Order — RM ${subtotal.toFixed(2)}`}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Browse step
  return (
    <div className="pt-24 pb-20 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-8 gap-4">
          <div>
            <p className="text-terracotta text-xs font-semibold uppercase tracking-[0.3em] mb-2">
              Order Online
            </p>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-charcoal">
              Build Your Tray
            </h1>
          </div>
          <button
            onClick={() => setDrawerOpen(true)}
            className="relative flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-terracotta text-cream font-semibold text-sm hover:bg-terra-dark transition-colors shrink-0"
          >
            <ShoppingBag size={18} />
            <span className="hidden sm:inline">Your Tray</span>
            {count > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-charcoal text-cream text-[10px] font-bold flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </div>

        {/* Dulang tip */}
        <div className="mb-8 p-4 rounded-2xl bg-sage/10 border border-sage/20 text-sm">
          <span className="font-semibold text-charcoal">Dulang tip:</span>{" "}
          <span className="text-charcoal/65">
            1 main + 1–2 sides per 2 people, shared. Add nasi putih to complete your tray.
          </span>
        </div>

        {/* Category tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-none"
        >
          {CATEGORIES.map(({ id, label }) => (
            <button
              key={id} role="tab"
              aria-selected={activeCategory === id}
              onClick={() => setActiveCategory(id)}
              className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
                activeCategory === id
                  ? "bg-terracotta text-cream"
                  : "bg-cream-dark text-charcoal/70 hover:text-charcoal"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Item grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {visibleItems.map((item) => {
              const qty = getItemQty(item.id);
              return (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-wood/10 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow"
                >
                  {/* Colour band */}
                  <div
                    className="h-3 w-full"
                    style={{ background: "linear-gradient(90deg, #6B4226, #A8492E)" }}
                  />
                  <div className="p-5 flex flex-col gap-3 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-heading font-bold text-charcoal text-base leading-snug">
                            {item.name}
                          </h3>
                          {item.isSignature && (
                            <span className="shrink-0 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-terracotta/10 text-terracotta text-[10px] font-bold">
                              <Star size={9} className="fill-terracotta" /> Signature
                            </span>
                          )}
                        </div>
                        <p className="text-charcoal/40 text-xs italic">{item.nameEn}</p>
                      </div>
                      <span className="shrink-0 font-heading font-bold text-wood text-lg">
                        RM {item.price}
                      </span>
                    </div>

                    <p className="text-charcoal/60 text-sm leading-relaxed flex-1 line-clamp-2">
                      {item.description}
                    </p>

                    {/* Stepper */}
                    <div className="mt-auto pt-3 border-t border-wood/10 flex items-center justify-between gap-3">
                      {qty === 0 ? (
                        <button
                          onClick={() => addItem(item)}
                          aria-label={`Add ${item.name} to your tray`}
                          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-cream-dark text-charcoal text-sm font-semibold hover:bg-terracotta hover:text-cream transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                        >
                          <Plus size={15} /> Add to Tray
                        </button>
                      ) : (
                        <div className="flex-1 flex items-center justify-between gap-3">
                          <button
                            onClick={() => setQty(item.id, qty - 1)}
                            aria-label="Decrease"
                            className="w-9 h-9 rounded-xl border border-wood/20 flex items-center justify-center text-charcoal hover:bg-cream-dark transition-colors"
                          >
                            <Minus size={15} />
                          </button>
                          <span className="font-heading font-bold text-charcoal text-base w-6 text-center">
                            {qty}
                          </span>
                          <button
                            onClick={() => setQty(item.id, qty + 1)}
                            aria-label="Increase"
                            className="w-9 h-9 rounded-xl border border-wood/20 flex items-center justify-center text-charcoal hover:bg-cream-dark transition-colors"
                          >
                            <Plus size={15} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Floating checkout button on mobile */}
        <AnimatePresence>
          {count > 0 && (
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed bottom-6 inset-x-5 md:hidden z-30"
            >
              <button
                onClick={() => setDrawerOpen(true)}
                className="w-full flex items-center justify-between px-6 py-4 rounded-2xl bg-terracotta text-cream shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-cream/20 text-cream text-xs font-bold flex items-center justify-center">
                    {count}
                  </span>
                  <span className="font-semibold text-sm">View Your Tray</span>
                </div>
                <span className="font-heading font-bold text-base">RM {subtotal.toFixed(2)}</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Cart Drawer */}
      <CartDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onCheckout={() => { setDrawerOpen(false); setStep("checkout"); }}
      />
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-charcoal text-sm font-medium">
        {label}{required && <span className="text-terracotta ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-charcoal/50">{label}</span>
      <span className="text-charcoal font-medium text-right">{value}</span>
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-border bg-cream px-4 py-3 text-charcoal text-sm placeholder:text-charcoal/35 focus:outline-none focus:ring-2 focus:ring-terracotta focus:border-transparent transition";
