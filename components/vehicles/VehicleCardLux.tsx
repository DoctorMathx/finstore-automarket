"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Heart, Gauge, Fuel, Settings2, MapPin, ShieldCheck, ArrowUpRight } from "lucide-react";
import type { Vehicle } from "@/lib/types";
import { formatNairaFull, formatKm, formatNaira } from "@/lib/utils";
import Reveal from "@/components/ui/Reveal";

export default function VehicleCardLux({ vehicle }: { vehicle: Vehicle }) {
  const [saved, setSaved] = useState(false);

  return (
    <Reveal
      y={30}
      duration={0.6}
      className="group lux-card rounded-xl overflow-hidden border lux-border hover:border-gold/30 transition-all duration-300 hover:-translate-y-2"
      style={{ boxShadow: "0 1px 0 rgba(255,255,255,0.03) inset" }}
    >
      <Link href={`/cars/${vehicle.slug}`} className="block">
        {/* Image */}
        <div className="relative aspect-[16/10] bg-[#0f0f0f] overflow-hidden">
          <Image
            src={vehicle.images[0]}
            alt={`${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim}`}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

          {/* Badges */}
          <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5">
            {vehicle.featured && (
              <span
                className="inline-flex items-center px-2.5 py-1 rounded text-[10px] font-semibold tracking-luxe-sm uppercase"
                style={{ backgroundColor: "#C9A227", color: "#0A0A0A" }}
              >
                Featured
              </span>
            )}
            {vehicle.verified && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-[10px] font-medium tracking-wide text-white glass-dark">
                <ShieldCheck size={11} className="text-gold" />
                Verified
              </span>
            )}
          </div>

          {/* Condition */}
          <span className="absolute top-3.5 right-3.5 text-[10px] font-medium tracking-wide text-white/90 px-2.5 py-1 rounded glass-dark">
            {vehicle.condition}
          </span>

          {/* Save */}
          <button
            onClick={(e) => { e.preventDefault(); setSaved(!saved); }}
            className="absolute bottom-3.5 right-3.5 w-9 h-9 rounded-full glass-dark flex items-center justify-center hover:scale-110 transition-transform"
            aria-label={saved ? "Unsave" : "Save"}
          >
            <Heart size={15} className={saved ? "fill-gold text-gold" : "text-white/80"} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] tracking-luxe-sm uppercase text-gold mb-1">{vehicle.year}</p>
              <h3 className="font-display text-white text-[18px] leading-tight">
                {vehicle.make} {vehicle.model}
              </h3>
              <p className="text-[12px] text-white/45 mt-1 truncate">{vehicle.trim}</p>
            </div>
            <ArrowUpRight size={18} className="text-white/30 group-hover:text-gold transition-colors shrink-0 mt-1" />
          </div>

          {/* Price */}
          <div className="mt-4 pb-4 border-b border-white/[0.06]">
            <p className="text-white text-[22px] font-semibold tracking-tight">
              {formatNairaFull(vehicle.price)}
            </p>
            {vehicle.monthlyEstimate && (
              <p className="text-[12px] text-white/40 mt-0.5">
                from {formatNaira(vehicle.monthlyEstimate)}/mo with financing
              </p>
            )}
          </div>

          {/* Specs */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { icon: Gauge, value: formatKm(vehicle.mileage) },
              { icon: Settings2, value: vehicle.transmission },
              { icon: Fuel, value: vehicle.fuelType },
            ].map(({ icon: Icon, value }, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-1.5 py-2 rounded-lg bg-white/[0.03]">
                <Icon size={14} className="text-white/40" />
                <span className="text-[11px] text-white/70 font-light leading-tight">{value}</span>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-4 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[11px] text-white/45">
              <span
                className="w-3 h-3 rounded-full border border-white/15"
                style={{ backgroundColor: vehicle.exteriorColor.hex }}
                title={vehicle.exteriorColor.name}
              />
              {vehicle.exteriorColor.name}
            </span>
            <span className="flex items-center gap-1 text-[11px] text-white/45">
              <MapPin size={11} />
              {vehicle.region}
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
