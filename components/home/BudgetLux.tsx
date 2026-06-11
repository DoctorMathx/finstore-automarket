"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BUDGET_RANGES } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function BudgetLux() {
  return (
    <section className="lux-secondary py-24 border-y lux-border">
      <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
        <SectionHeading
          eyebrow="Tailored to You"
          title="Shop by Budget"
          description="Find exceptional vehicles within your range — transparent pricing, no surprises."
        />

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {BUDGET_RANGES.map((range, i) => {
            const params = new URLSearchParams();
            params.set("priceMin", range.min.toString());
            if (range.max) params.set("priceMax", range.max.toString());
            return (
              <Reveal key={range.label} y={24} duration={0.5} delay={i * 0.06}>
                <Link
                  href={`/cars?${params.toString()}`}
                  className="group flex flex-col justify-between h-40 p-6 rounded-xl lux-card border lux-border hover:border-gold/40 transition-all"
                >
                  <div>
                    <p className="font-display text-white text-[22px] leading-tight group-hover:text-gold transition-colors">
                      {range.label}
                    </p>
                    <p className="text-white/40 text-[12px] mt-2 font-light">{range.description}</p>
                  </div>
                  <span className="flex items-center gap-2 text-[12px] tracking-wide text-gold opacity-0 group-hover:opacity-100 transition-all">
                    Explore <ArrowRight size={13} />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
