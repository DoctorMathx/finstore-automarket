"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ChevronDown, Car, Gauge, MapPin, Banknote } from "lucide-react";
import { POPULAR_BRANDS, NIGERIAN_STATES } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";

const MAKES = POPULAR_BRANDS.map((b) => b.name);
const BODY_TYPES = ["SUV", "Sedan", "Pickup/Truck", "Hatchback", "Crossover", "Luxury", "Electric", "Commercial"];
const CONDITIONS = ["Brand New", "Foreign Used", "Nigerian Used", "Certified Pre-Owned"];

type Tab = "used" | "new" | "dealer" | "private";

function Field({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-[10px] tracking-luxe-sm uppercase text-white/45 mb-2">
        <Icon size={12} className="text-gold" />
        {label}
      </label>
      <div className="relative">{children}</div>
    </div>
  );
}

const selectClass =
  "w-full h-12 pl-3.5 pr-9 rounded-md bg-white/[0.04] border border-white/10 text-[14px] text-white focus:outline-none focus:border-gold/60 appearance-none transition-colors hover:bg-white/[0.06] [&>option]:bg-[#151515] [&>option]:text-white";

export default function LuxurySearch() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("used");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [bodyType, setBodyType] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [location, setLocation] = useState("");
  const [condition, setCondition] = useState("");

  const tabs: { key: Tab; label: string }[] = [
    { key: "used", label: "Used Cars" },
    { key: "new", label: "New Cars" },
    { key: "dealer", label: "Dealer Cars" },
    { key: "private", label: "Private Sellers" },
  ];

  function handleSearch() {
    const params = new URLSearchParams();
    if (make) params.set("make", make);
    if (model) params.set("model", model);
    if (bodyType) params.set("bodyType", bodyType);
    if (priceMax) params.set("priceMax", priceMax);
    if (location) params.set("region", location);
    if (condition) params.set("condition", condition);
    if (activeTab === "new") params.set("condition", "Brand New");
    if (activeTab === "dealer") params.set("sellerType", "Dealership");
    if (activeTab === "private") params.set("sellerType", "Private Seller");
    router.push(`/cars?${params.toString()}`);
  }

  return (
    <section className="relative lux-bg pb-24 -mt-20 z-20">
      <div className="max-w-[1180px] mx-auto px-5 lg:px-8">
        <Reveal y={40} duration={0.9} className="glass-panel rounded-2xl p-6 md:p-8 shadow-2xl">
          {/* Tabs */}
          <div className="flex flex-wrap gap-1 mb-7 border-b border-white/10">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`relative px-4 md:px-5 py-3 text-[13px] font-medium tracking-wide transition-colors ${
                  activeTab === tab.key ? "text-white" : "text-white/45 hover:text-white/70"
                }`}
              >
                {tab.label}
                {activeTab === tab.key && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 bg-gold" />
                )}
              </button>
            ))}
          </div>

          {/* Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <Field label="Make" icon={Car}>
              <select value={make} onChange={(e) => setMake(e.target.value)} className={selectClass}>
                <option value="">Any make</option>
                {MAKES.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
              <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
            </Field>

            <Field label="Model" icon={Car}>
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="e.g. G-Class"
                className="w-full h-12 px-3.5 rounded-md bg-white/[0.04] border border-white/10 text-[14px] text-white placeholder:text-white/30 focus:outline-none focus:border-gold/60 transition-colors hover:bg-white/[0.06]"
              />
            </Field>

            <Field label="Body Type" icon={Car}>
              <select value={bodyType} onChange={(e) => setBodyType(e.target.value)} className={selectClass}>
                <option value="">Any type</option>
                {BODY_TYPES.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
              <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
            </Field>

            <Field label="Max Price" icon={Banknote}>
              <select value={priceMax} onChange={(e) => setPriceMax(e.target.value)} className={selectClass}>
                <option value="">No limit</option>
                <option value="5000000">₦5M</option>
                <option value="10000000">₦10M</option>
                <option value="20000000">₦20M</option>
                <option value="50000000">₦50M</option>
                <option value="100000000">₦100M</option>
                <option value="200000000">₦200M</option>
              </select>
              <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
            </Field>

            <Field label="Location" icon={MapPin}>
              <select value={location} onChange={(e) => setLocation(e.target.value)} className={selectClass}>
                <option value="">All regions</option>
                {NIGERIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
            </Field>

            <Field label="Condition" icon={Gauge}>
              <select value={condition} onChange={(e) => setCondition(e.target.value)} className={selectClass}>
                <option value="">Any condition</option>
                {CONDITIONS.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
            </Field>
          </div>

          {/* Action row */}
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-[13px] font-light">
              <span className="text-gold font-semibold">1,200+</span> premium vehicles available now
            </p>
            <button
              onClick={handleSearch}
              className="group w-full sm:w-auto flex items-center justify-center gap-2.5 h-[52px] px-10 rounded-md text-[14px] font-semibold tracking-wide transition-all hover:brightness-110"
              style={{ backgroundColor: "#C9A227", color: "#0A0A0A" }}
            >
              <Search size={17} />
              Search Cars
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
