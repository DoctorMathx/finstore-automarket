"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, X } from "lucide-react";
import { COLOR_SWATCHES, FEATURE_OPTIONS, NIGERIAN_STATES } from "@/lib/constants";
import type { SearchFilters } from "@/lib/types";

interface FilterSidebarProps {
  filters: SearchFilters;
  onFilterChange: (filters: Partial<SearchFilters>) => void;
  onClearAll: () => void;
  resultCount: number;
}

function Section({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-100 py-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-sm font-semibold text-gray-900 mb-1"
      >
        {title}
        {open ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}

function CheckItem({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center gap-2.5 py-1 cursor-pointer group">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 rounded"
        style={{ accentColor: "#0F4C81" }}
      />
      <span className="text-sm text-gray-700 group-hover:text-gray-900">{label}</span>
    </label>
  );
}

export default function FilterSidebar({
  filters,
  onFilterChange,
  onClearAll,
  resultCount,
}: FilterSidebarProps) {
  const makes = [
    "Toyota", "Honda", "Lexus", "Mercedes-Benz", "BMW", "Hyundai",
    "Kia", "Nissan", "Ford", "Peugeot", "Volkswagen", "Land Rover",
  ];
  const bodyTypes = ["SUV", "Sedan", "Pickup/Truck", "Hatchback", "Crossover", "Luxury", "Electric", "Commercial"];
  const conditions = ["Brand New", "Foreign Used", "Nigerian Used", "Certified Pre-Owned"];
  const transmissions = ["Automatic", "Manual", "CVT", "Semi-Automatic"];
  const fuelTypes = ["Petrol", "Diesel", "Hybrid", "Electric", "CNG"];
  const drivetrains = ["FWD", "RWD", "AWD", "4WD"];
  const sellerTypes = ["Dealership", "Private Seller", "Certified Dealer"];

  const YEARS_RANGE = Array.from({ length: 15 }, (_, i) => 2024 - i);

  const toggleArray = <T extends string>(arr: T[] | undefined, value: T): T[] => {
    const current = arr ?? [];
    return current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
  };

  const activeFilterCount = Object.entries(filters).filter(
    ([k, v]) => k !== "sortBy" && v !== undefined && v !== "" && !(Array.isArray(v) && v.length === 0)
  ).length;

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div>
          <h2 className="text-sm font-bold text-gray-900">Filters</h2>
          {activeFilterCount > 0 && (
            <p className="text-xs text-gray-500">{activeFilterCount} active · {resultCount} results</p>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            onClick={onClearAll}
            className="flex items-center gap-1 text-xs font-medium text-red-600 hover:text-red-700"
          >
            <X size={12} />
            Clear all
          </button>
        )}
      </div>

      <div className="px-5">
        {/* Price Range */}
        <Section title="Price Range (₦)">
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Min</label>
                <select
                  value={filters.priceMin ?? ""}
                  onChange={(e) => onFilterChange({ priceMin: e.target.value ? Number(e.target.value) : undefined })}
                  className="w-full h-9 pl-2 pr-6 border border-gray-200 rounded-lg text-xs text-gray-700 focus:outline-none appearance-none bg-white"
                >
                  <option value="">Any</option>
                  <option value="1000000">₦1M</option>
                  <option value="5000000">₦5M</option>
                  <option value="10000000">₦10M</option>
                  <option value="20000000">₦20M</option>
                  <option value="50000000">₦50M</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Max</label>
                <select
                  value={filters.priceMax ?? ""}
                  onChange={(e) => onFilterChange({ priceMax: e.target.value ? Number(e.target.value) : undefined })}
                  className="w-full h-9 pl-2 pr-6 border border-gray-200 rounded-lg text-xs text-gray-700 focus:outline-none appearance-none bg-white"
                >
                  <option value="">No limit</option>
                  <option value="5000000">₦5M</option>
                  <option value="10000000">₦10M</option>
                  <option value="20000000">₦20M</option>
                  <option value="35000000">₦35M</option>
                  <option value="50000000">₦50M</option>
                  <option value="100000000">₦100M</option>
                </select>
              </div>
            </div>
          </div>
        </Section>

        {/* Make */}
        <Section title="Make">
          <div className="space-y-0.5 max-h-52 overflow-y-auto pr-1">
            {makes.map((m) => (
              <CheckItem
                key={m}
                label={m}
                checked={filters.make === m}
                onChange={() => onFilterChange({ make: filters.make === m ? undefined : m })}
              />
            ))}
          </div>
        </Section>

        {/* Year Range */}
        <Section title="Year">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">From</label>
              <select
                value={filters.yearMin ?? ""}
                onChange={(e) => onFilterChange({ yearMin: e.target.value ? Number(e.target.value) : undefined })}
                className="w-full h-9 pl-2 pr-6 border border-gray-200 rounded-lg text-xs text-gray-700 focus:outline-none appearance-none bg-white"
              >
                <option value="">Any</option>
                {YEARS_RANGE.map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">To</label>
              <select
                value={filters.yearMax ?? ""}
                onChange={(e) => onFilterChange({ yearMax: e.target.value ? Number(e.target.value) : undefined })}
                className="w-full h-9 pl-2 pr-6 border border-gray-200 rounded-lg text-xs text-gray-700 focus:outline-none appearance-none bg-white"
              >
                <option value="">Any</option>
                {YEARS_RANGE.map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
          </div>
        </Section>

        {/* Condition */}
        <Section title="Condition">
          {conditions.map((c) => (
            <CheckItem
              key={c}
              label={c}
              checked={(filters.condition ?? []).includes(c as never)}
              onChange={() => onFilterChange({ condition: toggleArray(filters.condition, c as never) })}
            />
          ))}
        </Section>

        {/* Body Type */}
        <Section title="Body Type">
          {bodyTypes.map((b) => (
            <CheckItem
              key={b}
              label={b}
              checked={(filters.bodyType ?? []).includes(b as never)}
              onChange={() => onFilterChange({ bodyType: toggleArray(filters.bodyType, b as never) })}
            />
          ))}
        </Section>

        {/* Transmission */}
        <Section title="Transmission" defaultOpen={false}>
          {transmissions.map((t) => (
            <CheckItem
              key={t}
              label={t}
              checked={(filters.transmission ?? []).includes(t as never)}
              onChange={() => onFilterChange({ transmission: toggleArray(filters.transmission, t as never) })}
            />
          ))}
        </Section>

        {/* Fuel Type */}
        <Section title="Fuel Type" defaultOpen={false}>
          {fuelTypes.map((f) => (
            <CheckItem
              key={f}
              label={f}
              checked={(filters.fuelType ?? []).includes(f as never)}
              onChange={() => onFilterChange({ fuelType: toggleArray(filters.fuelType, f as never) })}
            />
          ))}
        </Section>

        {/* Drivetrain */}
        <Section title="Drivetrain" defaultOpen={false}>
          {drivetrains.map((d) => (
            <CheckItem
              key={d}
              label={d}
              checked={(filters.drivetrain ?? []).includes(d as never)}
              onChange={() => onFilterChange({ drivetrain: toggleArray(filters.drivetrain, d as never) })}
            />
          ))}
        </Section>

        {/* Mileage */}
        <Section title="Max Mileage" defaultOpen={false}>
          <div className="space-y-0.5">
            {[
              { label: "Under 20,000 km", value: 20000 },
              { label: "Under 50,000 km", value: 50000 },
              { label: "Under 80,000 km", value: 80000 },
              { label: "Under 120,000 km", value: 120000 },
            ].map((opt) => (
              <CheckItem
                key={opt.value}
                label={opt.label}
                checked={filters.mileageMax === opt.value}
                onChange={() =>
                  onFilterChange({ mileageMax: filters.mileageMax === opt.value ? undefined : opt.value })
                }
              />
            ))}
          </div>
        </Section>

        {/* Exterior Color */}
        <Section title="Exterior Colour" defaultOpen={false}>
          <div className="flex flex-wrap gap-2 mt-1">
            {COLOR_SWATCHES.map((c) => (
              <button
                key={c.name}
                onClick={() =>
                  onFilterChange({
                    exteriorColor: toggleArray(filters.exteriorColor, c.name),
                  })
                }
                title={c.name}
                className={`w-7 h-7 rounded-full border-2 transition-all ${
                  (filters.exteriorColor ?? []).includes(c.name)
                    ? "scale-110 ring-2 ring-offset-1"
                    : "border-gray-200 hover:scale-105"
                }`}
                style={{
                  backgroundColor: c.hex,
                  borderColor: (filters.exteriorColor ?? []).includes(c.name) ? "#0F4C81" : undefined,
                  "--tw-ring-color": "#0F4C81",
                } as React.CSSProperties}
              />
            ))}
          </div>
        </Section>

        {/* Location */}
        <Section title="Location" defaultOpen={false}>
          <div className="space-y-0.5 max-h-40 overflow-y-auto pr-1">
            {NIGERIAN_STATES.slice(0, 10).map((s) => (
              <CheckItem
                key={s}
                label={s}
                checked={filters.region === s}
                onChange={() => onFilterChange({ region: filters.region === s ? undefined : s })}
              />
            ))}
          </div>
        </Section>

        {/* Seller Type */}
        <Section title="Seller Type" defaultOpen={false}>
          {sellerTypes.map((t) => (
            <CheckItem
              key={t}
              label={t}
              checked={(filters.sellerType ?? []).includes(t as never)}
              onChange={() => onFilterChange({ sellerType: toggleArray(filters.sellerType, t as never) })}
            />
          ))}
        </Section>

        {/* Features */}
        <Section title="Features" defaultOpen={false}>
          <div className="space-y-0.5 max-h-52 overflow-y-auto pr-1">
            {FEATURE_OPTIONS.slice(0, 12).map((f) => (
              <CheckItem
                key={f}
                label={f}
                checked={(filters.features ?? []).includes(f)}
                onChange={() => onFilterChange({ features: toggleArray(filters.features, f) })}
              />
            ))}
          </div>
        </Section>

        {/* Special filters */}
        <Section title="Other" defaultOpen={false}>
          <CheckItem
            label="Verified listings only"
            checked={filters.verifiedOnly ?? false}
            onChange={() => onFilterChange({ verifiedOnly: !filters.verifiedOnly })}
          />
          <CheckItem
            label="Accident-free / clean history"
            checked={filters.accidentFreeOnly ?? false}
            onChange={() => onFilterChange({ accidentFreeOnly: !filters.accidentFreeOnly })}
          />
        </Section>
      </div>
    </div>
  );
}
