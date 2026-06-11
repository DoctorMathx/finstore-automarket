"use client";

import { useRef, useEffect, useState, type ElementType, type CSSProperties, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  /** delay in seconds */
  delay?: number;
  /** vertical offset in px */
  y?: number;
  /** horizontal offset in px */
  x?: number;
  /** initial scale */
  scale?: number;
  /** animate immediately on mount instead of waiting for scroll */
  immediate?: boolean;
  /** duration in seconds */
  duration?: number;
}

/**
 * Lightweight, dependency-free reveal animation.
 * Content is guaranteed to become visible once the component mounts and
 * hydrates (via useEffect), regardless of IntersectionObserver support.
 */
export default function Reveal({
  children,
  as: Tag = "div",
  className,
  style,
  delay = 0,
  y = 24,
  x = 0,
  scale = 1,
  immediate = false,
  duration = 0.7,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (immediate) {
      const id = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(id);
    }

    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);

    // Safety net: ensure visibility even if observer never fires.
    const fallback = setTimeout(() => setShown(true), 1500);

    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, [immediate]);

  const hiddenTransform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;

  return (
    <Tag
      ref={ref as never}
      className={className}
      style={{
        ...style,
        opacity: shown ? 1 : 0,
        transform: shown ? "translate3d(0,0,0) scale(1)" : hiddenTransform,
        transition: `opacity ${duration}s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform ${duration}s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </Tag>
  );
}
