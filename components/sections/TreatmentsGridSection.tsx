import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeInView } from "@/components/ui/MotionPrimitives";
import { getTreatmentDisplayImage } from "@/lib/treatment-media";
import type { TreatmentDTO } from "@/types";

/** Photographic editorial grid for the dedicated /treatments page */
export function TreatmentsGridSection({
  treatments,
  showHeader = true,
}: {
  treatments: TreatmentDTO[];
  showHeader?: boolean;
}) {
  return (
    <section className="border-y border-[#e3eef0] bg-[#f8fbfb] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {showHeader && (
          <FadeInView className="mx-auto mb-14 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.2em] text-brand-teal-deep">
              Treatments &amp; Services
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
              Comprehensive Dental Care
            </h2>
          </FadeInView>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((treatment, idx) => (
            <FadeInView key={treatment._id || treatment.slug} delay={idx * 0.04}>
              <Link
                href={`/treatments/${treatment.slug}`}
                className="group relative flex h-[400px] flex-col justify-end overflow-hidden rounded-[26px] bg-[#06363d] shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_56px_-22px_rgba(6,56,64,0.34)]"
              >
                <Image
                  src={getTreatmentDisplayImage(
                    treatment.slug,
                    treatment.imageUrl
                  )}
                  alt={treatment.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#05292f]/92 via-[#05292f]/35 to-transparent"
                />
                <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold tabular-nums text-brand-teal-dark backdrop-blur-sm">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="relative p-6 text-white">
                  <h3 className="text-2xl font-extrabold tracking-[-0.02em]">
                    {treatment.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-white/85 line-clamp-2">
                    {treatment.shortDescription}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-3.5 text-xs font-bold uppercase tracking-[0.14em]">
                    <span>Explore Treatment</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-colors group-hover:bg-[#8bd135] group-hover:text-[#05363d]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
