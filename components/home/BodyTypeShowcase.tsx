"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "@/components/ui/Reveal";

const categories = [
  {
    label: "SUV",
    value: "SUV",
    count: "420+ vehicles",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900&q=80",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    label: "Sedan",
    value: "Sedan",
    count: "310+ vehicles",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900&q=80",
    span: "",
  },
  {
    label: "Luxury",
    value: "Luxury",
    count: "72+ vehicles",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80",
    span: "",
  },
  {
    label: "Pickup & Truck",
    value: "Pickup/Truck",
    count: "185+ vehicles",
    image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=900&q=80",
    span: "",
  },
  {
    label: "Electric",
    value: "Electric",
    count: "24+ vehicles",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=900&q=80",
    span: "",
  },
  {
    label: "Commercial",
    value: "Commercial",
    count: "56+ vehicles",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=900&q=80",
    span: "lg:col-span-2",
  },
];

export default function BodyTypeShowcase() {
  return (
    <section className="lux-secondary py-24 border-y lux-border">
      <div className="max-w-[1400px] mx-auto px-5 lg:px-8">
        <SectionHeading
          eyebrow="Explore the Range"
          title="Browse by Body Type"
          description="From commanding SUVs to refined sedans — find the style that matches your ambition."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[200px] lg:auto-rows-[210px] gap-5">
          {categories.map((cat, i) => (
            <Reveal
              key={cat.value}
              scale={0.96}
              y={0}
              duration={0.6}
              delay={i * 0.05}
              className={cat.span}
            >
              <Link
                href={`/cars?bodyType=${encodeURIComponent(cat.value)}`}
                className="group relative block w-full h-full rounded-xl overflow-hidden border lux-border"
              >
                <Image
                  src={cat.image}
                  alt={`${cat.label} vehicles`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />

                <div className="absolute inset-0 p-5 flex flex-col justify-end">
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="font-display text-white text-[22px] leading-tight">{cat.label}</h3>
                      <p className="text-gold text-[12px] tracking-wide mt-1">{cat.count}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full glass-dark flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                      <ArrowUpRight size={18} className="text-gold" />
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
