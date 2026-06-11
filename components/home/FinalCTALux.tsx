"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search, MessageCircle, ClipboardCheck, Banknote } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const quickActions = [
  { icon: Search, label: "Browse Inventory", href: "/cars" },
  { icon: MessageCircle, label: "Contact a Dealer", href: "/contact" },
  { icon: ClipboardCheck, label: "Book Inspection", href: "/contact" },
  { icon: Banknote, label: "Request Financing", href: "/finance" },
];

export default function FinalCTALux() {
  return (
    <section className="relative lux-bg py-28 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=2000&q=80"
          alt="Luxury vehicle"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0A0A0A]/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-[#0A0A0A]" />
      </div>

      <div className="relative z-10 max-w-[1000px] mx-auto px-5 lg:px-8 text-center">
        <Reveal y={28} duration={0.8}>
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="h-px w-10 bg-gold" />
            <span className="text-gold text-[11px] tracking-luxe uppercase font-medium">Begin Your Journey</span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-white font-bold leading-[1.1]" style={{ fontSize: "clamp(2.2rem, 5vw, 3.75rem)" }}>
            Your Next Vehicle Awaits
          </h2>
          <p className="mt-6 text-white/55 text-[16px] leading-relaxed font-light max-w-xl mx-auto">
            Join thousands of buyers who found their perfect car on FinStore AutoMarket —
            where premium inventory meets complete peace of mind.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/cars"
              className="group flex items-center gap-2.5 h-[54px] px-9 rounded-md text-[14px] font-semibold tracking-wide transition-all hover:brightness-110"
              style={{ backgroundColor: "#C9A227", color: "#0A0A0A" }}
            >
              Browse Inventory
              <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/cars?sell=1"
              className="flex items-center h-[54px] px-9 rounded-md text-[14px] font-semibold tracking-wide text-white border border-white/20 hover:border-white/50 hover:bg-white/5 transition-all"
            >
              Sell Your Vehicle
            </Link>
          </div>

          {/* Quick actions */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {quickActions.map((action, i) => {
              const Icon = action.icon;
              return (
                <Reveal key={action.label} y={20} duration={0.5} delay={0.1 + i * 0.08}>
                  <Link
                    href={action.href}
                    className="group flex flex-col items-center gap-3 p-5 rounded-xl glass-dark hover:border-gold/30 transition-colors"
                  >
                    <Icon size={22} className="text-gold group-hover:scale-110 transition-transform" />
                    <span className="text-white/80 text-[12px] font-medium tracking-wide text-center">{action.label}</span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
