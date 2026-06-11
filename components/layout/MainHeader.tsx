"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Heart, User, Menu, X, ChevronRight } from "lucide-react";

const navLinks = [
  { label: "Buy Cars", href: "/cars" },
  { label: "New Cars", href: "/cars?condition=Brand+New" },
  { label: "Used Cars", href: "/cars?condition=Foreign+Used" },
  { label: "Dealers", href: "/dealers/apex-motors-lagos" },
  { label: "Financing", href: "/finance" },
];

export default function MainHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Transparent over hero only on home + not scrolled
  const transparent = isHome && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          transparent
            ? "bg-transparent border-b border-transparent py-2"
            : "glass-dark py-0"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
          <div className="flex items-center justify-between h-[68px]">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
              <div
                className="w-9 h-9 rounded-md flex items-center justify-center font-bold text-sm transition-transform group-hover:scale-105"
                style={{ backgroundColor: "#C9A227", color: "#0A0A0A" }}
              >
                F
              </div>
              <div className="leading-none">
                <span className="text-[17px] font-semibold tracking-wide text-white font-display">
                  FinStore
                </span>
                <span className="block text-[10px] tracking-luxe-sm uppercase text-gold mt-0.5">
                  AutoMarket
                </span>
              </div>
            </Link>

            {/* Center nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-4 py-2 text-[13px] font-medium tracking-wide text-white/80 hover:text-white transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute bottom-1 left-4 right-4 h-px bg-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                </Link>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-1.5">
              <Link
                href="/cars"
                className="hidden sm:flex w-9 h-9 items-center justify-center rounded-md text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                aria-label="Search"
              >
                <Search size={17} />
              </Link>
              <Link
                href="/saved"
                className="hidden sm:flex w-9 h-9 items-center justify-center rounded-md text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                aria-label="Saved cars"
              >
                <Heart size={17} />
              </Link>
              <Link
                href="/contact"
                className="hidden md:flex items-center gap-1.5 px-3 h-9 rounded-md text-[13px] font-medium text-white/80 hover:text-white hover:bg-white/5 transition-colors"
              >
                <User size={16} />
                Sign In
              </Link>
              <Link
                href="/cars?sell=1"
                className="hidden sm:flex items-center h-9 px-5 rounded-md text-[13px] font-semibold tracking-wide transition-all hover:brightness-110"
                style={{ backgroundColor: "#C9A227", color: "#0A0A0A" }}
              >
                Sell Your Vehicle
              </Link>
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden w-10 h-10 flex items-center justify-center rounded-md text-white hover:bg-white/5"
                aria-label="Open menu"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 bottom-0 w-[82%] max-w-sm lux-secondary border-l lux-border transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between h-[68px] px-5 border-b lux-border">
            <span className="text-white font-display text-lg">Menu</span>
            <button
              onClick={() => setMobileOpen(false)}
              className="w-10 h-10 flex items-center justify-center rounded-md text-white hover:bg-white/5"
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>
          <div className="p-5">
            <nav className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3.5 text-[15px] text-white/85 hover:text-white border-b lux-border"
                >
                  {link.label}
                  <ChevronRight size={16} className="text-white/30" />
                </Link>
              ))}
            </nav>
            <div className="mt-6 space-y-3">
              <Link
                href="/saved"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 py-2 text-sm text-white/70"
              >
                <Heart size={16} /> Saved Cars
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 py-2 text-sm text-white/70"
              >
                <User size={16} /> Sign In
              </Link>
              <Link
                href="/cars?sell=1"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center h-12 rounded-md text-sm font-semibold tracking-wide mt-4"
                style={{ backgroundColor: "#C9A227", color: "#0A0A0A" }}
              >
                Sell Your Vehicle
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
