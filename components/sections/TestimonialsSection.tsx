"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { FadeInView } from "@/components/ui/MotionPrimitives";
import { cn, getInitials } from "@/lib/utils";
import type { TestimonialItem } from "@/types";

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: TestimonialItem[];
}) {
  const active = testimonials.filter((t) => t.isActive && t.quote?.trim());
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  // Never render fabricated testimonials or placeholder reviews
  if (active.length === 0) return null;

  const scrollBy = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-testimonial-card]");
    const step = card ? card.offsetWidth + 24 : 380;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
    setIndex((i) => Math.min(active.length - 1, Math.max(0, i + dir)));
  };

  return (
    <section className="relative overflow-hidden border-t border-[#e3eef0] bg-gradient-to-b from-[#f6fbfb] to-white py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-brand-teal/[0.06] blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <FadeInView className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4e7ea] bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-teal-deep shadow-xs">
              Patient Stories
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[2.6rem]">
              Voices From Our Patients
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">
              Verified feedback shared with permission by patients visited at
              Smile Craft Dental Clinic.
            </p>
          </FadeInView>

          {active.length > 1 && (
            <div className="hidden sm:flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                disabled={index === 0}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#cce2e5] bg-white text-brand-teal-dark shadow-card transition-all hover:border-brand-teal hover:bg-brand-teal-soft disabled:opacity-40"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                disabled={index >= active.length - 1}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#cce2e5] bg-white text-brand-teal-dark shadow-card transition-all hover:border-brand-teal hover:bg-brand-teal-soft disabled:opacity-40"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        <div
          ref={scrollerRef}
          className={cn(
            "no-scrollbar flex gap-5 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory sm:gap-6",
            active.length <= 2 && "md:justify-center"
          )}
        >
          {active.map((item, idx) => (
            <article
              key={`${item.patientName}-${idx}`}
              data-testimonial-card
              className="flex w-[84vw] max-w-[380px] shrink-0 snap-start flex-col justify-between rounded-[26px] border border-[#dfecef] bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-teal/35 hover:shadow-soft sm:w-[370px]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-teal-soft text-brand-teal-deep">
                    <Quote className="h-4 w-4" />
                  </span>
                  {typeof item.rating === "number" &&
                    item.rating >= 1 &&
                    item.rating <= 5 && (
                      <div
                        className="flex items-center gap-0.5 text-amber-400"
                        aria-label={`Rated ${item.rating} out of 5`}
                      >
                        {Array.from({ length: Math.round(item.rating) }).map(
                          (_, s) => (
                            <Star
                              key={s}
                              className="h-4 w-4 fill-current"
                              aria-hidden="true"
                            />
                          )
                        )}
                      </div>
                    )}
                </div>

                <p className="mt-5 text-[15px] leading-[1.72] text-brand-charcoal">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-[#edf4f5] pt-5">
                <span className="bg-brand-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white">
                  {getInitials(item.patientName)}
                </span>
                <div>
                  <p className="text-sm font-bold text-foreground">
                    {item.patientName}
                  </p>
                  {item.treatment && (
                    <p className="text-xs font-medium text-brand-teal-deep">
                      {item.treatment}
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
