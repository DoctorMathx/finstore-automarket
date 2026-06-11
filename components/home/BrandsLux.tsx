"use client";

import Link from "next/link";
import { POPULAR_BRANDS } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function BrandsLux() {
  return (
    <section className="lux-bg py-24">
      <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
        <SectionHeading
          eyebrow="Marques We Carry"
          title="Browse by Brand"
          description="Quick access to the most sought-after manufacturers in Nigeria."
          link={{ label: "View all brands", href: "/cars" }}
        />

        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4">
          {POPULAR_BRANDS.map((brand, i) => (
            <Reveal key={brand.slug} scale={0.9} y={0} duration={0.4} delay={i * 0.03}>
              <Link
                href={`/cars?make=${encodeURIComponent(brand.name)}`}
                className="group flex flex-col items-center justify-center gap-3 h-28 rounded-xl lux-card border lux-border hover:border-gold/40 transition-all"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-[13px] font-semibold tracking-wide transition-all group-hover:scale-110"
                  style={{ backgroundColor: "rgba(201,162,39,0.10)", color: "#C9A227", border: "1px solid rgba(201,162,39,0.25)" }}
                >
                  {brand.name.slice(0, 2).toUpperCase()}
                </div>
                <span className="text-white/70 text-[12px] font-light text-center px-1 leading-tight group-hover:text-white transition-colors">
                  {brand.name}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="text-white/25 text-[11px] mt-6 text-center font-light">
          Brand names are trademarks of their respective owners, shown for navigation only.
        </p>
      </div>
    </section>
  );
}
