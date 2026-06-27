"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MENU_ITEMS, CATEGORIES, type Category } from "@/lib/data/menu";
import { useCart } from "@/components/order/CartProvider";
import { Plus, Star } from "lucide-react";

export function MenuTabs() {
  const [active, setActive] = useState<Category>("lauk-utama");
  const { addItem }         = useCart();

  const visibleItems = MENU_ITEMS.filter((item) => item.category === active);

  return (
    <div>
      {/* Tab bar */}
      <div
        role="tablist"
        aria-label="Menu categories"
        className="flex gap-2 overflow-x-auto pb-1 scrollbar-none snap-x snap-mandatory"
      >
        {CATEGORIES.map(({ id, label, labelEn }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${id}`}
              id={`tab-${id}`}
              onClick={() => setActive(id)}
              className={`relative shrink-0 snap-start px-5 py-2.5 rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
                isActive
                  ? "bg-terracotta text-cream"
                  : "bg-cream-dark text-charcoal/70 hover:text-charcoal hover:bg-cream"
              }`}
            >
              <span>{label}</span>
              {isActive && (
                <motion.span
                  layoutId="tab-indicator"
                  className="absolute inset-0 rounded-full bg-terracotta -z-10"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Dulang sharing callout */}
      <div className="mt-6 mb-8 p-4 rounded-2xl bg-sage/10 border border-sage/20 flex gap-3 items-start text-sm">
        <span className="text-sage mt-0.5 shrink-0">🥘</span>
        <p className="text-charcoal/70 leading-relaxed">
          <strong className="text-charcoal">Dulang suggestion:</strong> We recommend 1 main + 1–2
          sides per 2 people, shared on a tray. Ask your server for a dulang pairing.
        </p>
      </div>

      {/* Item grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          id={`panel-${active}`}
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl p-5 border border-wood/10 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-0.5">
                    <h3 className="font-heading font-bold text-charcoal text-base leading-snug">
                      {item.name}
                    </h3>
                    {item.isSignature && (
                      <span className="shrink-0 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-terracotta/10 text-terracotta text-[10px] font-bold uppercase tracking-wide">
                        <Star size={9} className="fill-terracotta" />
                        Signature
                      </span>
                    )}
                  </div>
                  <p className="text-charcoal/45 text-xs italic">{item.nameEn}</p>
                </div>
                <span className="shrink-0 font-heading font-bold text-wood text-lg">
                  RM {item.price}
                </span>
              </div>
              <p className="text-charcoal/60 text-sm leading-relaxed flex-1">
                {item.description}
              </p>
              <button
                onClick={() => addItem(item)}
                aria-label={`Add ${item.name} to your tray`}
                className="mt-auto flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-cream-dark text-charcoal text-sm font-semibold hover:bg-terracotta hover:text-cream transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
              >
                <Plus size={15} />
                Add to Tray
              </button>
            </article>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
