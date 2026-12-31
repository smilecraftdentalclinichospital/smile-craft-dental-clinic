import Image from "next/image";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import {
  ParallaxFrame,
  RevealFromLeft,
  RevealFromRight,
  SplitHeading,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import type { WebsiteSettingsDTO } from "@/types";

export function WhyChooseUsSection({
  settings,
}: {
  settings: WebsiteSettingsDTO;
}) {
  const { whyChooseUs } = settings;

  return (
    <section className="relative overflow-hidden py-20 text-white lg:py-32">
      {/* High-Resolution Dental Clinic Background Image with subtle parallax */}
      <ParallaxFrame
        offset={26}
        className="pointer-events-none absolute -inset-y-14 inset-x-0"
      >
        <Image
          src="/images/editorial/why-choose-bg.jpg"
          alt="Modern calm dental treatment suite interior"
          fill
          sizes="100vw"
          className="object-cover object-[center_45%] sm:object-center"
        />
      </ParallaxFrame>

      {/* Brand-aligned clinical teal & subtle green scrim for crisp legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#04363e]/92 via-[#06525d]/86 to-[#0a4e46]/84"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-brand-green/18 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Storytelling Heading (enters from Left) */}
          <RevealFromLeft className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-6">
            <span className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#b4f26e]">
              <span className="h-[2px] w-8 bg-[#8bd135]" />
              {whyChooseUs.eyebrow}
            </span>

            <SplitHeading
              as="h2"
              text={whyChooseUs.headline}
              accentWord="Comfort."
              accentClassName="text-[#b4f26e]"
              className="text-[2rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.1rem]"
            />

            <p className="max-w-md text-[15.5px] leading-[1.74] text-white/86">
              {whyChooseUs.subheadline}
            </p>
          </RevealFromLeft>

          {/* Right Translucent Pillar Cards (enter from Right with stagger) */}
          <RevealFromRight delay={0.08} className="lg:col-span-7">
            <StaggerContainer
              stagger={0.09}
              className="divide-y divide-white/18 rounded-[28px] border border-white/18 bg-[#042f36]/55 px-5 py-2 backdrop-blur-md shadow-[0_28px_60px_-24px_rgba(2,22,26,0.55)] sm:px-8"
            >
              {whyChooseUs.items.map((item, idx) => (
                <StaggerItem key={item.title} direction="right">
                  <div className="group flex flex-col gap-4 py-6 sm:flex-row sm:items-start sm:gap-6">
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="text-sm font-extrabold tabular-nums tracking-wider text-[#b4f26e]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/14 text-[#b4f26e] ring-1 ring-white/20 transition-all duration-300 group-hover:bg-[#8bd135] group-hover:text-[#04363e]">
                        <DynamicIcon name={item.icon} className="h-5 w-5" />
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-lg sm:text-xl font-bold tracking-[-0.015em] text-white">
                        {item.title}
                      </h3>
                      <p className="text-[14.5px] leading-[1.7] text-white/82">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </RevealFromRight>
        </div>
      </div>
    </section>
  );
}
