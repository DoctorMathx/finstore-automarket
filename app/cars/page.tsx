"use client";

import { useState, useMemo } from "react";
import { SlidersHorizontal, LayoutGrid, List, X, ChevronDown } from "lucide-react";
import VehicleCard from "@/components/vehicles/VehicleCard";
import FilterSidebar from "@/components/vehicles/FilterSidebar";
import { mockVehicles } from "@/lib/mock-data";
import { SORT_OPTIONS } from "@/lib/constants";
import { formatNaira } from "@/lib/utils";
import type { SearchFilters, Vehicle } from "@/lib/types";

function applyFilters(vehicles: Vehicle[], filters: SearchFilters): Vehicle[] {
  return vehicles.filter((v) => {
    if (filters.make && v.make !== filters.make) return false;
    if (filters.model && !v.model.toLowerCase().includes(filters.model.toLowerCase())) return false;
    if (filters.yearMin && v.year < filters.yearMin) return false;
    if (filters.yearMax && v.year > filters.yearMax) return false;
    if (filters.priceMin && v.price < filters.priceMin) return false;
    if (filters.priceMax && v.price > filters.priceMax) return false;
    if (filters.mileageMax && v.mileage > filters.mileageMax) return false;
    if (filters.condition?.length && !filters.condition.includes(v.condition)) return false;
    if (filters.bodyType?.length && !filters.bodyType.includes(v.bodyType)) return false;
    if (filters.transmission?.length && !filters.transmission.includes(v.transmission)) return false;
    if (filters.fuelType?.length && !filters.fuelType.includes(v.fuelType)) return false;
    if (filters.drivetrain?.length && !filters.drivetrain.includes(v.drivetrain)) return false;
    if (filters.sellerType?.length && !filters.sellerType.includes(v.seller.type)) return false;
    if (filters.region && v.region !== filters.region) return false;
    if (filters.verifiedOnly && !v.verified) return false;
    if (filters.accidentFreeOnly && !v.accidentFree) return false;
    if (filters.exteriorColor?.length && !filters.exteriorColor.includes(v.exteriorColor.name)) return false;
    if (filters.features?.length && !filters.features.every((f) => v.features.includes(f))) return false;
    return true;
  });
}

function applySorting(vehicles: Vehicle[], sort: string): Vehicle[] {
  const sorted = [...vehicles];
  switch (sort) {
    case "price_asc": return sorted.sort((a, b) => a.price - b.price);
    case "price_desc": return sorted.sort((a, b) => b.price - a.price);
    case "newest": return sorted.sort((a, b) => new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime());
    case "mileage_asc": return sorted.sort((a, b) => a.mileage - b.mileage);
    case "year_desc": return sorted.sort((a, b) => b.year - a.year);
    default: return sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }
}

