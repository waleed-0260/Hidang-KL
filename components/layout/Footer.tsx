import Link from "next/link";
import { MapPin, Phone, Clock, AtSign, Globe } from "lucide-react";

const QUICK_LINKS: [string, string][] = [
  ["/",        "Home"],
  ["/menu",    "Menu"],
  ["/about",   "About Us"],
  ["/reserve", "Reserve a Table"],
  ["/order",   "Order Online"],
];

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream/75">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <p className="font-heading text-2xl font-bold text-cream tracking-widest">
            HIDANG KL
          </p>
          <p className="mt-1 text-sm italic text-cream/50">
            "Selera Kampung, Selera Kita"
          </p>
          <p className="mt-3 text-sm leading-relaxed text-cream/60">
            Anda tempah, kami masak dan hidang di meja.
          </p>
          <div className="flex gap-4 mt-5">
            <a
              href="https://www.instagram.com/hidangkl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Hidang KL on Instagram"
            >
              <AtSign
                size={19}
                className="text-cream/50 hover:text-terracotta transition-colors"
              />
            </a>
            <a
              href="https://www.facebook.com/hidangkl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Hidang KL on Facebook"
            >
              <Globe
                size={19}
                className="text-cream/50 hover:text-terracotta transition-colors"
              />
            </a>
          </div>
        </div>

        {/* Contact */}
        <div>
          <p className="text-cream text-xs font-semibold uppercase tracking-widest mb-4">
            Find Us
          </p>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin size={15} className="shrink-0 mt-0.5 text-terracotta" />
              <span>
                20, Jalan Mesra, Off Jalan Damai,
                <br />
                55000 Kuala Lumpur
              </span>
            </li>
            <li className="flex gap-3">
              <Phone size={15} className="shrink-0 mt-0.5 text-terracotta" />
              <a href="tel:+60134600663" className="hover:text-cream transition-colors">
                +60 13-460 0663
              </a>
            </li>
            <li className="flex gap-3">
              <Clock size={15} className="shrink-0 mt-0.5 text-terracotta" />
              <span>
                Daily 11am – 10pm
                <br />
                <span className="text-cream/45 text-xs">Closed Fridays</span>
              </span>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <p className="text-cream text-xs font-semibold uppercase tracking-widest mb-4">
            Quick Links
          </p>
          <ul className="space-y-2 text-sm">
            {QUICK_LINKS.map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-cream/65 hover:text-cream transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10 py-4 text-center text-xs text-cream/35">
        © {new Date().getFullYear()} Hidang KL. All rights reserved.
      </div>
    </footer>
  );
}
