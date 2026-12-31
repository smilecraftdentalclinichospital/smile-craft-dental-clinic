"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { FadeInView } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";
import type { BeforeAfterCase } from "@/types";

export function BeforeAfterSection({ cases }: { cases: BeforeAfterCase[] }) {
  const activeCases = cases.filter(
    (c) => c.isActive && c.beforeImageUrl && c.afterImageUrl
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  // Never render fabricated transformations if no real clinic images exist
  if (activeCases.length === 0) return null;

  const current = activeCases[selectedIndex] ?? activeCases[0];

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
    setPosition(Math.min(96, Math.max(4, pct)));
  };

  return (
    <section className="border-t border-[#e3eef0] bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInView className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d6e8b5] bg-brand-green-soft px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-green-deep">
            Patient Transformations
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[2.6rem]">
            Before &amp; After Care Results
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
            Slide the vertical handle to compare genuine clinic-approved before
            and after dental photographs.
          </p>
        </FadeInView>

        {activeCases.length > 1 && (
          <div className="mb-6 flex flex-wrap justify-center gap-2">
            {activeCases.map((c, idx) => (
              <button
                key={`${c.title}-${idx}`}
                type="button"
                onClick={() => {
                  setSelectedIndex(idx);
                  setPosition(50);
                }}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-bold transition-all",
                  selectedIndex === idx
                    ? "bg-brand-gradient text-white shadow-sm"
                    : "border border-[#dce9ec] bg-surface text-brand-charcoal hover:border-brand-teal"
                )}
              >
                {c.title}
              </button>
            ))}
          </div>
        )}

        <FadeInView delay={0.08}>
          <div className="overflow-hidden rounded-[28px] border border-[#dcebed] bg-white p-2 shadow-soft sm:p-3">
            <div
              ref={containerRef}
              onPointerDown={(e) => {
                draggingRef.current = true;
                (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!draggingRef.current) return;
                updateFromClientX(e.clientX);
              }}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
              onPointerCancel={() => {
                draggingRef.current = false;
              }}
              className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-[20px] bg-surface touch-none"
            >
              {/* After Image (base layer) */}
              <Image
                src={current.afterImageUrl}
                alt={`After: ${current.title}`}
                fill
                draggable={false}
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
              <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#064f59]/85 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
                After
              </span>

              {/* Before Image (clipped overlay) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <Image
                  src={current.beforeImageUrl}
                  alt={`Before: ${current.title}`}
                  fill
                  draggable={false}
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover"
                />
                <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-charcoal backdrop-blur-sm">
                  Before
                </span>
              </div>

              {/* Draggable Divider */}
              <div
                style={{ left: `${position}%` }}
                className="pointer-events-none absolute inset-y-0 z-10 w-[2.5px] -translate-x-1/2 bg-white shadow-[0_0_16px_rgba(0,0,0,0.35)]"
              >
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="Before and after image comparison slider"
                  aria-valuemin={4}
                  aria-valuemax={96}
                  aria-valuenow={Math.round(position)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowLeft") setPosition((p) => Math.max(4, p - 4));
                    if (e.key === "ArrowRight") setPosition((p) => Math.min(96, p + 4));
                  }}
                  className="bg-brand-gradient pointer-events-auto absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-white shadow-lg"
                >
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-4">
              <div>
                <h3 className="text-base font-bold text-foreground">
                  {current.title}
                </h3>
                {current.description && (
                  <p className="mt-0.5 text-xs text-brand-muted">
                    {current.description}
                  </p>
                )}
              </div>
              {current.treatment && (
                <span className="rounded-full bg-brand-teal-soft px-3 py-1 text-xs font-semibold text-brand-teal-dark">
                  {current.treatment}
                </span>
              )}
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
