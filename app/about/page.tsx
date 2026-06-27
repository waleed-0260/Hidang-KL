import type { Metadata } from "next";
import Link from "next/link";
import { FadeUpWhenVisible } from "@/components/ui/motion";
import {
  Wind,
  DoorOpen,
  TreePalm,
  UtensilsCrossed,
  CarFront,
  Compass,
  CalendarDays,
  Handshake,
  Church,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About — Hidang KL",
  description:
    "Learn the story behind Hidang KL — heirloom Malay kampung cooking in a warm bungalow in Kuala Lumpur.",
};

const SPACE_FEATURES = [
  { icon: Wind,           label: "A/C Indoor Dining",      desc: "Comfortable air-conditioned main hall with traditional decor." },
  { icon: DoorOpen,       label: "Private Dining Room",     desc: "A secluded room for intimate gatherings or corporate events." },
  { icon: TreePalm,       label: "Outdoor Terrace",         desc: "Shaded open-air seating surrounded by greenery." },
  { icon: UtensilsCrossed,label: "Local Artwork",           desc: "Curated batik and kampung art throughout the space." },
  { icon: CarFront,       label: "Ample Parking",           desc: "On-site parking plus street parking nearby." },
  { icon: Compass,        label: "Surau On-Site",           desc: "Prayer room available for all guests." },
];

