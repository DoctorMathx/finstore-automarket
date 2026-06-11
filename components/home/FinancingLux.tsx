"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { BadgeCheck, ArrowRight } from "lucide-react";
import { formatNairaFull } from "@/lib/utils";
import Reveal from "@/components/ui/Reveal";

const partners = ["First Bank", "Access Bank", "GTBank", "FinStore Lend"];

export default function FinancingLux() {
  const [price, setPrice] = useState(35_000_000);
  const [downPct, setDownPct] = useState(20);
  const [term, setTerm] = useState(36);
  const rate = 22;

  const monthly = useMemo(() => {
    const loan = price * (1 - downPct / 100);
    const r = rate / 100 / 12;
    return Math.round((loan * r * Math.pow(1 + r, term)) / (Math.pow(1 + r, term) - 1));
  }, [price, downPct, term]);

  return (
    <section className="lux-bg py-24">
      <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left copy */}
          <Reveal x={-30} y={0} duration={0.8}>
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-gold" />
              <span className="text-gold text-[11px] tracking-luxe uppercase font-medium">Flexible Ownership</span>
            </div>
            <h2 className="font-display text-white font-bold leading-tight" style={{ fontSize: "clamp(1.9rem, 3.5vw, 3rem)" }}>
              Drive Now,
              <br />
              <span className="gold-gradient">Pay Your Way</span>
            </h2>
            <p className="mt-5 text-white/50 text-[15px] leading-relaxed font-light max-w-lg">
              Get pre-approved in as little as 24 hours through our network of trusted lenders.
              Transparent rates, flexible terms, and no hidden charges — tailored to your budget.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {partners.map((p) => (
                <span
                  key={p}
                  className="px-4 py-2 rounded-md text-[12px] tracking-wide text-white/70 lux-card border lux-border"
                >
                  {p}
                </span>
              ))}
            </div>

            <div className="mt-8 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-md border border-gold/25" style={{ backgroundColor: "rgba(201,162,39,0.06)" }}>
              <BadgeCheck size={17} className="text-gold" />
              <span className="text-white/80 text-[13px] font-medium tracking-wide">Instant pre-approval available</span>
            </div>
          </Reveal>

          {/* Right calculator */}
          <Reveal x={30} y={0} duration={0.8} delay={0.1} className="glass-panel rounded-2xl p-8">
            <p className="text-white/45 text-[11px] tracking-luxe uppercase mb-6">Estimate your monthly payment</p>

            {/* Price */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-white/70 text-[13px]">Vehicle Price</span>
                <span className="text-gold text-[14px] font-semibold">{formatNairaFull(price)}</span>
              </div>
              <input
                type="range" min={2_000_000} max={150_000_000} step={500_000}
                value={price} onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full lux-range"
                style={{ accentColor: "#C9A227" }}
              />
            </div>

            {/* Down payment */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-white/70 text-[13px]">Down Payment</span>
                <span className="text-gold text-[14px] font-semibold">{downPct}%</span>
              </div>
              <input
                type="range" min={10} max={60} step={5}
                value={downPct} onChange={(e) => setDownPct(Number(e.target.value))}
                className="w-full"
                style={{ accentColor: "#C9A227" }}
              />
            </div>

            {/* Term */}
            <div className="mb-8">
              <span className="text-white/70 text-[13px] block mb-3">Loan Term</span>
              <div className="grid grid-cols-5 gap-2">
                {[12, 24, 36, 48, 60].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTerm(t)}
                    className={`h-10 rounded-md text-[13px] font-medium transition-all border ${
                      term === t ? "text-[#0A0A0A] border-transparent" : "text-white/60 border-white/10 hover:border-white/25"
                    }`}
                    style={term === t ? { backgroundColor: "#C9A227" } : {}}
                  >
                    {t}m
                  </button>
                ))}
              </div>
            </div>

            {/* Result */}
            <div className="rounded-xl p-6 border border-gold/20" style={{ backgroundColor: "rgba(201,162,39,0.06)" }}>
              <p className="text-white/50 text-[12px] mb-1">Estimated Monthly Payment</p>
              <p className="font-display text-white text-[34px] leading-none">{formatNairaFull(monthly)}</p>
              <p className="text-white/35 text-[11px] mt-2">Based on {rate}% p.a. · Estimate only</p>
            </div>

            <Link
              href="/finance"
              className="group mt-5 flex items-center justify-center gap-2 h-12 rounded-md text-[14px] font-semibold tracking-wide w-full transition-all hover:brightness-110"
              style={{ backgroundColor: "#C9A227", color: "#0A0A0A" }}
            >
              Full Financing Calculator
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
