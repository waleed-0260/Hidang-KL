import type { Metadata } from "next";
import { ReserveForm } from "@/components/reserve/ReserveForm";

export const metadata: Metadata = {
  title: "Reserve a Table — Hidang KL",
  description:
    "Book your dulang dining experience at Hidang KL. Open daily 11am–10pm, closed Fridays. Walk-ins welcome, booking recommended.",
};

export default function ReservePage() {
  return (
    <div className="pt-24 pb-20 px-5 md:px-8 bg-cream-dark min-h-screen">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-terracotta text-xs font-semibold uppercase tracking-[0.3em] mb-3">
            Reservations
          </p>
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-charcoal">
            Reserve a Table
          </h1>
          <p className="mt-4 text-charcoal/55 text-base leading-relaxed">
            Anda tempah, kami masak dan hidang di meja.
            <br />
            <span className="text-charcoal/40 text-sm italic">
              You order, we cook, we serve at your table.
            </span>
          </p>
        </div>

        <ReserveForm />
      </div>
    </div>
  );
}
