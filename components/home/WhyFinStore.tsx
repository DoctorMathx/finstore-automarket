"use client";

import { BadgeCheck, ClipboardCheck, Banknote, ShieldCheck, Truck, Award } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "@/components/ui/Reveal";

const pillars = [
  { icon: BadgeCheck, title: "Verified Listings", desc: "Every vehicle is reviewed and authenticated by our team before it goes live." },
  { icon: ClipboardCheck, title: "Inspection Support", desc: "Book certified mechanics for a thorough pre-purchase inspection, anywhere." },
  { icon: Banknote, title: "Financing", desc: "Flexible payment plans and pre-approval through trusted partner lenders." },
  { icon: ShieldCheck, title: "Escrow Protection", desc: "Funds are held securely and released only when you're satisfied." },
  { icon: Truck, title: "Secure Delivery", desc: "Insured inter-state vehicle delivery to your doorstep across Nigeria." },
  { icon: Award, title: "Trusted Dealers", desc: "A curated network of rated dealerships and verified private sellers." },
];

export default function WhyFinStore() {
  return (
    <section className="lux-bg py-24">
      <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
        <SectionHeading
          eyebrow="The FinStore Standard"
          title="Why Buy With Confidence"
          description="We've engineered every step of the journey to make buying a high-value vehicle feel effortless and secure."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <Reveal
                key={pillar.title}
                y={24}
                duration={0.6}
                delay={i * 0.06}
                className="group relative lux-card rounded-xl p-8 border lux-border hover:border-gold/30 transition-colors overflow-hidden"
              >
                {/* Gold glow on hover */}
                <div
                  className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl"
                  style={{ backgroundColor: "rgba(201,162,39,0.12)" }}
                />
                <div
                  className="relative w-14 h-14 rounded-lg flex items-center justify-center mb-6 border border-gold/20"
                  style={{ backgroundColor: "rgba(201,162,39,0.08)" }}
                >
                  <Icon size={24} className="text-gold" />
                </div>
                <h3 className="relative font-display text-white text-[21px] mb-3">{pillar.title}</h3>
                <p className="relative text-white/60 text-[14px] leading-relaxed font-light">{pillar.desc}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
