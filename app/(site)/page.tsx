import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TreatmentsShowcase } from "@/components/sections/TreatmentsShowcase";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { DoctorsSection } from "@/components/sections/DoctorsSection";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSlider";
import { AppointmentCtaSection } from "@/components/sections/AppointmentCtaSection";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactLocationSection } from "@/components/sections/ContactLocationSection";
import { FadeInView, SplitHeading } from "@/components/ui/MotionPrimitives";
import {
  getPublicDoctors,
  getPublicGallery,
  getPublicSettings,
  getPublicTreatments,
} from "@/lib/data";

export default async function HomePage() {
  const [settings, treatments, doctors, gallery] = await Promise.all([
    getPublicSettings(),
    getPublicTreatments(),
    getPublicDoctors(),
    getPublicGallery(),
  ]);

  return (
    <>
      <HeroSection settings={settings} treatments={treatments} />
      <AboutSection settings={settings} showLearnMore />
      <TreatmentsShowcase treatments={treatments} />
      <AppointmentCtaSection settings={settings} variant="inline" />
      <WhyChooseUsSection settings={settings} />
      <DoctorsSection doctors={doctors} />
      <BeforeAfterSection cases={settings.beforeAfter ?? []} />
      <AppointmentCtaSection settings={settings} variant="banner" />

      {/* Clinic Gallery Preview */}
      <section className="border-t border-[#e3eef0] bg-[#f7fbfb] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <FadeInView className="mb-10 sm:mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.2em] text-brand-teal-deep">
                <span className="h-[2px] w-8 bg-brand-gradient" />
                Clinic Gallery
              </span>
              <SplitHeading
                as="h2"
                text="Inside Smile Craft Dental Clinic"
                accentWord="Smile Craft"
                className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-[#0e2226] sm:text-4xl lg:text-[2.75rem]"
              />
            </div>
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-brand-teal-dark hover:text-brand-green-deep transition-colors"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </FadeInView>

          <GalleryGrid items={gallery} previewLimit={6} showFilters={false} />
        </div>
      </section>

      <TestimonialsSection testimonials={settings.testimonials ?? []} />
      <FaqSection faqs={settings.faqs ?? []} settings={settings} />
      <ContactLocationSection settings={settings} />
    </>
  );
}
