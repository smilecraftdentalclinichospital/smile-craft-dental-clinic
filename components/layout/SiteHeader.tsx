"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  ChevronDown,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { ScrollProgressBar } from "@/components/ui/MotionPrimitives";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import type { TreatmentDTO } from "@/types";

interface SiteHeaderProps {
  treatments: Pick<TreatmentDTO, "title" | "slug" | "icon">[];
  phone: string;
  whatsappNumber: string;
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/treatments", label: "Treatments", hasDropdown: true },
  { href: "/doctors", label: "Our Doctors" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({
  treatments,
  phone,
  whatsappNumber,
}: SiteHeaderProps) {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Lock body scroll when fullscreen mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  // Close menus automatically when route changes
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMobileOpen(false);
    setDropdownOpen(false);
  }

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const whatsappUrl = buildWhatsAppUrl(
    whatsappNumber,
    "Hello Smile Craft Dental Clinic, I would like to enquire about an appointment."
  );

  return (
    <>
      <ScrollProgressBar />

      {/* Slim desktop clinic info bar */}
      <div className="hidden lg:block border-b border-[#e5f0f2] bg-[#f4fafa] text-[12px] text-brand-muted">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-8">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 font-medium text-brand-charcoal">
              <MapPin className="h-3.5 w-3.5 text-brand-teal" />
              <span>Kulavanmukku, Kuzhalmannam, Palakkad</span>
            </span>
            <span className="h-3 w-px bg-[#cfe1e4]" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Clock className="h-3.5 w-3.5 text-brand-green" />
              <span>Mon–Sat: 9:30 AM – 7:00 PM · Sun: 10:00 AM – 2:00 PM</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-brand-green-deep hover:underline"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
            <span className="h-3 w-px bg-[#cfe1e4]" aria-hidden="true" />
            <a
              href={`tel:${phone}`}
              className="inline-flex items-center gap-1.5 font-bold text-brand-teal-dark hover:text-brand-teal"
            >
              <Phone className="h-3.5 w-3.5 text-brand-teal" />
              <span>{phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-xl border-b border-[#d8e8eb] shadow-[0_10px_36px_-18px_rgba(8,82,92,0.22)]"
            : "bg-white/92 backdrop-blur-md border-b border-[#edf4f5]"
        )}
      >
        <div className="mx-auto flex h-[68px] lg:h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center focus-visible:rounded-lg"
            aria-label="Smile Craft Dental Clinic Home"
          >
            <span className="hidden sm:inline-flex">
              <BrandLogo variant="horizontal" size="md" priority />
            </span>
            <span className="inline-flex sm:hidden">
              <BrandLogo variant="horizontal" size="sm" priority />
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((v) => !v)}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-4 py-2 text-[14px] font-semibold tracking-[-0.01em] transition-all",
                      isActive(link.href)
                        ? "text-brand-teal-dark bg-brand-teal-soft"
                        : "text-brand-charcoal hover:text-brand-teal-dark hover:bg-[#f2f8f9]"
                    )}
                  >
                    {link.label}
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        dropdownOpen && "rotate-180"
                      )}
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        role="menu"
                        className="absolute left-1/2 top-full z-50 w-[640px] -translate-x-1/2 pt-3"
                      >
                        <div className="grid grid-cols-12 overflow-hidden rounded-[26px] border border-[#d7e8eb] bg-white shadow-[0_32px_72px_-24px_rgba(8,82,92,0.28)]">
                          <div className="col-span-8 p-4">
                            <div className="mb-2.5 flex items-center justify-between border-b border-[#edf4f5] px-2.5 pb-2.5">
                              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-teal-deep">
                                Our Treatments
                              </span>
                              <Link
                                href="/treatments"
                                className="inline-flex items-center gap-1 text-xs font-bold text-brand-teal-dark hover:text-brand-green-deep transition-colors"
                              >
                                View all <ArrowRight className="h-3 w-3" />
                              </Link>
                            </div>
                            <div className="grid grid-cols-2 gap-1">
                              {treatments.map((t) => (
                                <Link
                                  key={t.slug}
                                  href={`/treatments/${t.slug}`}
                                  role="menuitem"
                                  className="group flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-semibold text-brand-charcoal transition-colors hover:bg-brand-teal-soft/80 hover:text-brand-teal-dark"
                                >
                                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#f0f7f8] text-brand-teal-deep transition-colors group-hover:bg-white group-hover:text-brand-green-deep">
                                    <DynamicIcon
                                      name={t.icon}
                                      className="h-3.5 w-3.5"
                                    />
                                  </span>
                                  <span className="truncate">{t.title}</span>
                                </Link>
                              ))}
                            </div>
                          </div>

                          <div className="bg-brand-gradient col-span-4 flex flex-col justify-between p-5 text-white">
                            <div>
                              <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/80">
                                Consultation
                              </p>
                              <p className="mt-2 text-sm font-bold leading-snug">
                                Not sure which treatment suits your smile?
                              </p>
                              <p className="mt-1.5 text-[12px] leading-relaxed text-white/85">
                                Request an unhurried evaluation with our dental
                                specialists.
                              </p>
                            </div>
                            <Link
                              href="/book-appointment"
                              className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-brand-teal-dark shadow-sm transition-transform hover:-translate-y-0.5"
                            >
                              <span>Book Visit</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-[14px] font-semibold tracking-[-0.01em] transition-all",
                    isActive(link.href)
                      ? "text-brand-teal-dark bg-brand-teal-soft"
                      : "text-brand-charcoal hover:text-brand-teal-dark hover:bg-[#f2f8f9]"
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-2.5">
            <Link
              href="/book-appointment"
              className="bg-brand-gradient bg-brand-gradient-hover shadow-brand-glow inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-bold text-white transition-all hover:-translate-y-0.5 active:scale-[0.97]"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>Book Appointment</span>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/book-appointment"
              className="bg-brand-gradient hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white"
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              <span>Book</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d6e7ea] bg-surface text-brand-teal-dark transition-colors hover:bg-brand-teal-soft"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Slide-In Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden"
          >
            <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-[#e5f0f2] px-4 sm:px-6">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                aria-label="Smile Craft Dental Clinic Home"
              >
                <BrandLogo variant="horizontal" size="sm" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d6e7ea] bg-surface text-brand-teal-dark"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-6">
              <div className="space-y-1.5">
                {NAV_LINKS.map((link, idx) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.28 }}
                  >
                    {link.hasDropdown ? (
                      <div>
                        <button
                          type="button"
                          onClick={() => setMobileTreatmentsOpen((v) => !v)}
                          className={cn(
                            "flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-bold tracking-[-0.015em] transition-colors",
                            isActive(link.href)
                              ? "bg-brand-teal-soft text-brand-teal-dark"
                              : "text-foreground hover:bg-surface"
                          )}
                        >
                          <span>{link.label}</span>
                          <ChevronDown
                            className={cn(
                              "h-5 w-5 transition-transform",
                              mobileTreatmentsOpen && "rotate-180"
                            )}
                          />
                        </button>
                        <AnimatePresence>
                          {mobileTreatmentsOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="ml-4 mt-1 space-y-0.5 border-l-2 border-brand-teal-soft pl-3 pb-2">
                                <Link
                                  href="/treatments"
                                  className="block rounded-xl px-3 py-2.5 text-sm font-bold text-brand-teal-deep"
                                >
                                  View All Treatments →
                                </Link>
                                {treatments.map((t) => (
                                  <Link
                                    key={t.slug}
                                    href={`/treatments/${t.slug}`}
                                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-brand-charcoal hover:bg-surface"
                                  >
                                    <DynamicIcon
                                      name={t.icon}
                                      className="h-4 w-4 text-brand-teal"
                                    />
                                    <span>{t.title}</span>
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        href={link.href}
                        className={cn(
                          "block rounded-2xl px-4 py-3.5 text-lg font-bold tracking-[-0.015em] transition-colors",
                          isActive(link.href)
                            ? "bg-brand-teal-soft text-brand-teal-dark"
                            : "text-foreground hover:bg-surface"
                        )}
                      >
                        {link.label}
                      </Link>
                    )}
                  </motion.div>
                ))}
              </div>

              <div className="mt-7 rounded-2xl border border-[#dfecef] bg-surface p-4 text-xs text-brand-muted space-y-2">
                <p className="font-bold uppercase tracking-[0.14em] text-brand-teal-deep">
                  Clinic Hours
                </p>
                <p className="flex justify-between font-medium text-brand-charcoal">
                  <span>Monday – Saturday</span>
                  <span>9:30 AM – 7:00 PM</span>
                </p>
                <p className="flex justify-between font-medium text-brand-charcoal">
                  <span>Sunday</span>
                  <span>10:00 AM – 2:00 PM</span>
                </p>
              </div>
            </nav>

            <div className="shrink-0 space-y-2.5 border-t border-[#e5f0f2] bg-surface/60 p-5">
              <Link
                href="/book-appointment"
                className="bg-brand-gradient shadow-brand-glow flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Book an Appointment</span>
              </Link>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${phone}`}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#d2e5e8] bg-white px-4 py-3 text-xs font-bold text-brand-teal-dark"
                >
                  <Phone className="h-4 w-4 text-brand-teal" />
                  <span>{phone}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-brand-green-soft px-4 py-3 text-xs font-bold text-brand-green-deep"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
