"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FadeUpWhenVisible, StaggerReveal, staggerItem } from "@/components/ui/motion";
import { HIDANG_PICKS } from "@/lib/data/menu";

const DISH_GRADIENTS = [
  "from-[#6B4226] to-[#A8492E]",
  "from-[#5C3018] to-[#8B5A2B]",
  "from-[#A8492E] to-[#6B7752]",
  "from-[#3A2A1F] to-[#6B4226]",
  "from-[#8B5A2B] to-[#A8492E]",
  "from-[#6B7752] to-[#5C4033]",
];

export function DulangFavourites() {
  const dishes = HIDANG_PICKS.slice(0, 6);

  return (
    <section className="py-24 px-5 md:px-8 bg-cream-dark">
      <div className="max-w-6xl mx-auto">
        <FadeUpWhenVisible className="text-center mb-14">
          <p className="text-terracotta text-xs font-semibold uppercase tracking-[0.3em] mb-3">
            Dulang Favourites
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal">
            Hidang Picks
          </h2>
          <p className="mt-4 text-charcoal/55 max-w-md mx-auto text-base">
            The dishes our regulars come back for, week after week.
          </p>
        </FadeUpWhenVisible>

        <StaggerReveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {dishes.map((dish, i) => (
            <motion.article
              key={dish.id}
              variants={staggerItem}
              className="group rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Image placeholder */}
              <div
                className={`relative h-44 bg-gradient-to-br ${DISH_GRADIENTS[i % DISH_GRADIENTS.length]} flex items-end p-4`}
              >
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-terracotta text-cream text-[10px] font-bold uppercase tracking-wide">
                  Hidang Pick
                </span>
                {/* Decorative texture */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 20% 80%, #F5EDE0 1px, transparent 1px), radial-gradient(circle at 70% 30%, #F5EDE0 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <p className="relative text-cream/60 text-xs">[Dish photo placeholder]</p>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-heading text-lg font-bold text-charcoal leading-snug">
                  {dish.name}
                </h3>
                <p className="text-charcoal/50 text-xs italic mb-2">{dish.nameEn}</p>
                <p className="text-charcoal/65 text-sm leading-relaxed line-clamp-2">
                  {dish.description}
                </p>
                <div className="flex items-center justify-between mt-4">
                  <span className="font-heading text-wood text-lg font-bold">
                    RM {dish.price}
                  </span>
                  <Link
                    href="/menu"
                    className="text-terracotta text-xs font-semibold hover:underline"
                  >
                    See full menu →
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </StaggerReveal>

        <FadeUpWhenVisible className="text-center mt-12">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-terracotta text-terracotta font-semibold text-sm hover:bg-terracotta hover:text-cream transition-colors"
          >
            View Full Menu
          </Link>
        </FadeUpWhenVisible>
      </div>
    </section>
  );
}
