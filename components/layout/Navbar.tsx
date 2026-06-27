"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/order/CartProvider";

const NAV_LINKS = [
  { href: "/",        label: "Home" },
  { href: "/menu",    label: "Menu" },
  { href: "/about",   label: "About" },
  { href: "/order",   label: "Order" },
];

export function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const pathname                  = usePathname();
  const { count }                 = useCart();
  const isHome                    = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  const solid = scrolled || !isHome;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-cream/95 backdrop-blur-md shadow-sm border-b border-wood/10"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
        {/* Wordmark */}
        <Link
          href="/"
          className={`font-heading text-xl font-bold tracking-widest transition-colors ${
            solid ? "text-charcoal" : "text-cream"
          }`}
        >
          HIDANG KL
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium transition-colors ${
                solid ? "text-charcoal/80 hover:text-charcoal" : "text-cream/80 hover:text-cream"
              } ${pathname === href ? "font-semibold" : ""}`}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/order"
            className="relative flex items-center gap-1.5 text-sm font-semibold text-cream/90 hover:text-cream transition-colors"
            aria-label="Your Tray"
          >
            <ShoppingBag
              size={18}
              className={solid ? "text-charcoal/70" : "text-cream/80"}
            />
            {count > 0 && (
              <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-terracotta text-cream text-[10px] font-bold flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
          <Link
            href="/reserve"
            className="ml-1 px-5 py-2 rounded-full bg-terracotta text-cream text-sm font-semibold hover:bg-terra-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2"
          >
            Reserve
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-3">
          <Link href="/order" className="relative p-1" aria-label="Your Tray">
            <ShoppingBag
              size={20}
              className={solid ? "text-charcoal" : "text-cream"}
            />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-terracotta text-cream text-[10px] font-bold flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
            className={`p-1 ${solid ? "text-charcoal" : "text-cream"}`}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="md:hidden bg-cream/98 backdrop-blur-md border-b border-wood/10 px-5 pb-6 pt-2 flex flex-col gap-4"
          >
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`text-base font-medium text-charcoal py-1 ${
                  pathname === href ? "text-terracotta font-semibold" : ""
                }`}
              >
                {label}
              </Link>
            ))}
            <Link
              href="/reserve"
              className="mt-2 px-5 py-3 rounded-full bg-terracotta text-cream text-sm font-semibold text-center"
            >
              Reserve a Table
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
