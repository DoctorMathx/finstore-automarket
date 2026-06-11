"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Plus, ChevronRight, Check, Minus } from "lucide-react";
import { mockVehicles } from "@/lib/mock-data";
import { formatNairaFull, formatKm } from "@/lib/utils";
import type { Vehicle } from "@/lib/types";

const MAX_COMPARE = 4;

function VehicleSelector({
  onSelect,
  excludeIds,
}: {
  onSelect: (v: Vehicle) => void;
  excludeIds: string[];
}) {
  const [query, setQuery] = useState("");
  const filtered = mockVehicles.filter(
    (v) =>
      !excludeIds.includes(v.id) &&
      (query === "" ||
        `${v.year} ${v.make} ${v.model}`.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="p-4">
      <input
        type="text"
        placeholder="Search make or model…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full h-10 px-3 border border-gray-200 rounded-lg text-sm mb-3 focus:outline-none focus:ring-2"
        style={{ "--tw-ring-color": "#0F4C81" } as React.CSSProperties}
        autoFocus
      />
      <div className="space-y-1 max-h-64 overflow-y-auto">
        {filtered.map((v) => (
          <button
            key={v.id}
            onClick={() => onSelect(v)}
            className="w-full text-left flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="relative w-14 h-10 rounded-md overflow-hidden bg-gray-100 shrink-0">
              <Image src={v.images[0]} alt="" fill className="object-cover" sizes="56px" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{v.year} {v.make} {v.model}</p>
              <p className="text-xs text-gray-500 truncate">{v.trim} · {formatNairaFull(v.price)}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

const specsToCompare = [
  { key: "price", label: "Price", format: (v: Vehicle) => formatNairaFull(v.price) },
  { key: "year", label: "Year", format: (v: Vehicle) => v.year.toString() },
  { key: "mileage", label: "Mileage", format: (v: Vehicle) => formatKm(v.mileage) },
  { key: "bodyType", label: "Body Type", format: (v: Vehicle) => v.bodyType },
  { key: "engine", label: "Engine", format: (v: Vehicle) => v.engine },
  { key: "transmission", label: "Transmission", format: (v: Vehicle) => v.transmission },
  { key: "fuelType", label: "Fuel Type", format: (v: Vehicle) => v.fuelType },
  { key: "drivetrain", label: "Drivetrain", format: (v: Vehicle) => v.drivetrain },
  { key: "exteriorColor", label: "Exterior", format: (v: Vehicle) => v.exteriorColor.name },
  { key: "seating", label: "Seating", format: (v: Vehicle) => `${v.seating} seats` },
  { key: "condition", label: "Condition", format: (v: Vehicle) => v.condition },
  { key: "verified", label: "Verified", format: (v: Vehicle) => v.verified ? "Yes" : "No" },
  { key: "accidentFree", label: "Accident-Free", format: (v: Vehicle) => v.accidentFree ? "Yes" : "No" },
];

const featureHighlights = [
  "Leather Seats", "Navigation System", "Apple CarPlay", "Reverse Camera",
  "Sunroof / Moonroof", "Parking Sensors", "Blind Spot Monitoring",
  "Adaptive Cruise Control", "Wireless Charging", "360° Camera",
];

export default function ComparePage() {
  const [selected, setSelected] = useState<Vehicle[]>(
    mockVehicles.slice(0, 2)
  );
  const [selectorSlot, setSelectorSlot] = useState<number | null>(null);

  const addVehicle = (slot: number) => setSelectorSlot(slot);

  const removeVehicle = (id: string) => {
    setSelected((prev) => prev.filter((v) => v.id !== id));
  };

  const replaceVehicle = (vehicle: Vehicle) => {
    if (selectorSlot === null) return;
    setSelected((prev) => {
      const updated = [...prev];
      if (selectorSlot < updated.length) {
        updated[selectorSlot] = vehicle;
      } else {
        updated.push(vehicle);
      }
      return updated;
    });
    setSelectorSlot(null);
  };

  const slots = [...selected, ...Array(Math.max(0, Math.min(MAX_COMPARE - selected.length, 2))).fill(null)];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-5">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
            <Link href="/" className="hover:text-gray-900">Home</Link>
            <ChevronRight size={12} />
            <span className="text-gray-900 font-medium">Compare Vehicles</span>
          </div>
          <h1 className="text-xl font-bold text-gray-900">Compare Vehicles</h1>
          <p className="text-sm text-gray-500 mt-0.5">Compare up to 4 vehicles side by side</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 overflow-x-auto">
        {/* Vehicle headers */}
        <div className="grid gap-4 mb-8" style={{ gridTemplateColumns: `200px repeat(${slots.length}, 1fr)` }}>
          <div /> {/* Label column */}
          {slots.map((v, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              {v ? (
                <>
                  <div className="relative aspect-[16/10] bg-gray-100">
                    <Image
                      src={(v as Vehicle).images[0]}
                      alt={`${(v as Vehicle).year} ${(v as Vehicle).make} ${(v as Vehicle).model}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                    <button
                      onClick={() => removeVehicle((v as Vehicle).id)}
                      className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center hover:bg-white shadow transition-colors"
                    >
                      <X size={13} className="text-gray-600" />
                    </button>
                  </div>
                  <div className="p-4">
                    <p className="font-bold text-gray-900 text-sm leading-tight">
                      {(v as Vehicle).year} {(v as Vehicle).make} {(v as Vehicle).model}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{(v as Vehicle).trim}</p>
                    <p className="font-bold mt-2 text-sm" style={{ color: "#0F4C81" }}>
                      {formatNairaFull((v as Vehicle).price)}
                    </p>
                    <div className="mt-3 space-y-2">
                      <Link
                        href={`/cars/${(v as Vehicle).slug}`}
                        className="flex items-center justify-center h-8 rounded-lg text-xs font-semibold text-white w-full"
                        style={{ backgroundColor: "#0F4C81" }}
                      >
                        View Details
                      </Link>
                      <button
                        onClick={() => addVehicle(i)}
                        className="flex items-center justify-center h-8 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 w-full hover:bg-gray-50"
                      >
                        Change vehicle
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <button
                  onClick={() => addVehicle(i)}
                  className="w-full aspect-[4/3] flex flex-col items-center justify-center gap-2 text-gray-400 hover:bg-gray-50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center">
                    <Plus size={18} />
                  </div>
                  <span className="text-sm font-medium">Add vehicle</span>
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Specs comparison table */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden mb-8">
          <div className="p-5 border-b border-gray-100">
            <h2 className="font-bold text-gray-900">Specifications</h2>
          </div>
          <div className="divide-y divide-gray-50">
            {specsToCompare.map(({ key, label, format }) => {
              const values = selected.map(format);
              const allSame = values.every((v) => v === values[0]);
              return (
                <div
                  key={key}
                  className="grid gap-4 px-5 py-3 items-center hover:bg-gray-50/50"
                  style={{ gridTemplateColumns: `200px repeat(${Math.max(selected.length, 1)}, 1fr)` }}
                >
                  <span className="text-sm text-gray-500 font-medium">{label}</span>
                  {selected.map((v, i) => {
                    const val = format(v);
                    const isBest =
                      (key === "price" && val === values.reduce((a, b) => (parseFloat(a.replace(/[₦,]/g, "")) < parseFloat(b.replace(/[₦,]/g, "")) ? a : b))) ||
                      (key === "mileage" && val === values.reduce((a, b) => (parseInt(a) < parseInt(b) ? a : b)));
                    return (
                      <div key={v.id} className={`text-sm font-medium text-center ${!allSame && isBest ? "text-green-700" : "text-gray-900"}`}>
                        {val}
                        {!allSame && isBest && <span className="ml-1 text-xs">(best)</span>}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        {/* Features comparison */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h2 className="font-bold text-gray-900">Feature Comparison</h2>
          </div>
          <div className="divide-y divide-gray-50">
            {featureHighlights.map((feature) => (
              <div
                key={feature}
                className="grid gap-4 px-5 py-3 items-center hover:bg-gray-50/50"
                style={{ gridTemplateColumns: `200px repeat(${Math.max(selected.length, 1)}, 1fr)` }}
              >
                <span className="text-sm text-gray-500 font-medium">{feature}</span>
                {selected.map((v) => (
                  <div key={v.id} className="flex justify-center">
                    {v.features.includes(feature) ? (
                      <Check size={16} className="text-green-600" />
                    ) : (
                      <Minus size={16} className="text-gray-300" />
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Vehicle selector modal */}
      {selectorSlot !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSelectorSlot(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b">
              <h3 className="font-bold text-gray-900">Select a vehicle</h3>
              <button onClick={() => setSelectorSlot(null)}>
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <VehicleSelector
              onSelect={replaceVehicle}
              excludeIds={selected.map((v) => v.id)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
