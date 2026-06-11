"use client";

import { use } from "react";
import Link from "next/link";
import { Phone, MessageCircle, MapPin, Clock, ShieldCheck, Star, Car, ChevronRight } from "lucide-react";
import { getDealerBySlug, getVehiclesByDealer } from "@/lib/mock-data";
import VehicleCard from "@/components/vehicles/VehicleCard";

export default function DealerProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const dealer = getDealerBySlug(slug);

  if (!dealer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Dealer not found</h2>
          <Link href="/cars" className="text-sm font-medium" style={{ color: "#0F4C81" }}>← Back to inventory</Link>
        </div>
      </div>
    );
  }

  const vehicles = getVehiclesByDealer(dealer.id);

  const reviewData = [
    { name: "Adebayo O.", rating: 5, comment: "Excellent service! Very transparent about the vehicle condition and history. Would recommend to anyone.", date: "2 weeks ago" },
    { name: "Chidinma E.", rating: 5, comment: "Smooth transaction from start to finish. The car was exactly as described and the team was very professional.", date: "1 month ago" },
    { name: "Femi A.", rating: 4, comment: "Good selection of vehicles. Pricing is fair and they were helpful with the financing process.", date: "2 months ago" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-10 flex items-center gap-2 text-xs text-gray-500">
          <Link href="/" className="hover:text-gray-900">Home</Link>
          <ChevronRight size={12} />
          <span className="text-gray-900 font-medium">{dealer.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Dealer info */}
          <div className="space-y-5">
            {/* Profile card */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              {/* Header */}
              <div className="flex items-start gap-4 mb-5">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shrink-0"
                  style={{ backgroundColor: "#0F4C81" }}
                >
                  {dealer.name.slice(0, 1)}
                </div>
                <div>
                  <h1 className="text-lg font-bold text-gray-900">{dealer.name}</h1>
                  <div className="flex items-center gap-1.5 mt-1">
                    {dealer.verified && (
                      <span className="flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
                        <ShieldCheck size={11} />
                        Verified Dealer
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{dealer.type}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 mb-5 text-center">
                {dealer.yearsInBusiness && (
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xl font-bold text-gray-900">{dealer.yearsInBusiness}+</p>
                    <p className="text-xs text-gray-500 leading-tight">Years active</p>
                  </div>
                )}
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xl font-bold text-gray-900">{dealer.totalListings}</p>
                  <p className="text-xs text-gray-500 leading-tight">Vehicles</p>
                </div>
                {dealer.rating && (
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xl font-bold text-gray-900 flex items-center justify-center gap-0.5">
                      <Star size={14} className="text-amber-400 fill-amber-400" />
                      {dealer.rating}
                    </p>
                    <p className="text-xs text-gray-500 leading-tight">{dealer.reviewCount} reviews</p>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="space-y-3 text-sm text-gray-600 mb-5">
                <div className="flex items-start gap-3">
                  <MapPin size={15} className="text-gray-400 shrink-0 mt-0.5" />
                  <span>{dealer.address}, {dealer.city}, {dealer.state}</span>
                </div>
                {dealer.hours && (
                  <div className="flex items-start gap-3">
                    <Clock size={15} className="text-gray-400 shrink-0 mt-0.5" />
                    <span>{dealer.hours}</span>
                  </div>
                )}
                {dealer.brands && (
                  <div className="flex items-start gap-3">
                    <Car size={15} className="text-gray-400 shrink-0 mt-0.5" />
                    <span>{dealer.brands.join(" · ")}</span>
                  </div>
                )}
              </div>

              {/* Contact actions */}
              <div className="space-y-2.5">
                <a
                  href={`tel:${dealer.phone}`}
                  className="flex items-center justify-center gap-2 h-11 rounded-xl border-2 text-sm font-semibold transition-colors hover:bg-gray-50"
                  style={{ borderColor: "#0F4C81", color: "#0F4C81" }}
                >
                  <Phone size={16} />
                  {dealer.phone}
                </a>
                {dealer.whatsapp && (
                  <a
                    href={`https://wa.me/${dealer.whatsapp}`}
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
                  Send an Enquiry
                </Link>
              </div>
            </div>

            {/* Description */}
            {dealer.description && (
              <div className="bg-white rounded-2xl border border-gray-200 p-5">
                <h2 className="font-semibold text-gray-900 text-sm mb-3">About {dealer.name}</h2>
                <p className="text-sm text-gray-600 leading-relaxed">{dealer.description}</p>
              </div>
            )}

            {/* Trust badges */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <h2 className="font-semibold text-gray-900 text-sm mb-4">Trust & Quality</h2>
              <div className="space-y-2.5">
                {[
                  "All listings verified before publishing",
                  "Inspection support available on request",
                  "Financing assistance provided",
                  "Post-sale support available",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-gray-600">
                    <ShieldCheck size={14} className="text-green-600 shrink-0 mt-0.5" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Inventory + Reviews */}
          <div className="lg:col-span-2 space-y-8">
            {/* Inventory */}
            <div>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold text-gray-900">
                  Available Inventory ({vehicles.length})
                </h2>
                <Link href={`/cars?seller=${dealer.id}`} className="text-sm font-medium" style={{ color: "#0F4C81" }}>
                  View all →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {vehicles.length > 0 ? (
                  vehicles.map((v) => <VehicleCard key={v.id} vehicle={v} />)
                ) : (
                  <div className="sm:col-span-2 py-16 text-center text-gray-500">
                    <p className="text-3xl mb-3">🚗</p>
                    <p className="font-medium">No vehicles currently listed</p>
                    <p className="text-sm mt-1">Check back soon or contact the dealer directly</p>
                  </div>
                )}
              </div>
            </div>

            {/* Reviews */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-5">Customer Reviews</h2>
              {dealer.rating && (
                <div className="flex items-center gap-4 mb-5 p-4 bg-white rounded-xl border border-gray-200">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-gray-900">{dealer.rating}</p>
                    <div className="flex items-center gap-0.5 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={13} className={i < Math.round(dealer.rating!) ? "text-amber-400 fill-amber-400" : "text-gray-200 fill-gray-200"} />
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{dealer.reviewCount} reviews</p>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5, 4, 3, 2, 1].map((star) => (
                      <div key={star} className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 w-3">{star}</span>
                        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-amber-400"
                            style={{ width: star === 5 ? "70%" : star === 4 ? "20%" : star === 3 ? "7%" : "3%" }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div className="space-y-4">
                {reviewData.map((review) => (
                  <div key={review.name} className="bg-white rounded-xl border border-gray-200 p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{review.name}</p>
                        <div className="flex items-center gap-0.5 mt-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={11} className={i < review.rating ? "text-amber-400 fill-amber-400" : "text-gray-200 fill-gray-200"} />
                          ))}
                        </div>
                      </div>
                      <span className="text-xs text-gray-400">{review.date}</span>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{review.comment}</p>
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
