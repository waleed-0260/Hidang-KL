"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "./CartProvider";

interface CartDrawerProps {
  open:    boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export function CartDrawer({ open, onClose, onCheckout }: CartDrawerProps) {
  const { items, subtotal, removeItem, setQty } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-charcoal/50 backdrop-blur-sm"
            aria-hidden
          />

          {/* Drawer */}
          <motion.aside
            key="drawer"
            role="dialog"
            aria-label="Your Tray"
            aria-modal="true"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-cream shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-wood/10">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-terracotta" />
                <h2 className="font-heading font-bold text-charcoal text-lg">Your Tray</h2>
                {items.length > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-terracotta text-cream text-xs font-bold">
                    {items.reduce((s, i) => s + i.quantity, 0)}
                  </span>
                )}
              </div>
              <button
                onClick={onClose}
                aria-label="Close tray"
                className="p-1.5 rounded-lg text-charcoal/60 hover:text-charcoal hover:bg-cream-dark transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-16">
                  <ShoppingBag size={40} className="text-charcoal/20" />
                  <p className="text-charcoal/40 text-sm">Your tray is empty.</p>
                  <button onClick={onClose} className="text-terracotta text-sm font-semibold underline underline-offset-2">
                    Browse the menu
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 py-4 border-b border-wood/10 last:border-0">
                    {/* Colour swatch */}
                    <div
                      className="shrink-0 w-14 h-14 rounded-xl"
                      style={{ background: "linear-gradient(135deg, #6B4226, #A8492E)" }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-heading font-bold text-charcoal text-sm leading-snug line-clamp-1">
                        {item.name}
                      </p>
                      <p className="text-charcoal/45 text-xs mt-0.5">RM {item.price} each</p>
                      <div className="flex items-center gap-3 mt-3">
                        <button
                          onClick={() => setQty(item.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 rounded-full border border-wood/20 flex items-center justify-center text-charcoal hover:bg-cream-dark transition-colors"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="text-charcoal font-semibold text-sm w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => setQty(item.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 rounded-full border border-wood/20 flex items-center justify-center text-charcoal hover:bg-cream-dark transition-colors"
                        >
                          <Plus size={13} />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="ml-auto text-charcoal/30 hover:text-red-400 transition-colors"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                    <p className="shrink-0 font-heading font-bold text-wood text-base">
                      RM {(item.price * item.quantity).toFixed(0)}
                    </p>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-wood/10 space-y-4 bg-cream">
                <div className="flex justify-between items-center">
                  <span className="text-charcoal/60 text-sm">Subtotal</span>
                  <span className="font-heading font-bold text-charcoal text-lg">
                    RM {subtotal.toFixed(2)}
                  </span>
                </div>
                <p className="text-charcoal/40 text-xs">
                  Taxes and delivery (if applicable) calculated at checkout.
                </p>
                <button
                  onClick={onCheckout}
                  className="w-full py-3.5 rounded-2xl bg-terracotta text-cream font-semibold text-sm hover:bg-terra-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
