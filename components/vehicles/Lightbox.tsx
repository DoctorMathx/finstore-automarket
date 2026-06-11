"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import {
  X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCcw,
} from "lucide-react";

interface LightboxProps {
  images: string[];
  index: number;
  alt?: string;
  onClose: () => void;
  onIndexChange: (i: number) => void;
}

const MIN_SCALE = 1;
const MAX_SCALE = 4;

export default function Lightbox({
  images,
  index,
  alt = "Vehicle image",
  onClose,
  onIndexChange,
}: LightboxProps) {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  const dragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0, ox: 0, oy: 0 });
  const touchStart = useRef<{ x: number; y: number; t: number } | null>(null);
  const pinchDist = useRef<number | null>(null);
  const pinchStartScale = useRef(1);

  const reset = useCallback(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  const go = useCallback(
    (dir: number) => {
      const next = (index + dir + images.length) % images.length;
      onIndexChange(next);
      reset();
    },
    [index, images.length, onIndexChange, reset]
  );

  useEffect(() => setMounted(true), []);

  // Lock body scroll while open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Keyboard controls
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "+" || e.key === "=") setScale((s) => Math.min(MAX_SCALE, s + 0.5));
      else if (e.key === "-") setScale((s) => Math.max(MIN_SCALE, s - 0.5));
      else if (e.key === "0") reset();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose, reset]);

  const clampScale = (s: number) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, s));

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.3 : -0.3;
    setScale((s) => {
      const ns = clampScale(s + delta);
      if (ns === 1) setOffset({ x: 0, y: 0 });
      return ns;
    });
  };

  const handleDoubleClick = () => {
    if (scale > 1) {
      reset();
    } else {
      setScale(2.5);
    }
  };

  // Mouse pan
  const onMouseDown = (e: React.MouseEvent) => {
    if (scale <= 1) return;
    dragging.current = true;
    dragStart.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y };
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!dragging.current) return;
    setOffset({
      x: dragStart.current.ox + (e.clientX - dragStart.current.x),
      y: dragStart.current.oy + (e.clientY - dragStart.current.y),
    });
  };
  const onMouseUp = () => {
    dragging.current = false;
  };

  // Touch: swipe to navigate, drag to pan, pinch to zoom
  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const [a, b] = [e.touches[0], e.touches[1]];
      pinchDist.current = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      pinchStartScale.current = scale;
    } else if (e.touches.length === 1) {
      const t = e.touches[0];
      touchStart.current = { x: t.clientX, y: t.clientY, t: Date.now() };
      if (scale > 1) {
        dragging.current = true;
        dragStart.current = { x: t.clientX, y: t.clientY, ox: offset.x, oy: offset.y };
      }
    }
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchDist.current != null) {
      const [a, b] = [e.touches[0], e.touches[1]];
      const dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      const ns = clampScale(pinchStartScale.current * (dist / pinchDist.current));
      setScale(ns);
      if (ns === 1) setOffset({ x: 0, y: 0 });
    } else if (e.touches.length === 1 && dragging.current && scale > 1) {
      const t = e.touches[0];
      setOffset({
        x: dragStart.current.ox + (t.clientX - dragStart.current.x),
        y: dragStart.current.oy + (t.clientY - dragStart.current.y),
      });
    }
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    pinchDist.current = null;
    dragging.current = false;
    // Swipe navigation only when not zoomed
    if (scale <= 1 && touchStart.current) {
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStart.current.x;
      const dy = t.clientY - touchStart.current.y;
      const dt = Date.now() - touchStart.current.t;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) && dt < 600) {
        go(dx < 0 ? 1 : -1);
      }
    }
    touchStart.current = null;
  };

  if (!mounted) return null;

  const node = (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-black/95 backdrop-blur-sm select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 sm:px-6 h-16 shrink-0 text-white">
        <span className="text-sm font-medium tracking-wide text-white/80">
          {index + 1} <span className="text-white/40">/ {images.length}</span>
        </span>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setScale((s) => clampScale(s - 0.5))}
            disabled={scale <= MIN_SCALE}
            className="w-10 h-10 rounded-full flex items-center justify-center text-white/90 hover:bg-white/10 disabled:opacity-30 transition-colors"
            aria-label="Zoom out"
          >
            <ZoomOut size={18} />
          </button>
          <button
            onClick={() => setScale((s) => clampScale(s + 0.5))}
            disabled={scale >= MAX_SCALE}
            className="w-10 h-10 rounded-full flex items-center justify-center text-white/90 hover:bg-white/10 disabled:opacity-30 transition-colors"
            aria-label="Zoom in"
          >
            <ZoomIn size={18} />
          </button>
          <button
            onClick={reset}
            disabled={scale === 1 && offset.x === 0 && offset.y === 0}
            className="w-10 h-10 rounded-full flex items-center justify-center text-white/90 hover:bg-white/10 disabled:opacity-30 transition-colors"
            aria-label="Reset zoom"
          >
            <RotateCcw size={17} />
          </button>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors ml-1"
            aria-label="Close"
          >
            <X size={22} />
          </button>
        </div>
      </div>

      {/* Stage */}
      <div
        className="relative flex-1 overflow-hidden flex items-center justify-center"
        onWheel={handleWheel}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onClick={(e) => {
          // Click on empty backdrop (not the image) closes
          if (e.target === e.currentTarget) onClose();
        }}
        style={{
          cursor: scale > 1 ? "grab" : "default",
          touchAction: "none",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[index]}
          alt={alt}
          draggable={false}
          onDoubleClick={handleDoubleClick}
          className="max-h-full max-w-full object-contain pointer-events-auto"
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
            transition: dragging.current ? "none" : "transform 0.2s ease-out",
            touchAction: "none",
          }}
        />

        {/* Prev / Next */}
        {images.length > 1 && (
          <>
            <button
              onClick={() => go(-1)}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur flex items-center justify-center text-white transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => go(1)}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur flex items-center justify-center text-white transition-colors"
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>
          </>
        )}
      </div>

      {/* Thumbnail rail */}
      {images.length > 1 && (
        <div className="shrink-0 px-4 py-4 flex gap-2 overflow-x-auto justify-start sm:justify-center">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => {
                onIndexChange(i);
                reset();
              }}
              className={`relative w-16 h-12 sm:w-20 sm:h-14 rounded-md overflow-hidden shrink-0 border-2 transition-all ${
                i === index ? "border-[#C9A227] opacity-100" : "border-transparent opacity-50 hover:opacity-90"
              }`}
              aria-label={`View image ${i + 1}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt="" className="w-full h-full object-cover" draggable={false} />
            </button>
          ))}
        </div>
      )}

      {/* Hint */}
      <p className="hidden sm:block absolute bottom-24 inset-x-0 text-center text-[11px] text-white/30 pointer-events-none">
        Scroll or double-click to zoom · Drag to pan · Arrow keys to navigate · Esc to close
      </p>
    </div>
  );

  return createPortal(node, document.body);
}
