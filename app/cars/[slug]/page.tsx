"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { use } from "react";
import {
  Heart, Share2, Phone, MessageCircle, ShieldCheck, MapPin,
  Gauge, Fuel, Settings2, Calendar, ChevronLeft, ChevronRight,
  Star, Check, ArrowRight,
} from "lucide-react";
import { getVehicleBySlug, getSimilarVehicles } from "@/lib/mock-data";
import { formatNairaFull, formatKm, timeAgo, formatNaira } from "@/lib/utils";
import VehicleCard from "@/components/vehicles/VehicleCard";
import Lightbox from "@/components/vehicles/Lightbox";
import { Expand } from "lucide-react";

export default function VehicleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const vehicle = getVehicleBySlug(slug);
  const [saved, setSaved] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "specs" | "features" | "finance">("overview");

  if (!vehicle) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Vehicle not found</h2>
          <Link href="/cars" className="text-sm font-medium" style={{ color: "#0F4C81" }}>
            ← Back to inventory
          </Link>
        </div>
      </div>
    );
  }

  const similar = getSimilarVehicles(vehicle);
  const seller = vehicle.seller;

  const conditionColor: Record<string, string> = {
    "Brand New": "bg-green-50 text-green-700 border-green-200",
    "Foreign Used": "bg-blue-50 text-blue-700 border-blue-200",
    "Nigerian Used": "bg-amber-50 text-amber-700 border-amber-200",
    "Certified Pre-Owned": "bg-purple-50 text-purple-700 border-purple-200",
  };

  const specs = [
    { label: "Year", value: vehicle.year.toString() },
    { label: "Make", value: vehicle.make },
    { label: "Model", value: vehicle.model },
    { label: "Trim", value: vehicle.trim },
    { label: "Body Type", value: vehicle.bodyType },
    { label: "Engine", value: vehicle.engine },
    { label: "Transmission", value: vehicle.transmission },
    { label: "Fuel Type", value: vehicle.fuelType },
    { label: "Drivetrain", value: vehicle.drivetrain },
    { label: "Mileage", value: formatKm(vehicle.mileage) },
    { label: "Exterior Colour", value: vehicle.exteriorColor.name },
    { label: "Interior Colour", value: vehicle.interiorColor.name },
    { label: "Seating Capacity", value: `${vehicle.seating} seats` },
    ...(vehicle.vin ? [{ label: "VIN", value: vehicle.vin }] : []),
    ...(vehicle.stockNumber ? [{ label: "Stock No.", value: vehicle.stockNumber }] : []),
    { label: "Condition", value: vehicle.condition },
    { label: "Origin", value: vehicle.imported ? "Imported" : "Nigerian Market" },
    { label: "Listed", value: timeAgo(vehicle.listedAt) },
  ];

  // Naira monthly estimate
  const annualRate = 22;
  const term = 36;
  const loanAmount = vehicle.price * 0.8;
  const monthlyRate = annualRate / 100 / 12;
  const monthly = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, term)) /
    (Math.pow(1 + monthlyRate, term) - 1)
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      {lightboxOpen && (
        <Lightbox
          images={vehicle.images}
          index={activeImage}
          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim}`}
          onClose={() => setLightboxOpen(false)}
          onIndexChange={setActiveImage}
        />
      )}
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-10 flex items-center gap-2 text-xs text-gray-500">
          <Link href="/" className="hover:text-gray-900">Home</Link>
          <ChevronRight size={12} />
          <Link href="/cars" className="hover:text-gray-900">Cars</Link>
          <ChevronRight size={12} />
          <Link href={`/cars?make=${vehicle.make}`} className="hover:text-gray-900">{vehicle.make}</Link>
          <ChevronRight size={12} />
          <span className="text-gray-900 font-medium truncate">
            {vehicle.year} {vehicle.make} {vehicle.model} {vehicle.trim}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column: Gallery + Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Gallery */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
              <div className="relative aspect-[16/9] bg-gray-100 group">
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="absolute inset-0 z-10 cursor-zoom-in"
                  aria-label="Open full-screen image viewer"
                />
                <Image
                  src={vehicle.images[activeImage]}
                  alt={`${vehicle.year} ${vehicle.make} ${vehicle.model} — image ${activeImage + 1}`}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 67vw"
                />
                {/* Expand hint */}
                <span className="absolute top-4 right-4 z-20 flex items-center gap-1.5 bg-black/60 text-white text-xs font-medium px-3 py-1.5 rounded-full backdrop-blur pointer-events-none opacity-90 group-hover:opacity-100 transition-opacity">
                  <Expand size={13} />
                  Tap to view
                </span>
                {/* Nav arrows */}
                {vehicle.images.length > 1 && (
                  <>
                    <button
                      onClick={() => setActiveImage((i) => Math.max(0, i - 1))}
                      disabled={activeImage === 0}
                      className="absolute z-20 left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center shadow hover:bg-white disabled:opacity-30 transition-all"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={() => setActiveImage((i) => Math.min(vehicle.images.length - 1, i + 1))}
                      disabled={activeImage === vehicle.images.length - 1}
                      className="absolute z-20 right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center shadow hover:bg-white disabled:opacity-30 transition-all"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
                {/* Counter */}
                <span className="absolute z-20 bottom-4 right-4 bg-black/60 text-white text-xs px-2.5 py-1 rounded-full">
                  {activeImage + 1} / {vehicle.images.length}
                </span>
                {/* Badges */}
                <div className="absolute z-20 top-4 left-4 flex flex-col gap-2">
                  {vehicle.featured && (
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold text-white" style={{ backgroundColor: "#0F4C81" }}>
                      Featured
                    </span>
                  )}
                  {vehicle.verified && (
                    <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-600 text-white">
                      <ShieldCheck size={11} />
                      Verified
                    </span>
                  )}
                </div>
              </div>
              {/* Thumbnails */}
              {vehicle.images.length > 1 && (
                <div className="flex gap-2 p-4 overflow-x-auto">
                  {vehicle.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`relative w-20 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                        activeImage === i ? "border-blue-600" : "border-transparent"
                      }`}
                      style={activeImage === i ? { borderColor: "#0F4C81" } : {}}
                    >
                      <Image src={img} alt={`Thumbnail ${i + 1}`} fill className="object-cover" sizes="80px" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Title & price for mobile */}
            <div className="lg:hidden bg-white rounded-2xl border border-gray-200 p-5">
              <TitlePriceBlock vehicle={vehicle} conditionColor={conditionColor} monthly={monthly} saved={saved} setSaved={setSaved} />
            </div>

            {/* Tab content */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
              {/* Tabs */}
              <div className="flex border-b border-gray-100">
                {(["overview", "specs", "features", "finance"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-3.5 text-sm font-semibold capitalize transition-colors ${
                      activeTab === tab
                        ? "border-b-2 text-gray-900"
                        : "text-gray-500 hover:text-gray-900"
                    }`}
                    style={activeTab === tab ? { borderColor: "#0F4C81", color: "#0F4C81" } : {}}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="p-6">
                {activeTab === "overview" && (
                  <div>
                    {/* Quick specs strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                      {[
                        { icon: Gauge, label: "Mileage", value: formatKm(vehicle.mileage) },
                        { icon: Settings2, label: "Transmission", value: vehicle.transmission },
                        { icon: Fuel, label: "Fuel", value: vehicle.fuelType },
                        { icon: Calendar, label: "Year", value: vehicle.year.toString() },
                      ].map(({ icon: Icon, label, value }) => (
                        <div key={label} className="flex flex-col items-center text-center p-3 bg-gray-50 rounded-xl">
                          <Icon size={18} className="text-gray-400 mb-1.5" />
                          <p className="text-xs text-gray-500">{label}</p>
                          <p className="text-sm font-semibold text-gray-900 mt-0.5">{value}</p>
                        </div>
                      ))}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-3">Vehicle Description</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{vehicle.description}</p>

                    {/* Colour blocks */}
                    <div className="mt-5 grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                        <span
                          className="w-8 h-8 rounded-full border border-gray-200 shrink-0"
                          style={{ backgroundColor: vehicle.exteriorColor.hex }}
                        />
                        <div>
                          <p className="text-xs text-gray-500">Exterior</p>
                          <p className="text-sm font-medium text-gray-900">{vehicle.exteriorColor.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                        <span
                          className="w-8 h-8 rounded-full border border-gray-200 shrink-0"
                          style={{ backgroundColor: vehicle.interiorColor.hex }}
                        />
                        <div>
                          <p className="text-xs text-gray-500">Interior</p>
                          <p className="text-sm font-medium text-gray-900">{vehicle.interiorColor.name}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "specs" && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-4">Full Specifications</h3>
                    <div className="divide-y divide-gray-100">
                      {specs.map((s) => (
                        <div key={s.label} className="flex items-center justify-between py-2.5">
                          <span className="text-sm text-gray-500">{s.label}</span>
                          <span className="text-sm font-medium text-gray-900">{s.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "features" && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-4">Key Features ({vehicle.features.length})</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {vehicle.features.map((f) => (
                        <div key={f} className="flex items-center gap-2.5">
                          <Check size={15} className="text-green-600 shrink-0" />
                          <span className="text-sm text-gray-700">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "finance" && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Financing Estimate</h3>
                    <p className="text-sm text-gray-500 mb-5">
                      Based on 20% down payment, 22% annual rate, 36-month term
                    </p>
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      {[
                        { label: "Vehicle Price", value: formatNairaFull(vehicle.price) },
                        { label: "Down Payment (20%)", value: formatNairaFull(vehicle.price * 0.2) },
                        { label: "Est. Monthly", value: formatNairaFull(monthly) },
                      ].map((item) => (
                        <div key={item.label} className="p-4 bg-blue-50 rounded-xl text-center">
                          <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                          <p className="font-bold text-gray-900 text-sm">{item.value}</p>
                        </div>
                      ))}
                    </div>
                    <Link
                      href="/finance"
                      className="flex items-center justify-center gap-2 h-11 rounded-xl text-sm font-semibold text-white w-full"
                      style={{ backgroundColor: "#0F4C81" }}
                    >
                      Calculate full financing plan <ArrowRight size={15} />
                    </Link>
                    <p className="text-xs text-gray-400 mt-3 text-center">
                      Estimates only. Contact your lender for exact rates.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Similar vehicles */}
            {similar.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-lg font-bold text-gray-900">Similar Vehicles</h2>
                  <Link href={`/cars?make=${vehicle.make}`} className="text-sm font-medium" style={{ color: "#0F4C81" }}>
                    More {vehicle.make} →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {similar.slice(0, 2).map((v) => (
                    <VehicleCard key={v.id} vehicle={v} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right sidebar: Price + Contact */}
          <div className="space-y-5">
            {/* Title & Price — desktop */}
            <div className="hidden lg:block bg-white rounded-2xl border border-gray-200 p-5">
              <TitlePriceBlock vehicle={vehicle} conditionColor={conditionColor} monthly={monthly} saved={saved} setSaved={setSaved} />
            </div>

            {/* Contact card */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <div className="flex items-start gap-3 mb-5">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold shrink-0"
                  style={{ backgroundColor: "#0F4C81" }}
                >
                  {seller.name.slice(0, 1)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{seller.name}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    {seller.verified && (
                      <span className="flex items-center gap-1 text-xs text-green-700 font-medium">
                        <ShieldCheck size={11} />
                        Verified
                      </span>
                    )}
                    <span className="text-xs text-gray-400">{seller.type}</span>
                  </div>
                  {seller.rating && (
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={11} className={i < Math.round(seller.rating!) ? "text-amber-400 fill-amber-400" : "text-gray-200 fill-gray-200"} />
                      ))}
                      <span className="text-xs text-gray-500 ml-1">{seller.rating} ({seller.reviewCount})</span>
                    </div>
                  )}
                  <p className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                    <MapPin size={11} />
                    {seller.city}, {seller.state}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <a
                  href={`tel:${seller.phone}`}
                  className="flex items-center justify-center gap-2 h-11 rounded-xl border-2 text-sm font-semibold transition-colors hover:bg-gray-50"
                  style={{ borderColor: "#0F4C81", color: "#0F4C81" }}
                >
                  <Phone size={16} />
                  {seller.phone}
                </a>
                {seller.whatsapp && (
                  <a
                    href={`https://wa.me/${seller.whatsapp}?text=Hi, I'm interested in the ${vehicle.year} ${vehicle.make} ${vehicle.model} (${vehicle.stockNumber || vehicle.id})`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 h-11 rounded-xl text-sm font-semibold text-white bg-green-600 hover:bg-green-700 transition-colors"
                  >
                    <MessageCircle size={16} />
                    Chat on WhatsApp
                  </a>
                )}
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 h-11 rounded-xl text-sm font-semibold text-white transition-colors"
                  style={{ backgroundColor: "#0F4C81" }}
                >
                  Book Inspection / Test Drive
                </Link>
              </div>

              <Link
                href={`/dealers/${seller.slug}`}
                className="mt-4 block text-center text-xs font-medium hover:underline"
                style={{ color: "#0F4C81" }}
              >
                View {seller.totalListings} vehicles from this seller →
              </Link>
            </div>

            {/* Delivery / trust */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900 text-sm mb-4">Buyer Protection</h3>
              <div className="space-y-3">
                {[
                  { icon: ShieldCheck, text: "Verified listing — reviewed by FinStore team" },
                  { icon: Check, text: "Inspection support available" },
                  { icon: Check, text: "Financing from partner lenders" },
                  { icon: Check, text: "Secure payment guidance" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-start gap-2.5 text-sm text-gray-600">
                    <Icon size={15} className="text-green-600 shrink-0 mt-0.5" />
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TitlePriceBlock({
  vehicle,
  conditionColor,
  monthly,
  saved,
  setSaved,
}: {
  vehicle: ReturnType<typeof getVehicleBySlug> & object;
  conditionColor: Record<string, string>;
  monthly: number;
  saved: boolean;
  setSaved: (v: boolean) => void;
}) {
  if (!vehicle) return null;
  return (
    <>
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <h1 className="text-xl font-bold text-gray-900 leading-tight">
            {vehicle.year} {vehicle.make} {vehicle.model}
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">{vehicle.trim}</p>
          <span className={`inline-block mt-2 text-xs font-medium px-2.5 py-0.5 rounded-full border ${conditionColor[vehicle.condition] || ""}`}>
            {vehicle.condition}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setSaved(!saved)}
            className="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center hover:border-gray-300 transition-colors"
          >
            <Heart size={16} className={saved ? "fill-red-500 text-red-500" : "text-gray-500"} />
          </button>
          <button className="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center hover:border-gray-300 transition-colors">
            <Share2 size={16} className="text-gray-500" />
          </button>
        </div>
      </div>
      <div className="mb-1">
        <p className="text-3xl font-bold" style={{ color: "#0F4C81" }}>
          {formatNairaFull(vehicle.price)}
        </p>
        <p className="text-sm text-gray-500 mt-0.5">
          or ~{formatNaira(monthly)}/month (estimated)
        </p>
      </div>
      <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-2">
        <MapPin size={12} />
        {vehicle.location}, {vehicle.region}
      </div>
    </>
  );
}
