"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, ChevronRight, Search } from "lucide-react";
import VehicleCard from "@/components/vehicles/VehicleCard";
import { mockVehicles } from "@/lib/mock-data";

export default function SavedCarsPage() {
  // Simulate 3 saved cars from session
  const [saved] = useState(mockVehicles.filter((v) => v.featured).slice(0, 3));

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-5">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
            <Link href="/" className="hover:text-gray-900">Home</Link>
            <ChevronRight size={12} />
            <span className="text-gray-900 font-medium">Saved Cars</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "#E8F0F9" }}>
              <Heart size={18} style={{ color: "#0F4C81" }} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Saved Cars</h1>
              <p className="text-sm text-gray-500">{saved.length} saved vehicle{saved.length !== 1 ? "s" : ""}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {saved.length > 0 ? (
          <>
            <div className="flex items-center justify-between mb-5">
              <p className="text-sm text-gray-600">
                Vehicles you&apos;ve saved for later. Sign in to sync across devices.
              </p>
              <Link href="/compare" className="text-sm font-medium hover:underline" style={{ color: "#0F4C81" }}>
                Compare saved →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {saved.map((v) => (
                <VehicleCard key={v.id} vehicle={v} />
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-5">
              <Heart size={28} className="text-gray-300" />
            </div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">No saved vehicles yet</h2>
            <p className="text-sm text-gray-500 max-w-xs mb-6">
              Tap the heart icon on any vehicle to save it here for easy access later.
            </p>
            <Link
              href="/cars"
              className="flex items-center gap-2 px-5 h-11 rounded-xl text-sm font-semibold text-white"
              style={{ backgroundColor: "#0F4C81" }}
            >
              <Search size={16} />
              Browse inventory
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
