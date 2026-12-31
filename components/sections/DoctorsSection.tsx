import {
  RevealFromLeft,
  RevealFromRight,
  SplitHeading,
} from "@/components/ui/MotionPrimitives";
import { DoctorsCarousel } from "@/components/sections/DoctorsCarousel";
import type { DoctorDTO } from "@/types";

export function DoctorsSection({
  doctors,
  showHeader = true,
  compact = false,
}: {
  doctors: DoctorDTO[];
  showHeader?: boolean;
  compact?: boolean;
}) {
  return (
    <section
      className={
        compact
          ? "relative overflow-hidden bg-white py-16 lg:py-20"
          : "relative overflow-hidden bg-white py-20 lg:py-32"
      }
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-brand-teal/[0.05] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-8 h-80 w-80 rounded-full bg-brand-green/[0.05] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {showHeader && (
          <div className="mb-12 flex flex-col items-start justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
            <RevealFromLeft className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.2em] text-brand-teal-deep">
                <span className="h-[2px] w-8 bg-brand-gradient" />
                Our Doctors
              </span>
              <SplitHeading
                as="h2"
                text="Dedicated Dental Specialists"
                accentWord="Specialists"
                className="mt-4 text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0e2226] sm:text-5xl lg:text-[3.2rem]"
              />
            </RevealFromLeft>

            <RevealFromRight delay={0.12} className="max-w-sm">
              <p className="text-[15px] leading-[1.7] text-brand-muted">
                Meet the clinicians guiding every diagnosis and personalised
                care plan at Smile Craft Dental Clinic.
              </p>
            </RevealFromRight>
          </div>
        )}

        <DoctorsCarousel doctors={doctors} />
      </div>
    </section>
  );
}
