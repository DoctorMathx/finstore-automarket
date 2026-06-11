"use client";

import Link from "next/link";
import { ShieldCheck, Star, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { mockSellers } from "@/lib/mock-data";
import SectionHeading from "./SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function DealersLux() {
  const dealers = mockSellers.filter((s) => s.type !== "Private Seller").slice(0, 3);

  return (
    <section className="lux-secondary py-24 border-y lux-border">
      <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
        <SectionHeading
          eyebrow="Certified Partners"
          title="Prestigious Dealers"
          description="Established dealerships with proven track records and thousands of satisfied buyers."
          link={{ label: "Explore all dealers", href: "/dealers/apex-motors-lagos" }}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dealers.map((dealer, i) => (
            <Reveal key={dealer.id} y={28} duration={0.6} delay={i * 0.08}>
              <Link
                href={`/dealers/${dealer.slug}`}
                className="group block lux-card rounded-xl p-7 border lux-border hover:border-gold/30 transition-colors h-full"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center font-display text-2xl"
                      style={{ backgroundColor: "rgba(201,162,39,0.10)", color: "#C9A227", border: "1px solid rgba(201,162,39,0.25)" }}
                    >
                      {dealer.name.slice(0, 1)}
                    </div>
                    <div>
                      <h3 className="font-display text-white text-[18px] leading-tight">{dealer.name}</h3>
                      {dealer.verified && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-gold mt-1.5 tracking-wide">
                          <ShieldCheck size={12} />
                          Verified Dealer
                        </span>
                      )}
                    </div>
                  </div>
                  <ArrowUpRight size={18} className="text-white/30 group-hover:text-gold transition-colors" />
                </div>

                <div className="grid grid-cols-3 gap-3 mb-6">
                  {dealer.yearsInBusiness && (
                    <div className="text-center py-3 rounded-lg bg-white/[0.03]">
                      <p className="font-display text-white text-[22px]">{dealer.yearsInBusiness}+</p>
                      <p className="text-white/40 text-[10px] tracking-wide uppercase mt-0.5">Years</p>
                    </div>
                  )}
                  <div className="text-center py-3 rounded-lg bg-white/[0.03]">
                    <p className="font-display text-white text-[22px]">{dealer.totalListings}</p>
                    <p className="text-white/40 text-[10px] tracking-wide uppercase mt-0.5">Vehicles</p>
                  </div>
                  {dealer.rating && (
                    <div className="text-center py-3 rounded-lg bg-white/[0.03]">
                      <p className="font-display text-white text-[22px] flex items-center justify-center gap-1">
                        <Star size={14} className="text-gold fill-gold" />
                        {dealer.rating}
                      </p>
                      <p className="text-white/40 text-[10px] tracking-wide uppercase mt-0.5">Rating</p>
                    </div>
                  )}
                </div>

                <div className="space-y-2.5 text-[13px] text-white/50 font-light">
                  <span className="flex items-center gap-2.5">
                    <MapPin size={13} className="text-white/30" />
                    {dealer.city}, {dealer.state}
                  </span>
                  {dealer.hours && (
                    <span className="flex items-center gap-2.5">
                      <Clock size={13} className="text-white/30" />
                      {dealer.hours}
                    </span>
                  )}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
