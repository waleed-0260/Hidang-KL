"use client";

import { StaggerReveal, staggerItem } from "@/components/ui/motion";
import { FadeUpWhenVisible } from "@/components/ui/motion";
import { motion } from "framer-motion";

const TESTIMONIALS = [
  {
    quote:
      "The asam pedas here is unlike anything else in KL — genuinely tastes like something my grandmother would make. The dulang setup makes the whole table feel like family.",
    author: "Nadia R.",
    location: "Bangsar",
  },
  {
    quote:
      "Came for a birthday lunch and ended up staying three hours. The bungalow is so relaxed and the food just keeps coming. Already booked again for next month.",
    author: "Farouk M.",
    location: "Petaling Jaya",
  },
  {
    quote:
      "The daging salai masak lemak is incredible — smoky, rich, and perfectly spiced. Service is warm without being fussy. This is what authentic Malay dining feels like.",
    author: "Priya S.",
    location: "Mont Kiara",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 px-5 md:px-8 bg-cream">
      <div className="max-w-5xl mx-auto">
        <FadeUpWhenVisible className="text-center mb-14">
          <p className="text-terracotta text-xs font-semibold uppercase tracking-[0.3em] mb-3">
            What Guests Say
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal">
            Felt Like Home
          </h2>
        </FadeUpWhenVisible>

        <StaggerReveal className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(({ quote, author, location }) => (
            <motion.blockquote
              key={author}
              variants={staggerItem}
              className="bg-cream-dark rounded-3xl p-7 flex flex-col gap-5 border border-wood/10"
            >
              {/* Quote mark */}
              <span className="font-heading text-5xl text-terracotta/30 leading-none select-none" aria-hidden>
                "
              </span>
              <p className="text-charcoal/75 text-sm leading-relaxed -mt-4 flex-1">
                {quote}
              </p>
              <footer className="border-t border-wood/10 pt-4">
                <p className="text-charcoal font-semibold text-sm">{author}</p>
                <p className="text-charcoal/45 text-xs">{location}</p>
              </footer>
            </motion.blockquote>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
