import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IWebsiteSettings extends Document {
  key: string;
  businessName: string;
  tagline: string;
  addressLines: string[];
  fullAddress: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  workingHours: { days: string; hours: string }[];
  googleBusinessUrl: string;
  googleMapsEmbedUrl: string;
  socialLinks: {
    instagram?: string;
    facebook?: string;
    youtube?: string;
    linkedin?: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    imageUrl: string;
    trustIndicators: string[];
  };
  about: {
    eyebrow: string;
    headline: string;
    description: string;
    secondaryDescription: string;
    highlights: string[];
    imageUrl: string;
  };
  whyChooseUs: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    items: { icon: string; title: string; description: string }[];
  };
  cta: {
    headline: string;
    description: string;
    buttonLabel: string;
  };
  footer: {
    description: string;
    copyrightText: string;
  };
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    keywords: string[];
  };
  appointmentSlots: {
    weekday: string[];
    sunday: string[];
    slotDurationLabel: string;
  };
  notifications: {
    clinicEmailNotifications: boolean;
    patientEmailNotifications: boolean;
    whatsappNotifications: boolean;
  };
  beforeAfter: {
    title: string;
    treatment?: string;
    description?: string;
    beforeImageUrl: string;
    afterImageUrl: string;
    beforeImagePublicId?: string;
    afterImagePublicId?: string;
    isActive: boolean;
  }[];
  testimonials: {
    patientName: string;
    treatment?: string;
    quote: string;
    rating?: number;
    isActive: boolean;
  }[];
  faqs: {
    question: string;
    answer: string;
    isActive: boolean;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const WebsiteSettingsSchema = new Schema<IWebsiteSettings>(
  {
    key: { type: String, required: true, unique: true, default: "default" },
    businessName: { type: String, required: true, trim: true },
    tagline: { type: String, trim: true, default: "" },
    addressLines: { type: [String], default: [] },
    fullAddress: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    whatsappNumber: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    workingHours: {
      type: [
        {
          days: { type: String, required: true },
          hours: { type: String, required: true },
        },
      ],
      default: [],
    },
    googleBusinessUrl: { type: String, trim: true, default: "" },
    googleMapsEmbedUrl: { type: String, trim: true, default: "" },
    socialLinks: {
      instagram: { type: String, trim: true, default: "" },
      facebook: { type: String, trim: true, default: "" },
      youtube: { type: String, trim: true, default: "" },
      linkedin: { type: String, trim: true, default: "" },
    },
    hero: {
      eyebrow: { type: String, trim: true, default: "" },
      headline: { type: String, required: true, trim: true },
      subheadline: { type: String, required: true, trim: true },
      primaryCtaLabel: { type: String, trim: true, default: "Book an Appointment" },
      secondaryCtaLabel: { type: String, trim: true, default: "Explore Our Treatments" },
      imageUrl: { type: String, trim: true, default: "/images/hero-clinic.jpg" },
      trustIndicators: { type: [String], default: [] },
    },
    about: {
      eyebrow: { type: String, trim: true, default: "About Our Clinic" },
      headline: { type: String, required: true, trim: true },
      description: { type: String, required: true, trim: true },
      secondaryDescription: { type: String, trim: true, default: "" },
      highlights: { type: [String], default: [] },
      imageUrl: { type: String, trim: true, default: "/images/about-lounge.jpg" },
    },
    whyChooseUs: {
      eyebrow: { type: String, trim: true, default: "Why Choose Us" },
      headline: { type: String, required: true, trim: true },
      subheadline: { type: String, trim: true, default: "" },
      items: {
        type: [
          {
            icon: { type: String, required: true },
            title: { type: String, required: true },
            description: { type: String, required: true },
          },
        ],
        default: [],
      },
    },
    cta: {
      headline: { type: String, required: true, trim: true },
      description: { type: String, required: true, trim: true },
      buttonLabel: { type: String, trim: true, default: "Book Your Appointment" },
    },
    footer: {
      description: { type: String, trim: true, default: "" },
      copyrightText: { type: String, trim: true, default: "" },
    },
    seo: {
      defaultTitle: { type: String, trim: true, default: "" },
      defaultDescription: { type: String, trim: true, default: "" },
      keywords: { type: [String], default: [] },
    },
    appointmentSlots: {
      weekday: { type: [String], default: [] },
      sunday: { type: [String], default: [] },
      slotDurationLabel: { type: String, trim: true, default: "" },
    },
    notifications: {
      clinicEmailNotifications: { type: Boolean, default: true },
      patientEmailNotifications: { type: Boolean, default: true },
      whatsappNotifications: { type: Boolean, default: true },
    },
    beforeAfter: {
      type: [
        {
          title: { type: String, required: true, trim: true },
          treatment: { type: String, trim: true, default: "" },
          description: { type: String, trim: true, default: "" },
          beforeImageUrl: { type: String, required: true, trim: true },
          afterImageUrl: { type: String, required: true, trim: true },
          beforeImagePublicId: { type: String, trim: true, default: "" },
          afterImagePublicId: { type: String, trim: true, default: "" },
          isActive: { type: Boolean, default: true },
        },
      ],
      default: [],
    },
    testimonials: {
      type: [
        {
          patientName: { type: String, required: true, trim: true },
          treatment: { type: String, trim: true, default: "" },
          quote: { type: String, required: true, trim: true },
          rating: { type: Number, min: 1, max: 5 },
          isActive: { type: Boolean, default: true },
        },
      ],
      default: [],
    },
    faqs: {
      type: [
        {
          question: { type: String, required: true, trim: true },
          answer: { type: String, required: true, trim: true },
          isActive: { type: Boolean, default: true },
        },
      ],
      default: [],
    },
  },
  { timestamps: true }
);

export const WebsiteSettings: Model<IWebsiteSettings> =
  mongoose.models.WebsiteSettings ||
  mongoose.model<IWebsiteSettings>("WebsiteSettings", WebsiteSettingsSchema);
