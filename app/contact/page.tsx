"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Phone, MessageCircle, Mail, MapPin, Clock, ChevronRight,
  ClipboardCheck, Car, CreditCard, CheckCircle2,
} from "lucide-react";

const enquiryTypes = [
  { value: "general", label: "General Enquiry" },
  { value: "test_drive", label: "Book a Test Drive" },
  { value: "inspection", label: "Request Inspection" },
  { value: "financing", label: "Financing Enquiry" },
  { value: "sell", label: "Sell My Car" },
  { value: "trade", label: "Trade-in Enquiry" },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", type: "general",
    vehicleInterest: "", message: "", preferWhatsApp: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const services = [
    { icon: Car, title: "Test Drive Booking", desc: "Arrange a test drive at your convenience, at the showroom or your location." },
    { icon: ClipboardCheck, title: "Pre-Purchase Inspection", desc: "Book a certified mechanic to inspect any vehicle before you buy." },
    { icon: CreditCard, title: "Financing Support", desc: "Get guided through loan options with our partner lenders." },
    { icon: MessageCircle, title: "WhatsApp Support", desc: "Quick answers and support via WhatsApp 7 days a week." },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
            <Link href="/" className="hover:text-gray-900">Home</Link>
            <ChevronRight size={12} />
            <span className="text-gray-900 font-medium">Contact</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Get in Touch</h1>
          <p className="text-sm text-gray-500 mt-1">Our team is ready to help with test drives, inspections, and financing</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Form */}
          <div className="bg-white rounded-2xl border border-gray-200 p-7">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: "#E8F0F9" }}>
                  <CheckCircle2 size={28} style={{ color: "#0F4C81" }} />
                </div>
                <h2 className="text-lg font-bold text-gray-900 mb-2">Message received!</h2>
                <p className="text-sm text-gray-500 max-w-xs mb-6">
                  Our team will respond within 24 hours. For urgent enquiries, please WhatsApp us directly.
                </p>
                <a
                  href="https://wa.me/2348001234567"
                  className="flex items-center gap-2 px-5 h-11 rounded-xl text-sm font-semibold text-white bg-green-600 hover:bg-green-700 transition-colors"
                >
                  <MessageCircle size={16} />
                  Chat on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="font-bold text-gray-900 mb-1">Send an Enquiry</h2>

                {/* Type */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                    What can we help you with?
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {enquiryTypes.map((t) => (
                      <button
                        key={t.value}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, type: t.value }))}
                        className={`py-2 px-3 rounded-lg text-xs font-medium border text-center transition-all ${
                          form.type === t.value
                            ? "text-white border-transparent"
                            : "text-gray-700 border-gray-200 hover:border-gray-300"
                        }`}
                        style={form.type === t.value ? { backgroundColor: "#0F4C81" } : {}}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="w-full h-10 px-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2"
                      style={{ "--tw-ring-color": "#0F4C81" } as React.CSSProperties}
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      className="w-full h-10 px-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2"
                      placeholder="+234 800 000 0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="w-full h-10 px-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">Vehicle of Interest (optional)</label>
                  <input
                    type="text"
                    value={form.vehicleInterest}
                    onChange={(e) => setForm((f) => ({ ...f, vehicleInterest: e.target.value }))}
                    className="w-full h-10 px-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2"
                    placeholder="e.g. 2022 Toyota Camry XLE"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">Message</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 resize-none"
                    placeholder="Tell us more about what you're looking for…"
                  />
                </div>

                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.preferWhatsApp}
                    onChange={(e) => setForm((f) => ({ ...f, preferWhatsApp: e.target.checked }))}
                    className="w-4 h-4 rounded"
                    style={{ accentColor: "#0F4C81" }}
                  />
                  <span className="text-sm text-gray-700">Prefer to be contacted via WhatsApp</span>
                </label>

                <button
                  type="submit"
                  className="w-full h-11 rounded-xl text-sm font-bold text-white transition-colors"
                  style={{ backgroundColor: "#0F4C81" }}
                >
                  Send Enquiry
                </button>
              </form>
            )}
          </div>

          {/* Right: Info */}
          <div className="space-y-6">
            {/* Direct contact */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="font-bold text-gray-900 mb-5">Speak to us directly</h2>
              <div className="space-y-4">
                <a href="tel:+2348001234567" className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "#E8F0F9" }}>
                    <Phone size={18} style={{ color: "#0F4C81" }} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Call Us</p>
                    <p className="text-sm text-gray-500">+234 800 123 4567</p>
                  </div>
                </a>
                <a
                  href="https://wa.me/2348001234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-green-50 hover:bg-green-100 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-green-600 flex items-center justify-center">
                    <MessageCircle size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">WhatsApp Support</p>
                    <p className="text-sm text-gray-500">Available 7 days a week</p>
                  </div>
                </a>
                <a href="mailto:hello@finstore.africa" className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "#E8F0F9" }}>
                    <Mail size={18} style={{ color: "#0F4C81" }} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Email</p>
                    <p className="text-sm text-gray-500">hello@finstore.africa</p>
                  </div>
                </a>
                <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "#E8F0F9" }}>
                    <Clock size={18} style={{ color: "#0F4C81" }} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Support Hours</p>
                    <p className="text-sm text-gray-500">Mon – Sat: 8am – 7pm</p>
                    <p className="text-sm text-gray-500">WhatsApp: 7 days</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Services */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="font-bold text-gray-900 mb-5">What we can help with</h2>
              <div className="space-y-4">
                {services.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: "#E8F0F9" }}>
                      <Icon size={16} style={{ color: "#0F4C81" }} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{title}</p>
                      <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Offices */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="font-bold text-gray-900 mb-4">Our Locations</h2>
              <div className="space-y-3">
                {[
                  { city: "Lagos", address: "14 Adeola Odeku Street, Victoria Island" },
                  { city: "Abuja", address: "Plot 22, Gwarinpa Estate, FCT" },
                  { city: "Port Harcourt", address: "23 Stadium Road, Rumuola" },
                ].map((loc) => (
                  <div key={loc.city} className="flex items-start gap-2.5">
                    <MapPin size={14} className="text-gray-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{loc.city}</p>
                      <p className="text-xs text-gray-500">{loc.address}</p>
                    </div>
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
