import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin } from "lucide-react";
import {
  ImageReveal,
  RevealFromLeft,
  RevealFromRight,
  ScrollScrubImage,
  SplitHeading,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import type { WebsiteSettingsDTO } from "@/types";

export function AboutSection({
  settings,
  showLearnMore = true,
}: {
  settings: WebsiteSettingsDTO;
  showLearnMore?: boolean;
}) {
  const { about } = settings;

  const mainAboutImg =
    about.imageUrl &&
    about.imageUrl !== "/images/about-lounge.jpg" &&
    about.imageUrl.trim().length > 0
      ? about.imageUrl
      : "/images/clinic/clinic-reception-angled.jpg";

  return (
    <section
      id="about-story"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-16 h-[26rem] w-[26rem] rounded-full bg-brand-teal/[0.045] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Giant Editorial Opening Statement Row */}
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
          <RevealFromLeft className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.2em] text-brand-teal-deep">
              <span className="h-[2px] w-8 bg-brand-gradient" />
              {about.eyebrow}
            </span>
            <SplitHeading
              as="h2"
              text={about.headline}
              accentWord="Care Precision."
              className="mt-5 text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0e2226] sm:text-5xl lg:text-[3.35rem]"
            />
          </RevealFromLeft>

          <RevealFromRight delay={0.12} className="lg:col-span-4 lg:pb-2">
            <p className="text-[15.5px] font-normal leading-[1.75] text-brand-muted">
              {about.description}
            </p>
          </RevealFromRight>
        </div>

        {/* Authentic Smile Craft Reception + Patient Lounge Layered Composition */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <RevealFromLeft className="relative lg:col-span-7">
            <ScrollScrubImage className="aspect-[16/9] w-full bg-surface shadow-[0_32px_72px_-28px_rgba(6,56,64,0.24)]">
              <Image
                src={mainAboutImg}
                alt="Actual Smile Craft Dental Clinic reception desk and illuminated brand wall"
                fill
                quality={90}
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center"
              />
            </ScrollScrubImage>

            {/* Secondary Real Clinic Lounge Inset */}
            <ImageReveal
              delay={0.18}
              className="hidden sm:block absolute -bottom-10 right-6 w-52 md:w-60 lg:-right-8 lg:w-64"
            >
              <div className="overflow-hidden rounded-[22px] border-[5px] border-white bg-white shadow-[0_24px_56px_-18px_rgba(6,56,64,0.3)]">
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[17px]">
                  <Image
                    src="/images/clinic/clinic-lounge-smile.jpg"
                    alt="Smile Craft Dental Clinic patient lounge and waiting chair"
                    fill
                    quality={88}
                    sizes="256px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </ImageReveal>

            {/* Location badge */}
            <RevealFromLeft
              delay={0.22}
              distance={28}
              className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-[#dfecef] bg-surface px-4 py-3 sm:mt-0 sm:absolute sm:left-6 sm:-bottom-5 sm:bg-white sm:shadow-soft"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green-deep">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-muted">
                  Find Us At
                </p>
                <p className="text-xs font-bold text-[#0e2226]">
                  Kulavanmukku, Kuzhalmannam
                </p>
              </div>
            </RevealFromLeft>
          </RevealFromLeft>

          {/* Right Narrative + Staggered Highlights */}
          <RevealFromRight delay={0.1} className="lg:col-span-5 lg:pl-8 space-y-8">
            {about.secondaryDescription && (
              <p className="text-[16px] font-medium leading-[1.78] text-[#283b40]">
                {about.secondaryDescription}
              </p>
            )}

            {about.highlights.length > 0 && (
              <StaggerContainer
                stagger={0.09}
                className="divide-y divide-[#e2edef] border-y border-[#e2edef]"
              >
                {about.highlights.map((item, idx) => (
                  <StaggerItem key={item} direction="right">
                    <div className="flex items-center gap-4 py-4 text-[14.5px] font-semibold text-[#182c31]">
                      <span className="text-xs font-extrabold tabular-nums text-brand-teal">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1">{item}</span>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-green-soft text-brand-green-deep">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}

            {showLearnMore && (
              <Link
                href="/about"
                className="bg-brand-gradient bg-brand-gradient-hover shadow-brand-glow group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            )}
          </RevealFromRight>
        </div>
      </div>
    </section>
  );
}
