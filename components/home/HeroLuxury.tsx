"use client";

import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, BadgeCheck, Banknote, Lock, ArrowRight, ChevronDown } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const trustIndicators = [
  { icon: ShieldCheck, label: "Inspection Verified" },
  { icon: Banknote, label: "Financing Available" },
  { icon: BadgeCheck, label: "Verified Dealers" },
  { icon: Lock, label: "Secure Transactions" },
];

export default function HeroLuxury() {
  return (
    <section className="relative min-h-screen lux-bg overflow-hidden flex items-center">
      {/* Background vehicle image */}
      <div className="absolute inset-0 lg:left-[28%] animate-kenburns">
        <Image
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=2000&q=85"
          alt="Premium luxury vehicle in a dark studio environment"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      {/* Cinematic overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/40" />
      <div className="absolute inset-0 lux-vignette" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 lg:px-8 pt-28 pb-16">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <Reveal immediate y={20} className="flex items-center gap-3 mb-7">
            <span className="h-px w-10 bg-gold" />
            <span className="text-gold text-[11px] tracking-luxe uppercase font-semibold">
              Africa&apos;s Premium Automotive Marketplace
            </span>
          </Reveal>

          {/* Headline */}
          <Reveal immediate delay={0.1} y={28}>
            <h1
              className="font-display text-white font-bold leading-[1.05] text-balance"
              style={{ fontSize: "clamp(2.6rem, 6vw, 4.75rem)", textShadow: "0 2px 30px rgba(0,0,0,0.5)" }}
            >
              Find Your Next
              <br />
              <span className="gold-gradient">Luxury Vehicle</span>
            </h1>
          </Reveal>

          {/* Subheadline */}
          <Reveal immediate delay={0.2} y={24}>
            <p className="mt-7 text-white/80 text-base md:text-lg leading-relaxed max-w-xl font-light">
              Browse verified vehicles from trusted dealers across Nigeria.
              Premium inventory. Transparent pricing. Secure transactions.
            </p>
          </Reveal>

          {/* CTAs */}
          <Reveal immediate delay={0.3} y={24} className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/cars"
              className="group flex items-center gap-2.5 h-[54px] px-8 rounded-md text-[14px] font-semibold tracking-wide transition-all hover:brightness-110"
              style={{ backgroundColor: "#C9A227", color: "#0A0A0A" }}
            >
              Browse Inventory
              <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/finance"
              className="flex items-center gap-2.5 h-[54px] px-8 rounded-md text-[14px] font-semibold tracking-wide text-white border border-white/25 hover:border-white/60 hover:bg-white/5 transition-all backdrop-blur-sm"
            >
              Get Financing
            </Link>
          </Reveal>

          {/* Trust indicators */}
          <Reveal immediate delay={0.4} y={24} className="mt-14 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-8 gap-y-4">
            {trustIndicators.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-2.5">
                  <Icon size={16} className="text-gold shrink-0" />
                  <span className="text-white/85 text-[13px] font-normal tracking-wide">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2">
        <span className="text-white/50 text-[10px] tracking-luxe uppercase">Scroll</span>
        <ChevronDown size={18} className="text-gold animate-bounce" />
      </div>
    </section>
  );
}
