const EDITORIAL_TREATMENT_IMAGES: Record<string, string> = {
  "general-dentistry": "/images/editorial/treatment-general.jpg",
  "root-canal-treatment": "/images/editorial/treatment-endo.jpg",
  "dental-implants": "/images/editorial/treatment-implant.jpg",
  "teeth-whitening": "/images/editorial/treatment-whitening.jpg",
  "braces-and-orthodontics": "/images/editorial/treatment-ortho.jpg",
  "tooth-extraction": "/images/editorial/treatment-wellness.jpg",
  "cosmetic-dentistry": "/images/editorial/smile-portrait.jpg",
  "pediatric-dentistry": "/images/editorial/treatment-pediatric.jpg",
  "gum-treatment": "/images/editorial/treatment-wellness.jpg",
};

export function getTreatmentDisplayImage(
  slug: string,
  customUrl?: string
): string {
  if (customUrl && customUrl.trim().length > 0) {
    return customUrl;
  }
  return (
    EDITORIAL_TREATMENT_IMAGES[slug] || "/images/editorial/treatment-general.jpg"
  );
}