export default function CarsPage() {
  const [filters, setFilters] = useState<SearchFilters>({});
  const [sortBy, setSortBy] = useState("relevance");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const filtered = useMemo(() => applyFilters(mockVehicles, filters), [filters]);
  const sorted = useMemo(() => applySorting(filtered, sortBy), [filtered, sortBy]);

  const handleFilterChange = (update: Partial<SearchFilters>) => {
    setFilters((prev) => ({ ...prev, ...update }));
  };

  const handleClearAll = () => setFilters({});

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : prev.length < 4 ? [...prev, id] : prev
    );
  };

  // Active filter chips
  const activeChips: { label: string; onRemove: () => void }[] = [];
  if (filters.make) activeChips.push({ label: filters.make, onRemove: () => handleFilterChange({ make: undefined }) });
  if (filters.region) activeChips.push({ label: filters.region, onRemove: () => handleFilterChange({ region: undefined }) });
  if (filters.priceMin || filters.priceMax) {
    const label = `${filters.priceMin ? formatNaira(filters.priceMin) : "Any"} – ${filters.priceMax ? formatNaira(filters.priceMax) : "No limit"}`;
    activeChips.push({ label, onRemove: () => handleFilterChange({ priceMin: undefined, priceMax: undefined }) });
  }
  if (filters.condition?.length) activeChips.push({ label: filters.condition.join(", "), onRemove: () => handleFilterChange({ condition: [] }) });
  if (filters.bodyType?.length) activeChips.push({ label: filters.bodyType.join(", "), onRemove: () => handleFilterChange({ bodyType: [] }) });
  if (filters.verifiedOnly) activeChips.push({ label: "Verified only", onRemove: () => handleFilterChange({ verifiedOnly: false }) });

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-5">
          <h1 className="text-xl font-bold text-gray-900">
            Cars for Sale in Nigeria
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {sorted.length.toLocaleString()} vehicles available
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24">
              <FilterSidebar
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearAll={handleClearAll}
                resultCount={sorted.length}
              />
            </div>
          </aside>

          {/* Main results area */}
          <div className="flex-1 min-w-0">
            {/* Results toolbar */}
            <div className="flex items-center gap-3 mb-5 flex-wrap">
              {/* Mobile filter button */}
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden flex items-center gap-2 h-9 px-4 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:border-gray-300"
              >
                <SlidersHorizontal size={15} />
                Filters
              </button>

              {/* Active chips */}
              {activeChips.map((chip) => (
                <span
                  key={chip.label}
                  className="flex items-center gap-1.5 h-8 px-3 rounded-full bg-blue-50 border border-blue-200 text-xs font-medium text-blue-800"
                >
                  {chip.label}
                  <button onClick={chip.onRemove} className="hover:text-red-600">
                    <X size={12} />
                  </button>
                </span>
              ))}

              {/* Spacer */}
              <div className="flex-1" />

              {/* Sort */}
              <div className="relative flex items-center gap-2">
                <span className="text-xs text-gray-500 hidden sm:inline">Sort by:</span>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="h-9 pl-3 pr-8 rounded-lg border border-gray-200 bg-white text-sm text-gray-700 focus:outline-none appearance-none"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* View toggle */}
              <div className="flex rounded-lg border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 ${viewMode === "grid" ? "bg-gray-100 text-gray-900" : "bg-white text-gray-500 hover:bg-gray-50"}`}
                >
                  <LayoutGrid size={16} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 ${viewMode === "list" ? "bg-gray-100 text-gray-900" : "bg-white text-gray-500 hover:bg-gray-50"}`}
                >
                  <List size={16} />
                </button>
              </div>
            </div>

            {/* Results count */}
            <p className="text-sm text-gray-500 mb-4">
              Showing <strong className="text-gray-900">{sorted.length}</strong> results
              {filters.make ? ` for ${filters.make}` : ""}
            </p>

            {/* Vehicle grid */}
            {sorted.length > 0 ? (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                    : "flex flex-col gap-4"
                }
              >
                {sorted.map((v) => (
                  <VehicleCard
                    key={v.id}
                    vehicle={v}
                    showCompare
                    onCompareToggle={toggleCompare}
                    isComparing={compareIds.includes(v.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4 text-2xl">
                  🔍
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">No vehicles match your filters</h3>
                <p className="text-sm text-gray-500 mb-4">Try adjusting your search criteria</p>
                <button
                  onClick={handleClearAll}
                  className="px-5 h-10 rounded-lg text-sm font-semibold text-white"
                  style={{ backgroundColor: "#0F4C81" }}
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFiltersOpen(false)} />
          <div className="relative ml-auto w-80 max-w-full bg-white h-full overflow-y-auto shadow-xl">
            <div className="flex items-center justify-between px-5 py-4 border-b">
              <h2 className="font-bold text-gray-900">Filters</h2>
              <button onClick={() => setMobileFiltersOpen(false)}>
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="px-5 pb-24">
              <FilterSidebar
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearAll={handleClearAll}
                resultCount={sorted.length}
              />
            </div>
            <div className="fixed bottom-0 right-0 w-80 max-w-full bg-white border-t border-gray-200 p-4">
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full h-11 rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: "#0F4C81" }}
              >
                Show {sorted.length} results
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Compare bar */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40 px-4 py-3">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <p className="text-sm font-medium text-gray-700">
              {compareIds.length} vehicle{compareIds.length > 1 ? "s" : ""} selected for comparison
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setCompareIds([])}
                className="text-sm text-gray-500 hover:text-gray-900"
              >
                Clear
              </button>
              <a
                href={`/compare?ids=${compareIds.join(",")}`}
                className="px-5 h-9 flex items-center rounded-lg text-sm font-semibold text-white"
                style={{ backgroundColor: "#0F4C81" }}
              >
                Compare now
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
