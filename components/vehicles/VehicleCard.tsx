"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, MapPin, Gauge, Fuel, Settings2, ShieldCheck } from "lucide-react";
import { useState } from "react";
import type { Vehicle } from "@/lib/types";
import { formatNaira, formatNairaFull, formatKm } from "@/lib/utils";

interface VehicleCardProps {
  vehicle: Vehicle;
  showCompare?: boolean;
  onCompareToggle?: (id: string) => void;
  isComparing?: boolean;
}

export default function VehicleCard({
  vehicle,
  showCompare = false,
  onCompareToggle,
  isComparing = false,
}: VehicleCardProps) {
  const [saved, setSaved] = useState(false);

  const conditionColor: Record<string, string> = {
    "Brand New": "bg-green-50 text-green-700",
    "Foreign Used": "bg-blue-50 text-blue-700",
    "Nigerian Used": "bg-amber-50 text-amber-700",
    "Certified Pre-Owned": "bg-purple-50 text-purple-700",
  };

  return (
    <div className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-card-hover hover:border-gray-300 transition-all duration-200">
      {/* Image */}
      <div className="relative aspect-[16/10] bg-gray-100 overflow-hidden">
        <Image
          src={vehicle.images[0]}
          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
          fill
          className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {vehicle.featured && (
            <span
              className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold text-white"
              style={{ backgroundColor: "#0F4C81" }}
            >
              Featured
            </span>
          )}
          {vehicle.verified && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-green-600 text-white">
              <ShieldCheck size={10} />
              Verified
            </span>
          )}
        </div>

        {/* Condition badge */}
        <div className="absolute top-3 right-3">
          <span className={`text-xs font-medium px-2 py-0.5 rounded ${conditionColor[vehicle.condition] || "bg-gray-100 text-gray-600"}`}>
            {vehicle.condition}
          </span>
        </div>

        {/* Save button */}
        <button
          onClick={(e) => { e.preventDefault(); setSaved(!saved); }}
          className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow hover:bg-white transition-colors"
          aria-label={saved ? "Unsave vehicle" : "Save vehicle"}
        >
          <Heart
            size={15}
            className={saved ? "fill-red-500 text-red-500" : "text-gray-500"}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title & Price */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="min-w-0">
            <Link href={`/cars/${vehicle.slug}`} className="hover:text-accent">
              <h3 className="font-semibold text-gray-900 text-sm leading-tight">
                {vehicle.year} {vehicle.make} {vehicle.model}
              </h3>
              <p className="text-xs text-gray-500 mt-0.5 truncate">{vehicle.trim}</p>
            </Link>
          </div>
          <div className="text-right shrink-0">
            <div className="font-bold text-gray-900 text-base leading-tight" style={{ color: "#0F4C81" }}>
              {formatNaira(vehicle.price)}
            </div>
            {vehicle.monthlyEstimate && (
              <div className="text-xs text-gray-500 mt-0.5">
                ~{formatNaira(vehicle.monthlyEstimate)}/mo
              </div>
            )}
          </div>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="flex flex-col items-center text-center px-1 py-1.5 bg-gray-50 rounded-lg">
            <Gauge size={13} className="text-gray-400 mb-0.5" />
            <span className="text-xs text-gray-600 font-medium leading-tight">{formatKm(vehicle.mileage)}</span>
          </div>
          <div className="flex flex-col items-center text-center px-1 py-1.5 bg-gray-50 rounded-lg">
            <Settings2 size={13} className="text-gray-400 mb-0.5" />
            <span className="text-xs text-gray-600 font-medium leading-tight">{vehicle.transmission}</span>
          </div>
          <div className="flex flex-col items-center text-center px-1 py-1.5 bg-gray-50 rounded-lg">
            <Fuel size={13} className="text-gray-400 mb-0.5" />
            <span className="text-xs text-gray-600 font-medium leading-tight">{vehicle.fuelType}</span>
          </div>
        </div>

        {/* Color dot */}
        <div className="flex items-center gap-2 mb-3">
          <span
            className="w-3 h-3 rounded-full border border-gray-200 shrink-0"
            style={{ backgroundColor: vehicle.exteriorColor.hex }}
            title={vehicle.exteriorColor.name}
          />
          <span className="text-xs text-gray-500">{vehicle.exteriorColor.name}</span>
        </div>

        {/* Location & Seller */}
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <MapPin size={11} />
            {vehicle.location}, {vehicle.region}
          </span>
          <span className="truncate max-w-[120px] text-right">{vehicle.seller.name}</span>
        </div>

        {/* Compare */}
        {showCompare && (
          <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-2">
            <input
              type="checkbox"
              id={`compare-${vehicle.id}`}
              checked={isComparing}
              onChange={() => onCompareToggle?.(vehicle.id)}
              className="w-4 h-4 rounded"
              style={{ accentColor: "#0F4C81" }}
            />
            <label htmlFor={`compare-${vehicle.id}`} className="text-xs text-gray-600 cursor-pointer">
              Add to compare
            </label>
          </div>
        )}

        {/* CTA */}
        <Link
          href={`/cars/${vehicle.slug}`}
          className="mt-3 flex items-center justify-center h-9 rounded-lg text-sm font-semibold text-white w-full transition-colors"
          style={{ backgroundColor: "#0F4C81" }}
        >
          View Details
        </Link>
      </div>

      {/* Price full tooltip on hover - accessible */}
      <div className="sr-only">{formatNairaFull(vehicle.price)}</div>
    </div>
  );
}
