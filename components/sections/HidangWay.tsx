"use client";

import { FadeUpWhenVisible, StaggerReveal, staggerItem } from "@/components/ui/motion";
import { motion } from "framer-motion";
import { ClipboardList, Flame, UtensilsCrossed } from "lucide-react";

const STEPS = [
  {
    icon: ClipboardList,
    title: "Anda Tempah",
    titleEn: "You Order",
    desc: "Browse our menu of heirloom Malay recipes. Choose what calls to you — our team will guide you.",
  },
  {
    icon: Flame,
    title: "Kami Masak",
    titleEn: "We Cook",
    desc: "Your food is prepared fresh to order in our kitchen, using family recipes and market-fresh ingredients.",
  },
  {
    icon: UtensilsCrossed,
    title: "Hidang di Meja",
    titleEn: "Served at Your Table",
    desc: "Dishes arrive together on your dulang — a communal tray set right at your table, kampung-style.",
  },
];

export function HidangWay() {
  return (
    <section className="py-24 px-5 md:px-8 bg-charcoal text-cream">
      <div className="max-w-5xl mx-auto">
        <FadeUpWhenVisible className="text-center mb-14">
          <p className="text-terracotta text-xs font-semibold uppercase tracking-[0.3em] mb-3">
            The Concept
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-cream">
            The Hidang Way
          </h2>
          <p className="mt-4 text-cream/55 max-w-lg mx-auto text-base leading-relaxed">
            Dulang dining the way it was always meant — home-cooked, shared,
            and unhurried.
          </p>
        </FadeUpWhenVisible>

        <StaggerReveal className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {STEPS.map(({ icon: Icon, title, titleEn, desc }, i) => (
            <motion.div
              key={title}
              variants={staggerItem}
              className="relative flex flex-col items-center text-center p-8 rounded-3xl bg-cream/5 border border-cream/10 hover:bg-cream/8 transition-colors"
            >
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-terracotta text-cream text-sm font-bold flex items-center justify-center font-heading">
                {i + 1}
              </span>
              <div className="mt-2 w-12 h-12 rounded-2xl bg-wood/30 flex items-center justify-center mb-5">
                <Icon size={22} className="text-terracotta" />
              </div>
              <p className="font-heading text-xl font-bold text-cream mb-0.5">{title}</p>
              <p className="text-cream/40 text-xs italic mb-3">{titleEn}</p>
              <p className="text-cream/65 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
