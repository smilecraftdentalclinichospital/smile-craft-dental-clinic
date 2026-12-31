"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, MessageCircle, Minus, Phone, Plus } from "lucide-react";
import {
  RevealFromLeft,
  RevealFromRight,
} from "@/components/ui/MotionPrimitives";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import type { SiteFaqItem, WebsiteSettingsDTO } from "@/types";

export function FaqSection({
  faqs,
  settings,
}: {
  faqs: SiteFaqItem[];
  settings: WebsiteSettingsDTO;
}) {
  const active = faqs.filter(
    (f) => f.isActive && f.question.trim() && f.answer.trim()
  );
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (active.length === 0) return null;

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Hello Smile Craft Dental Clinic, I have a question regarding dental care or appointments."
  );

  return (
    <section className="border-t border-[#e3eef0] bg-surface/65 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Intro */}
          <RevealFromLeft className="lg:col-span-4 space-y-5 lg:sticky lg:top-28 lg:self-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d6e8b5] bg-brand-green-soft px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-green-deep">
              Common Questions
            </span>
            <h2 className="text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-foreground sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="text-[15px] leading-relaxed text-brand-muted">
              Clear answers about visiting Smile Craft Dental Clinic, booking
              your consultation, and our clinic schedule.
            </p>

            <div className="rounded-[24px] border border-[#dcebed] bg-white p-5 shadow-card space-y-3">
              <p className="text-sm font-bold text-foreground">
                Have another question?
              </p>
              <p className="text-xs leading-relaxed text-brand-muted">
                Speak directly with our clinic desk in Kulavanmukku,
                Kuzhalmannam.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={`tel:${settings.phone}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#cde3e6] bg-surface px-4 py-2 text-xs font-bold text-brand-teal-dark hover:bg-brand-teal-soft transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-brand-teal" />
                  <span>{settings.phone}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-green-soft px-4 py-2 text-xs font-bold text-brand-green-deep hover:bg-[#e5f2d0] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
              <Link
                href="/book-appointment"
                className="bg-brand-gradient inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold text-white shadow-sm"
              >
                <CalendarCheck className="h-3.5 w-3.5" />
                <span>Book a Consultation</span>
              </Link>
            </div>
          </RevealFromLeft>

          {/* Right Expandable Accordion */}
          <RevealFromRight delay={0.08} className="lg:col-span-8 space-y-3.5">
            {active.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={`${faq.question}-${idx}`}
                  className={cn(
                    "overflow-hidden rounded-[22px] border bg-white transition-all duration-200",
                    isOpen
                      ? "border-brand-teal/45 shadow-soft"
                      : "border-[#dfecef] shadow-card hover:border-brand-teal/30"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
                  >
                    <span className="text-[15px] font-bold leading-snug text-foreground sm:text-[16px]">
                      {faq.question}
                    </span>
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-200",
                        isOpen
                          ? "bg-brand-gradient text-white"
                          : "bg-brand-teal-soft text-brand-teal-deep"
                      )}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.28,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-[#edf4f5] px-5 pb-6 pt-4 text-[14.5px] leading-[1.72] text-brand-muted sm:px-7">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </RevealFromRight>
        </div>
      </div>
    </section>
  );
}
