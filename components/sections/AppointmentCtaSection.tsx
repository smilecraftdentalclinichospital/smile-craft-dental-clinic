import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, MessageCircle, Phone } from "lucide-react";
import {
  ParallaxFrame,
  RevealFromBottom,
  RevealFromLeft,
  RevealFromRight,
} from "@/components/ui/MotionPrimitives";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { WebsiteSettingsDTO } from "@/types";

export function AppointmentCtaSection({
  settings,
  variant = "banner",
}: {
  settings: WebsiteSettingsDTO;
  variant?: "banner" | "inline";
}) {
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Hello Smile Craft Dental Clinic, I would like to book a dental consultation."
  );

  if (variant === "inline") {
    return (
      <section className="bg-white py-12">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-[#cde4e7] bg-gradient-to-r from-[#eaf6f8] via-white to-[#f1f8e8] p-7 shadow-card sm:p-9 lg:flex-row lg:items-center">
            <RevealFromLeft className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-teal-deep">
                Start With a Consultation
              </p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-[-0.025em] text-[#0e2226] sm:text-3xl">
                Unsure which treatment suits you best?
              </h3>
            </RevealFromLeft>
            <RevealFromRight
              delay={0.1}
              className="flex flex-wrap items-center gap-3"
            >
              <a
                href={`tel:${settings.phone}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#c8e0e4] bg-white px-5 py-3.5 text-sm font-bold text-brand-teal-dark hover:bg-brand-teal-soft transition-colors"
              >
                <Phone className="h-4 w-4 text-brand-teal" />
                <span>{settings.phone}</span>
              </a>
              <Link
                href="/book-appointment"
                className="bg-brand-gradient bg-brand-gradient-hover shadow-brand-glow inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5"
              >
                <span>Book Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </RevealFromRight>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden py-24 sm:py-28 lg:py-36 text-white">
      {/* Real Smile Craft Reception Counter Backdrop with parallax */}
      <ParallaxFrame
        offset={24}
        className="pointer-events-none absolute -inset-y-12 inset-x-0"
      >
        <Image
          src="/images/clinic/clinic-reception-counter.jpg"
          alt="Smile Craft Dental Clinic front reception counter"
          fill
          quality={88}
          sizes="100vw"
          className="object-cover object-center"
        />
      </ParallaxFrame>

      {/* Balanced Brand Teal -> Green Gradient Scrim (keeps real wall logo subtly visible!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#053f48]/88 via-[#066875]/78 to-[#3b7718]/76"
      />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <RevealFromBottom className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
            Online Appointment Request
          </span>
          <h2 className="text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:text-[3.5rem]">
            {settings.cta.headline}
          </h2>
          <p className="mx-auto max-w-xl text-base font-medium leading-relaxed text-white/90 sm:text-lg">
            {settings.cta.description}
          </p>
          <div className="flex flex-col items-center justify-center gap-3.5 pt-4 sm:flex-row">
            <Link
              href="/book-appointment"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#053f47] shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f4fbfb] active:scale-[0.97] sm:w-auto"
            >
              <CalendarCheck className="h-4 w-4 text-brand-teal" />
              <span>{settings.cta.buttonLabel}</span>
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-white/12 px-8 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/22 active:scale-[0.97] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </RevealFromBottom>
      </div>
    </section>
  );
}
