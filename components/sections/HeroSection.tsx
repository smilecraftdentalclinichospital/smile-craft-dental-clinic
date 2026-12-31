"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  MapPin,
} from "lucide-react";
import { HeroReveal, SplitHeading } from "@/components/ui/MotionPrimitives";
import type { TreatmentDTO, WebsiteSettingsDTO } from "@/types";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function HeroSection({
  settings,
  treatments = [],
}: {
  settings: WebsiteSettingsDTO;
  treatments?: Pick<TreatmentDTO, "title" | "slug">[];
}) {
  const { hero } = settings;
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const marqueeItems =
    treatments.length > 0
      ? treatments.map((t) => t.title)
      : [
          "General Dentistry",
          "Root Canal Treatment",
          "Dental Implants",
          "Teeth Whitening",
          "Braces & Orthodontics",
          "Cosmetic Dentistry",
          "Pediatric Dentistry",
          "Gum Treatment",
        ];

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { scale: 1.04 },
        { scale: 1.0, duration: 1.2, ease: "power3.out" }
      );
      gsap.to(frame, {
        yPercent: 5,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const heroSrc =
    hero.imageUrl &&
    hero.imageUrl !== "/images/hero-clinic.jpg" &&
    hero.imageUrl.trim().length > 0
      ? hero.imageUrl
      : "/images/clinic/clinic-reception-wide.jpg";

  return (
    <section ref={sectionRef} className="bg-hero-wash relative overflow-hidden">
      {/* Subtle architectural background accents */}
      <div
        aria-hidden="true"
        className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_75%_75%_at_55%_40%,#000_20%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-28 h-[30rem] w-[30rem] rounded-full bg-brand-teal/[0.08] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[26rem] w-[26rem] rounded-full bg-brand-green/[0.08] blur-3xl"
      />

      {/* ===================== DESKTOP EDITORIAL SHOWCASE ===================== */}
      <div className="relative hidden lg:block mx-auto max-w-[1440px] px-10 xl:px-14 pt-12 pb-16">
        <div className="grid grid-cols-12 items-center gap-10 xl:gap-12">
          {/* Left Copy Column */}
          <div className="col-span-5 space-y-6">
            <HeroReveal delay={0.04}>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#cde4e7] bg-white/95 px-4 py-1.5 shadow-xs">
                <span className="h-2 w-2 rounded-full bg-brand-gradient" />
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-teal-dark">
                  {hero.eyebrow}
                </span>
              </div>
            </HeroReveal>

            <SplitHeading
              as="h1"
              text={hero.headline}
              accentWord="Expert Care."
              delay={0.08}
              className="text-[clamp(2.85rem,4.1vw,4.25rem)] font-extrabold leading-[1.04] tracking-[-0.038em] text-[#0e2226]"
            />

            <HeroReveal delay={0.28}>
              <p className="max-w-md text-[16.5px] font-medium leading-[1.72] text-[#3c5055]">
                {hero.subheadline}
              </p>
            </HeroReveal>

            <HeroReveal delay={0.36}>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/book-appointment"
                  className="bg-brand-gradient bg-brand-gradient-hover shadow-brand-glow group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97]"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>{hero.primaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/treatments"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#c6dfe3] bg-white px-6 py-3.5 text-sm font-bold text-brand-teal-dark shadow-xs transition-all hover:border-brand-teal hover:bg-brand-teal-soft"
                >
                  <span>{hero.secondaryCtaLabel}</span>
                </Link>
              </div>
            </HeroReveal>

            <HeroReveal delay={0.44}>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-[#e0ecee] pt-5">
                {hero.trustIndicators.map((label) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-brand-charcoal"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-green-soft text-brand-green-deep">
                      <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    <span>{label}</span>
                  </span>
                ))}
              </div>
            </HeroReveal>
          </div>

          {/* Right Prominent Uncropped Real Clinic Photo Showcase */}
          <div className="col-span-7">
            <HeroReveal delay={0.12} yOffset={22} className="relative">
              <div
                aria-hidden="true"
                className="bg-brand-gradient-soft absolute -bottom-4 -right-4 left-8 top-6 rounded-[34px] border border-brand-teal/15"
              />
              <div className="relative overflow-hidden rounded-[30px] border border-white bg-white p-2.5 shadow-[0_34px_76px_-26px_rgba(6,56,64,0.28)]">
                <div
                  ref={frameRef}
                  className="relative aspect-[16/9] w-full overflow-hidden rounded-[22px] bg-[#1b2224] will-change-transform"
                >
                  <Image
                    src={heroSrc}
                    alt="Actual reception and waiting lounge at Smile Craft Dental Clinic, Kuzhalmannam, Palakkad"
                    fill
                    priority
                    quality={90}
                    sizes="58vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              {/* Clean info dock beneath real photo (never obscures the logo or wall lettering!) */}
              <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-[#dfecef] bg-white/95 px-5 py-3.5 shadow-card backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-teal-soft text-brand-teal-deep">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-muted">
                      Smile Craft Dental Clinic
                    </p>
                    <p className="text-[13px] font-bold text-[#0e2226]">
                      3, Kuthanur Rd, Kulavanmukku, Kuzhalmannam
                    </p>
                  </div>
                </div>
                <div className="h-8 w-px bg-[#dfecef]" aria-hidden="true" />
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-deep">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-muted">
                      Open All Week
                    </p>
                    <p className="text-[13px] font-bold text-[#0e2226]">
                      Mon–Sat 9:30–7 · Sun 10–2
                    </p>
                  </div>
                </div>
              </div>
            </HeroReveal>
          </div>
        </div>
      </div>

      {/* ===================== MOBILE RECOMPOSED HERO ===================== */}
      <div className="relative flex flex-col lg:hidden">
        {/* Uncropped 16:9 real reception showcase on top */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#161c1d]">
          <Image
            src={heroSrc}
            alt="Smile Craft Dental Clinic reception and waiting area"
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Crisp overlapping mobile card sheet */}
        <div className="relative z-10 -mt-3 rounded-t-[24px] bg-white px-5 pb-8 pt-6 shadow-[0_-14px_36px_-20px_rgba(6,56,64,0.22)]">
          <HeroReveal delay={0.04}>
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-brand-teal-soft px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand-teal-dark">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-gradient" />
              Kuzhalmannam, Palakkad
            </span>
          </HeroReveal>

          <SplitHeading
            as="h1"
            text={hero.headline}
            accentWord="Expert Care."
            delay={0.08}
            className="text-[2rem] font-extrabold leading-[1.09] tracking-[-0.032em] text-[#0e2226] sm:text-4xl"
          />

          <HeroReveal delay={0.2}>
            <p className="mt-3 text-[14.5px] leading-[1.68] text-brand-muted">
              {hero.subheadline}
            </p>
          </HeroReveal>

          <HeroReveal delay={0.28}>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <Link
                href="/book-appointment"
                className="bg-brand-gradient shadow-brand-glow flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>{hero.primaryCtaLabel}</span>
              </Link>
              <Link
                href="/treatments"
                className="flex items-center justify-center gap-2 rounded-full border border-[#cde3e7] bg-surface px-6 py-3.5 text-sm font-bold text-brand-teal-dark"
              >
                <span>{hero.secondaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </HeroReveal>

          <HeroReveal delay={0.34}>
            <div className="mt-5 grid grid-cols-2 gap-2.5 rounded-2xl border border-[#e3eef0] bg-surface p-3.5 text-[11.5px]">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-brand-green-deep" />
                <span className="font-semibold text-brand-charcoal leading-tight">
                  Mon–Sat 9:30–7
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-brand-teal" />
                <span className="font-semibold text-brand-charcoal leading-tight">
                  Sun 10:00–2:00
                </span>
              </div>
            </div>
          </HeroReveal>
        </div>
      </div>

      {/* Editorial Services Ribbon Ticker */}
      <div className="overflow-hidden border-y border-[#dbe9ec] bg-[#063f47] py-3.5 text-white">
        <div className="animate-scdc-marquee flex items-center gap-10">
          {[...marqueeItems, ...marqueeItems].map((title, i) => (
            <span
              key={`${title}-${i}`}
              className="inline-flex items-center gap-10 whitespace-nowrap text-[11.5px] font-bold uppercase tracking-[0.2em] text-white/90"
            >
              <span>{title}</span>
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#8bd135]"
                aria-hidden="true"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
