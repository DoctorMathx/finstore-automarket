import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  link,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  link?: { label: string; href: string };
  align?: "left" | "center";
}) {
  return (
    <div
      className={`flex flex-col ${
        align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      } gap-4 mb-12`}
    >
      <Reveal y={20} className={align === "center" ? "max-w-2xl" : "max-w-xl"}>
        {eyebrow && (
          <div className={`flex items-center gap-3 mb-4 ${align === "center" ? "justify-center" : ""}`}>
            <span className="h-px w-8 bg-gold" />
            <span className="text-gold text-[11px] tracking-luxe uppercase font-semibold">{eyebrow}</span>
            {align === "center" && <span className="h-px w-8 bg-gold" />}
          </div>
        )}
        <h2
          className="font-display text-white font-bold leading-tight"
          style={{ fontSize: "clamp(1.9rem, 3.5vw, 3rem)" }}
        >
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-white/60 text-[15px] leading-relaxed font-light">{description}</p>
        )}
      </Reveal>

      {link && (
        <Reveal y={0} delay={0.15}>
          <Link
            href={link.href}
            className="inline-flex items-center gap-2 text-[13px] font-medium tracking-wide text-white/75 hover:text-gold transition-colors group whitespace-nowrap"
          >
            {link.label}
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </Reveal>
      )}
    </div>
  );
}
