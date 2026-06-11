import { TRUST_FEATURES } from "@/lib/constants";
import { CheckCircle2, DollarSign, Search, CreditCard, Lock, Truck, Star } from "lucide-react";

const icons = [CheckCircle2, DollarSign, Search, CreditCard, Lock, Truck, Star];

export default function TrustStrip() {
  return (
    <section className="py-12 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-xl font-bold text-gray-900">Why shop on FinStore AutoMarket</h2>
          <p className="text-sm text-gray-500 mt-1">Built for confident car buying across Africa</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
          {TRUST_FEATURES.map((feature, i) => {
            const Icon = icons[i % icons.length];
            return (
              <div key={feature.title} className="flex flex-col items-center text-center px-2">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-3"
                  style={{ backgroundColor: "#E8F0F9" }}
                >
                  <Icon size={20} style={{ color: "#0F4C81" }} />
                </div>
                <p className="text-xs font-semibold text-gray-800 mb-1">{feature.title}</p>
                <p className="text-xs text-gray-500 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
