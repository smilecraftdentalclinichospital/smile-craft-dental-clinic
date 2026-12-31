"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  EASE_LUX,
  FadeInView,
  RevealFromLeft,
  RevealFromRight,
  SplitHeading,
} from "@/components/ui/MotionPrimitives";
import { getTreatmentDisplayImage } from "@/lib/treatment-media";
import { cn } from "@/lib/utils";
import type { TreatmentDTO } from "@/types";

export function TreatmentsShowcase({
  treatments,
}: {
  treatments: TreatmentDTO[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);

  if (treatments.length === 0) return null;

  const active = treatments[activeIndex] ?? treatments[0];
  const activeImg = getTreatmentDisplayImage(active.slug, active.imageUrl);

  const scrollRail = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-tx-card]");
    const step = card ? card.offsetWidth + 20 : 320;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden border-y border-[#e1edef] bg-[#f4f9f9] py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <FadeInView>
              <span className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.2em] text-brand-teal-deep">
                <span className="h-[2px] w-8 bg-brand-gradient" />
                Treatments &amp; Specialities
              </span>
            </FadeInView>
            <SplitHeading
              as="h2"
              text="Precision Dental Care, Tailored to You"
              accentWord="Tailored"
              className="mt-4 text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0e2226] sm:text-5xl lg:text-[3.25rem]"
            />
          </div>

          <FadeInView delay={0.14} className="flex items-center gap-3">
            <Link
              href="/treatments"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#c6dde1] bg-white px-6 py-3 text-sm font-bold text-brand-teal-dark shadow-xs transition-all hover:border-brand-teal hover:bg-brand-teal-soft"
            >
              <span>View All {treatments.length} Services</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </FadeInView>
        </div>

        {/* ===================== DESKTOP MASTER-DETAIL INTERACTIVE SHOWCASE ===================== */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-10 lg:items-stretch">
          {/* Interactive Left Index List */}
          <RevealFromLeft className="lg:col-span-5 flex flex-col justify-between divide-y divide-[#dce9ec] border-y border-[#dce9ec]">
            {treatments.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item._id || item.slug}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "group flex items-center justify-between gap-4 py-4 px-3 text-left transition-all duration-300",
                    isActive ? "bg-white rounded-xl my-0.5 shadow-sm px-4" : "hover:px-4"
                  )}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={cn(
                        "text-xs font-extrabold tabular-nums transition-colors",
                        isActive ? "text-brand-teal" : "text-[#8ea5aa]"
                      )}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "truncate text-[17px] font-bold tracking-[-0.02em] transition-colors",
                        isActive
                          ? "text-[#0e2226]"
                          : "text-[#465b60] group-hover:text-brand-teal-dark"
                      )}
                    >
                      {item.title}
                    </span>
                  </div>
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300",
                      isActive
                        ? "bg-brand-gradient text-white rotate-0"
                        : "bg-transparent text-[#8ea5aa] group-hover:text-brand-teal-dark"
                    )}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              );
            })}
          </RevealFromLeft>

          {/* Giant Crossfading Right Photographic Panel */}
          <RevealFromRight delay={0.1} className="lg:col-span-7">
            <div className="relative h-full min-h-[540px] w-full overflow-hidden rounded-[32px] border border-white bg-[#0b2a30] shadow-[0_32px_72px_-26px_rgba(6,56,64,0.3)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.45, ease: EASE_LUX }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeImg}
                    alt={active.title}
                    fill
                    sizes="58vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#05292f]/90 via-[#05292f]/30 to-transparent"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Overlaid Editorial Card Content */}
              <div className="absolute inset-x-0 bottom-0 p-9 text-white">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`copy-${active.slug}`}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.34, ease: EASE_LUX }}
                    className="max-w-xl"
                  >
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#a9ee63] backdrop-blur-md">
                      Treatment {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(treatments.length).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-white">
                      {active.title}
                    </h3>
                    <p className="mt-3 text-[15.5px] leading-[1.7] text-white/88">
                      {active.shortDescription}
                    </p>
                    <div className="mt-6 flex items-center gap-3">
                      <Link
                        href={`/treatments/${active.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#063f47] shadow-lg transition-transform hover:-translate-y-0.5"
                      >
                        <span>Explore {active.title}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href={`/book-appointment?treatment=${encodeURIComponent(active.slug)}`}
                        className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                      >
                        <span>Book Visit</span>
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </RevealFromRight>
        </div>

        {/* ===================== MOBILE & TABLET HORIZONTAL PHOTOGRAPHIC CAROUSEL ===================== */}
        <div className="lg:hidden">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-brand-muted">
              Swipe to explore
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label="Previous treatment"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#cce0e3] bg-white text-brand-teal-dark"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Next treatment"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#cce0e3] bg-white text-brand-teal-dark"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            className="no-scrollbar -mx-5 flex gap-4 overflow-x-auto px-5 pb-3 scroll-smooth snap-x snap-mandatory sm:-mx-8 sm:px-8"
          >
            {treatments.map((item, idx) => (
              <Link
                key={item._id || item.slug}
                data-tx-card
                href={`/treatments/${item.slug}`}
                className="group relative flex h-[360px] w-[78vw] max-w-[310px] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-[24px] bg-[#06363d] shadow-soft"
              >
                <Image
                  src={getTreatmentDisplayImage(item.slug, item.imageUrl)}
                  alt={item.title}
                  fill
                  sizes="78vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#05292f]/92 via-[#05292f]/35 to-transparent"
                />
                <div className="relative p-5 text-white">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#a9ee63]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1 text-xl font-extrabold tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-white/82 line-clamp-2">
                    {item.shortDescription}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-white">
                    <span>Learn More</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
