import Link from "next/link";
import { MessageCircle, Phone, Mail, MapPin } from "lucide-react";

const footerLinks = {
  "Buy & Browse": [
    { label: "All Vehicles", href: "/cars" },
    { label: "Used Cars", href: "/cars?condition=Foreign+Used" },
    { label: "New Cars", href: "/cars?condition=Brand+New" },
    { label: "Cars by Budget", href: "/cars" },
    { label: "Browse by Brand", href: "/cars" },
    { label: "Electric Vehicles", href: "/cars?bodyType=Electric" },
  ],
  "Services": [
    { label: "Vehicle Financing", href: "/finance" },
    { label: "Inspection Support", href: "/contact" },
    { label: "Compare Vehicles", href: "/compare" },
    { label: "Saved Cars", href: "/saved" },
    { label: "Sell Your Car", href: "/cars?sell=1" },
    { label: "Dealer Hub", href: "/dealers/apex-motors-lagos" },
  ],
  "Help & Info": [
    { label: "Car Buying Guide", href: "#" },
    { label: "Financing Help", href: "/finance" },
    { label: "Inspection Tips", href: "#" },
    { label: "Contact Us", href: "/contact" },
    { label: "Terms of Use", href: "#" },
    { label: "Privacy Policy", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="lux-bg text-white/55 border-t lux-border">
      <div className="max-w-[1400px] mx-auto px-5 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div
                className="w-9 h-9 rounded-md flex items-center justify-center text-sm font-bold"
                style={{ backgroundColor: "#C9A227", color: "#0A0A0A" }}
              >
                F
              </div>
              <div className="leading-none">
                <span className="text-[17px] font-semibold tracking-wide text-white font-display">FinStore</span>
                <span className="block text-[10px] tracking-luxe-sm uppercase text-gold mt-0.5">AutoMarket</span>
              </div>
            </Link>
            <p className="text-[14px] leading-relaxed mb-7 max-w-xs font-light">
              Africa&apos;s premium automotive marketplace. Connect with verified dealers and private
              sellers. Browse exceptional vehicles with transparent pricing in Naira.
            </p>
            <div className="space-y-3">
              <a href="tel:+2348001234567" className="flex items-center gap-3 text-[14px] hover:text-gold transition-colors">
                <Phone size={15} className="text-gold" />
                +234 800 123 4567
              </a>
              <a href="https://wa.me/2348001234567" className="flex items-center gap-3 text-[14px] hover:text-gold transition-colors">
                <MessageCircle size={15} className="text-gold" />
                WhatsApp Support
              </a>
              <a href="mailto:hello@finstore.africa" className="flex items-center gap-3 text-[14px] hover:text-gold transition-colors">
                <Mail size={15} className="text-gold" />
                hello@finstore.africa
              </a>
              <span className="flex items-center gap-3 text-[14px]">
                <MapPin size={15} className="text-gold" />
                Lagos · Abuja · Port Harcourt
              </span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-white text-[13px] font-semibold tracking-luxe-sm uppercase mb-5">{heading}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-[14px] font-light hover:text-gold transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t lux-border">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-8 h-16 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[12px] font-light text-white/40">
            © 2024 FinStore AutoMarket · A Fintava product · All rights reserved
          </p>
          <div className="flex items-center gap-5 text-[12px] font-light text-white/40">
            <Link href="#" className="hover:text-gold transition-colors">Terms</Link>
            <Link href="#" className="hover:text-gold transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-gold transition-colors">Cookies</Link>
            <span>🇳🇬 Nigeria</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