const SERVICES = [
  { icon: CalendarDays, title: "Birthday Celebrations",   desc: "Dulang packages for intimate and large birthday gatherings, set up in our private room or main hall." },
  { icon: Handshake,    title: "Corporate Events",         desc: "Full catering and event service for team lunches, client hosting, or AGMs. We handle the food so you handle the people." },
  { icon: Church,       title: "Weddings & Kenduri",       desc: "Traditional dulang-style wedding catering. We bring kampung warmth and abundance to your special day." },
];

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20">
      {/* Hero band */}
      <section
        className="py-24 px-5 md:px-8 text-center"
        style={{
          background: "linear-gradient(150deg, #3A2A1F 0%, #5C3018 40%, #8B5A2B 100%)",
        }}
      >
        <FadeUpWhenVisible>
          <p className="text-terracotta text-xs font-semibold uppercase tracking-[0.3em] mb-4">
            Our Story
          </p>
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-cream leading-tight mb-6">
            Kampung Soul,
            <br />
            City Heart
          </h1>
          <p className="text-cream/65 text-base max-w-xl mx-auto leading-relaxed">
            Hidang KL is an ode to the Malay kampung kitchen — unhurried,
            generous, and deeply rooted in heirloom recipes. We brought it into
            a converted old bungalow in KL so that everyone could have a seat
            at the table.
          </p>
        </FadeUpWhenVisible>
      </section>

      {/* Philosophy */}
      <section className="py-24 px-5 md:px-8 bg-cream">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Photo placeholder */}
          <FadeUpWhenVisible>
            <div
              className="rounded-3xl overflow-hidden aspect-[4/3] shadow-xl"
              style={{
                background: "linear-gradient(135deg, #6B4226 0%, #A8492E 50%, #6B7752 100%)",
              }}
            >
              <div className="h-full flex flex-col items-center justify-end p-8">
                <p className="font-heading text-cream/70 text-lg italic text-center">
                  "The bungalow kitchen"
                </p>
                <p className="text-cream/35 text-xs mt-1">[Photo placeholder]</p>
              </div>
            </div>
          </FadeUpWhenVisible>

          <FadeUpWhenVisible delay={0.12}>
            <p className="text-terracotta text-xs font-semibold uppercase tracking-[0.3em] mb-4">
              Philosophy
            </p>
            <h2 className="font-heading text-4xl font-bold text-charcoal mb-6 leading-tight">
              Food That Tastes
              <br />
              Like a Memory
            </h2>
            <div className="space-y-4 text-charcoal/65 text-base leading-relaxed">
              <p>
                The dulang tradition — a shared tray of dishes placed in the centre of the
                table — is central to how Malay families eat together. It is generous,
                communal, and unhurried. It is how we eat at Hidang KL.
              </p>
              <p>
                Every recipe in our kitchen is an heirloom. Our asam pedas is Muar-style,
                passed down through memory, not a recipe card. Our daging salai is smoked
                by hand. Nothing comes from a packet. Nothing is rushed.
              </p>
              <p>
                We converted an old bungalow because a bungalow feels like home. Rattan
                chairs, teak tables, soft lighting, local batik — the setting is the
                promise that what arrives at your table will feel like it was cooked
                by someone who loves you.
              </p>
            </div>
          </FadeUpWhenVisible>
        </div>
      </section>

      {/* The Space */}
      <section className="py-24 px-5 md:px-8 bg-cream-dark">
        <div className="max-w-5xl mx-auto">
          <FadeUpWhenVisible className="text-center mb-14">
            <p className="text-terracotta text-xs font-semibold uppercase tracking-[0.3em] mb-3">
              The Space
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-charcoal">
              Inside the Bungalow
            </h2>
            <p className="mt-4 text-charcoal/55 max-w-md mx-auto text-base">
              A converted old bungalow in Jalan Mesra, restored to its warm character
              and made comfortable for the way Malaysians like to eat.
            </p>
          </FadeUpWhenVisible>

          {/* Photo gallery band */}
          <FadeUpWhenVisible delay={0.08} className="grid grid-cols-3 gap-3 mb-12">
            {[
              { gradient: "from-[#3A2A1F] to-[#6B4226]", label: "Main Hall" },
              { gradient: "from-[#6B4226] to-[#A8492E]", label: "Private Room" },
              { gradient: "from-[#8B5A2B] to-[#6B7752]", label: "Outdoor Terrace" },
            ].map(({ gradient, label }) => (
              <div
                key={label}
                className={`bg-gradient-to-br ${gradient} rounded-2xl aspect-square flex items-end p-3`}
              >
                <span className="text-cream/60 text-xs">{label}</span>
              </div>
            ))}
          </FadeUpWhenVisible>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {SPACE_FEATURES.map(({ icon: Icon, label, desc }) => (
              <FadeUpWhenVisible key={label}>
                <div className="bg-white rounded-2xl p-5 border border-wood/10 shadow-sm h-full">
                  <div className="w-10 h-10 rounded-xl bg-terracotta/10 flex items-center justify-center mb-3">
                    <Icon size={18} className="text-terracotta" />
                  </div>
                  <p className="font-heading font-bold text-charcoal text-sm mb-1">{label}</p>
                  <p className="text-charcoal/55 text-sm leading-relaxed">{desc}</p>
                </div>
              </FadeUpWhenVisible>
            ))}
          </div>
        </div>
      </section>

      {/* Events & Catering */}
      <section className="py-24 px-5 md:px-8 bg-charcoal text-cream">
        <div className="max-w-5xl mx-auto">
          <FadeUpWhenVisible className="text-center mb-14">
            <p className="text-terracotta text-xs font-semibold uppercase tracking-[0.3em] mb-3">
              Events & Catering
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-cream">
              Bring the Dulang to
              <br />
              Your Occasion
            </h2>
            <p className="mt-4 text-cream/55 max-w-md mx-auto text-base">
              From intimate kenduri to large corporate gatherings — we cook, and we
              hidang wherever you need us.
            </p>
          </FadeUpWhenVisible>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.map(({ icon: Icon, title, desc }) => (
              <FadeUpWhenVisible key={title}>
                <div className="bg-cream/5 border border-cream/10 rounded-3xl p-7 h-full flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-terracotta/20 flex items-center justify-center">
                    <Icon size={20} className="text-terracotta" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-cream">{title}</h3>
                  <p className="text-cream/60 text-sm leading-relaxed flex-1">{desc}</p>
                </div>
              </FadeUpWhenVisible>
            ))}
          </div>

          <FadeUpWhenVisible className="text-center mt-12">
            <p className="text-cream/55 text-sm mb-5">
              Enquire about event catering and private dining packages.
            </p>
            <Link
              href="/reserve"
              className="inline-flex items-center px-8 py-3.5 rounded-full bg-terracotta text-cream font-semibold text-sm hover:bg-terra-dark transition-colors"
            >
              Make an Enquiry
            </Link>
          </FadeUpWhenVisible>
        </div>
      </section>
    </div>
  );
}
