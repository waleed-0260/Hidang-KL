import type { Metadata } from "next";
import { MenuTabs } from "@/components/menu/MenuTabs";

export const metadata: Metadata = {
  title: "Menu — Hidang KL",
  description:
    "Explore authentic Malay kampung dishes at Hidang KL — from Asam Pedas to Rendang Daging, served dulang-style.",
};

export default function MenuPage() {
  return (
    <div className="pt-24 pb-20 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="text-terracotta text-xs font-semibold uppercase tracking-[0.3em] mb-3">
            Hidang KL Menu
          </p>
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-charcoal">
            What We Cook
          </h1>
          <p className="mt-4 text-charcoal/55 max-w-md mx-auto text-base leading-relaxed">
            Every dish is prepared fresh to order. Prices are per portion — designed to be
            shared on your dulang tray.
          </p>
        </div>

        <MenuTabs />
      </div>
    </div>
  );
}
