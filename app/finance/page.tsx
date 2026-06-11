"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { CreditCard, Calculator, ChevronRight, Info, ArrowRight } from "lucide-react";
import { formatNairaFull, formatNumber } from "@/lib/utils";
import { FINANCING_RATES } from "@/lib/constants";

export default function FinancePage() {
  const [vehiclePrice, setVehiclePrice] = useState(25_000_000);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [annualRate, setAnnualRate] = useState(22);
  const [term, setTerm] = useState(36);

  const downPaymentAmount = useMemo(() => vehiclePrice * (downPaymentPct / 100), [vehiclePrice, downPaymentPct]);
  const loanAmount = useMemo(() => vehiclePrice - downPaymentAmount, [vehiclePrice, downPaymentAmount]);

  const monthlyPayment = useMemo(() => {
    const monthlyRate = annualRate / 100 / 12;
    if (monthlyRate === 0) return loanAmount / term;
    return (
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, term)) /
      (Math.pow(1 + monthlyRate, term) - 1)
    );
  }, [loanAmount, annualRate, term]);

  const totalRepayment = useMemo(() => monthlyPayment * term, [monthlyPayment, term]);
  const totalInterest = useMemo(() => totalRepayment - loanAmount, [totalRepayment, loanAmount]);

  const partners = [
    { name: "First Bank Autofinance", rate: "18 – 22%", term: "12 – 48 months", minLoan: "₦2M", note: "For salary earners and business owners" },
    { name: "Access Bank Vehicle Loan", rate: "20 – 24%", term: "12 – 60 months", minLoan: "₦5M", note: "Flexible collateral options" },
    { name: "GTBank Auto Finance", rate: "19 – 23%", term: "12 – 36 months", minLoan: "₦3M", note: "Quick approval for GTBank customers" },
    { name: "FinStore Partner Lenders", rate: "Custom", term: "Up to 60 months", minLoan: "₦1M", note: "Apply through FinStore for matched offers" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
            <Link href="/" className="hover:text-gray-900">Home</Link>
            <ChevronRight size={12} />
            <span className="text-gray-900 font-medium">Vehicle Financing</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: "#E8F0F9" }}>
              <CreditCard size={20} style={{ color: "#0F4C81" }} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Vehicle Financing</h1>
              <p className="text-sm text-gray-500 mt-0.5">Estimate your monthly payments and explore lending options</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Calculator */}
          <div>
            <div className="bg-white rounded-2xl border border-gray-200 p-7">
              <div className="flex items-center gap-2 mb-6">
                <Calculator size={18} style={{ color: "#0F4C81" }} />
                <h2 className="font-bold text-gray-900">Payment Calculator</h2>
              </div>

              {/* Vehicle Price */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold text-gray-700">Vehicle Price</label>
                  <span className="text-sm font-bold" style={{ color: "#0F4C81" }}>
                    {formatNairaFull(vehiclePrice)}
                  </span>
                </div>
                <input
                  type="range"
                  min={1_000_000}
                  max={200_000_000}
                  step={500_000}
                  value={vehiclePrice}
                  onChange={(e) => setVehiclePrice(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>₦1M</span>
                  <span>₦200M</span>
                </div>
                <div className="mt-3">
                  <input
                    type="number"
                    value={vehiclePrice}
                    onChange={(e) => setVehiclePrice(Math.max(1_000_000, Math.min(200_000_000, Number(e.target.value))))}
                    className="w-full h-10 px-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2"
                    style={{ "--tw-ring-color": "#0F4C81" } as React.CSSProperties}
                    placeholder="Enter vehicle price in ₦"
                  />
                </div>
              </div>

              {/* Down Payment */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold text-gray-700">Down Payment</label>
                  <span className="text-sm font-bold" style={{ color: "#0F4C81" }}>
                    {downPaymentPct}% · {formatNairaFull(downPaymentAmount)}
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={70}
                  step={5}
                  value={downPaymentPct}
                  onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>10%</span>
                  <span>70%</span>
                </div>
              </div>

              {/* Interest Rate */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold text-gray-700">Annual Interest Rate</label>
                  <span className="text-sm font-bold" style={{ color: "#0F4C81" }}>{annualRate}%</span>
                </div>
                <input
                  type="range"
                  min={FINANCING_RATES.minRate}
                  max={FINANCING_RATES.maxRate}
                  step={0.5}
                  value={annualRate}
                  onChange={(e) => setAnnualRate(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>{FINANCING_RATES.minRate}%</span>
                  <span>{FINANCING_RATES.maxRate}%</span>
                </div>
              </div>

              {/* Loan Term */}
              <div className="mb-8">
                <label className="text-sm font-semibold text-gray-700 block mb-3">Loan Term</label>
                <div className="grid grid-cols-5 gap-2">
                  {FINANCING_RATES.terms.map((t) => (
                    <button
                      key={t}
                      onClick={() => setTerm(t)}
                      className={`py-2 rounded-lg text-sm font-semibold border transition-all ${
                        term === t
                          ? "text-white border-transparent"
                          : "text-gray-700 border-gray-200 hover:border-gray-300"
                      }`}
                      style={term === t ? { backgroundColor: "#0F4C81", borderColor: "#0F4C81" } : {}}
                    >
                      {t}m
                    </button>
                  ))}
                </div>
              </div>

              {/* Results */}
              <div
                className="rounded-xl p-5 text-white"
                style={{ background: "linear-gradient(135deg, #072E51 0%, #0F4C81 100%)" }}
              >
                <p className="text-sm text-blue-200 mb-1">Estimated Monthly Payment</p>
                <p className="text-4xl font-bold mb-5">{formatNairaFull(Math.round(monthlyPayment))}</p>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-white/10 rounded-lg p-2.5">
                    <p className="text-xs text-blue-200">Loan Amount</p>
                    <p className="text-sm font-bold mt-0.5">{formatNairaFull(Math.round(loanAmount))}</p>
                  </div>
                  <div className="bg-white/10 rounded-lg p-2.5">
                    <p className="text-xs text-blue-200">Total Interest</p>
                    <p className="text-sm font-bold mt-0.5">{formatNairaFull(Math.round(totalInterest))}</p>
                  </div>
                  <div className="bg-white/10 rounded-lg p-2.5">
                    <p className="text-xs text-blue-200">Total Repayable</p>
                    <p className="text-sm font-bold mt-0.5">{formatNairaFull(Math.round(totalRepayment))}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2 text-xs text-gray-400">
                <Info size={13} className="shrink-0 mt-0.5" />
                <span>
                  This is an estimate only. Actual rates depend on your credit profile, lender, and other factors.
                  Contact a partner lender for a formal quote.
                </span>
              </div>
            </div>
          </div>

          {/* Partner lenders + Info */}
          <div className="space-y-6">
            {/* Apply CTA */}
            <div
              className="rounded-2xl p-6 text-white"
              style={{ background: "linear-gradient(135deg, #072E51 0%, #0F4C81 100%)" }}
            >
              <h2 className="font-bold text-lg mb-2">Ready to apply for financing?</h2>
              <p className="text-sm text-blue-200 mb-5">
                Complete a short form and we&apos;ll connect you with the right lender for your situation.
              </p>
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 h-11 rounded-xl bg-white text-sm font-bold"
                style={{ color: "#0F4C81" }}
              >
                Apply for financing <ArrowRight size={15} />
              </Link>
            </div>

            {/* Partner lenders */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="font-bold text-gray-900 mb-5">Partner Lending Options</h2>
              <div className="space-y-4">
                {partners.map((p) => (
                  <div key={p.name} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
                      style={{ backgroundColor: "#0F4C81" }}
                    >
                      {p.name.slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm">{p.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{p.note}</p>
                      <div className="flex items-center gap-3 mt-2 text-xs">
                        <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-medium">{p.rate} p.a.</span>
                        <span className="text-gray-500">{p.term}</span>
                        <span className="text-gray-500">From {p.minLoan}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="font-bold text-gray-900 mb-5">Financing FAQs</h2>
              <div className="space-y-4">
                {[
                  {
                    q: "What documents do I need?",
                    a: "Typically: valid ID, proof of address, 3–6 months bank statements, payslips or business financials, and sometimes a guarantor.",
                  },
                  {
                    q: "How long does approval take?",
                    a: "Most approvals take 2–5 business days. FinStore partner lenders can pre-qualify you in as little as 24 hours.",
                  },
                  {
                    q: "Can I finance a used or foreign-used car?",
                    a: "Yes. Most Nigerian lenders finance foreign-used vehicles up to 10 years old, subject to inspection and valuation.",
                  },
                  {
                    q: "What is the minimum down payment?",
                    a: "Typically 20–30% of the vehicle value, though some lenders offer lower depending on your credit profile.",
                  },
                ].map((faq) => (
                  <div key={faq.q}>
                    <p className="font-semibold text-gray-900 text-sm">{faq.q}</p>
                    <p className="text-sm text-gray-600 mt-1 leading-relaxed">{faq.a}</p>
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
