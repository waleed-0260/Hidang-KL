import Link from "next/link";
import { FadeUpWhenVisible } from "@/components/ui/motion";

export function CTABanner() {
  return (
    <section
      className="py-24 px-5 md:px-8 text-center"
      style={{
        background:
          "linear-gradient(135deg, #3A2A1F 0%, #6B4226 40%, #A8492E 100%)",
      }}
    >
      <FadeUpWhenVisible>
        <p className="text-cream/50 text-xs font-semibold uppercase tracking-[0.3em] mb-4">
          Book Your Table
        </p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-cream mb-4">
          Anda Tempah,
          <br />
          Kami Masak dan Hidang
        </h2>
        <p className="text-cream/60 text-base max-w-md mx-auto mb-10">
          Walk-ins are always welcome — but booking is recommended, especially
          for lunch and weekends.
        </p>
        <Link
          href="/reserve"
          className="inline-flex items-center px-9 py-4 rounded-full bg-cream text-charcoal font-semibold text-sm hover:bg-cream-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
        >
          Reserve a Table
        </Link>
      </FadeUpWhenVisible>
    </section>
  );
}
