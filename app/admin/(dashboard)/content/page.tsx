"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, Save, Trash2 } from "lucide-react";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { AVAILABLE_ICONS } from "@/components/ui/DynamicIcon";
import { cn } from "@/lib/utils";
import type { WebsiteSettingsDTO } from "@/types";

type TabKey =
  | "hero"
  | "about"
  | "why"
  | "cta"
  | "beforeAfter"
  | "testimonials"
  | "faqs"
  | "contact"
  | "footer"
  | "seo";

const TABS: { key: TabKey; label: string }[] = [
  { key: "hero", label: "Hero Section" },
  { key: "about", label: "About Clinic" },
  { key: "why", label: "Why Choose Us" },
  { key: "cta", label: "CTA Banner" },
  { key: "beforeAfter", label: "Before & After" },
  { key: "testimonials", label: "Testimonials" },
  { key: "faqs", label: "FAQs" },
  { key: "contact", label: "Contact & Maps" },
  { key: "footer", label: "Footer & Social" },
  { key: "seo", label: "SEO Defaults" },
];

export default function AdminContentPage() {
  const [settings, setSettings] = useState<WebsiteSettingsDTO | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>("hero");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then(async (r) => {
        const json = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(json.error || "Failed to load content.");
        return json;
      })
      .then((data) => setSettings(data.settings))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    if (!settings) return;
    setSaving(true);
    setError(null);
    setToast(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Failed to save content.");
      setSettings(json.settings);
      setToast("Website content saved and cache refreshed.");
      setTimeout(() => setToast(null), 4000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !settings) {
    return (
      <div className="flex h-64 items-center justify-center gap-2 text-sm text-brand-muted">
        <Loader2 className="h-4 w-4 animate-spin text-brand-teal" />
        <span>Loading content editor...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-[-0.025em] text-foreground">
            Website Content
          </h1>
          <p className="mt-1 text-sm text-brand-muted">
            Edit homepage sections, contact details, Google Maps embed, social
            links, and SEO defaults.
          </p>
        </div>
        <button
          type="button"
          disabled={saving}
          onClick={handleSave}
          className="bg-brand-gradient inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-sm disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          <span>Save Changes</span>
        </button>
      </div>

      {toast && (
        <div className="flex items-center gap-2 rounded-xl border border-[#cde5a6] bg-brand-green-soft px-4 py-3 text-xs font-semibold text-brand-green-deep">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
          {error}
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setActiveTab(t.key)}
            className={cn(
              "rounded-full px-4 py-2 text-xs font-semibold transition-all",
              activeTab === t.key
                ? "bg-brand-gradient text-white shadow-sm"
                : "border border-[#dce9ec] bg-white text-brand-charcoal hover:bg-brand-teal-soft"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-[#dfecef] bg-white p-6 shadow-card sm:p-8 space-y-5">
        {activeTab === "hero" && (
          <>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                Eyebrow Label
              </label>
              <input
                type="text"
                value={settings.hero.eyebrow}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    hero: { ...settings.hero, eyebrow: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                Headline
              </label>
              <input
                type="text"
                value={settings.hero.headline}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    hero: { ...settings.hero, headline: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                Supporting Text
              </label>
              <textarea
                rows={3}
                value={settings.hero.subheadline}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    hero: { ...settings.hero, subheadline: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                  Primary Button Label
                </label>
                <input
                  type="text"
                  value={settings.hero.primaryCtaLabel}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      hero: { ...settings.hero, primaryCtaLabel: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                  Secondary Button Label
                </label>
                <input
                  type="text"
                  value={settings.hero.secondaryCtaLabel}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      hero: {
                        ...settings.hero,
                        secondaryCtaLabel: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
                />
              </div>
            </div>
            <ImageUploadField
              label="Hero Image"
              folder="smile-craft/site"
              imageUrl={settings.hero.imageUrl}
              onChange={({ imageUrl }) =>
                setSettings({
                  ...settings,
                  hero: {
                    ...settings.hero,
                    imageUrl: imageUrl || "/images/hero-clinic.jpg",
                  },
                })
              }
            />
          </>
        )}

        {activeTab === "about" && (
          <>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                Headline
              </label>
              <input
                type="text"
                value={settings.about.headline}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    about: { ...settings.about, headline: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                Primary Description
              </label>
              <textarea
                rows={4}
                value={settings.about.description}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    about: { ...settings.about, description: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                Secondary Description
              </label>
              <textarea
                rows={3}
                value={settings.about.secondaryDescription}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    about: {
                      ...settings.about,
                      secondaryDescription: e.target.value,
                    },
                  })
                }
                className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
              />
            </div>
            <ImageUploadField
              label="About Section Image"
              folder="smile-craft/site"
              imageUrl={settings.about.imageUrl}
              onChange={({ imageUrl }) =>
                setSettings({
                  ...settings,
                  about: {
                    ...settings.about,
                    imageUrl: imageUrl || "/images/about-lounge.jpg",
                  },
                })
              }
            />
          </>
        )}

        {activeTab === "why" && (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                  Section Headline
                </label>
                <input
                  type="text"
                  value={settings.whyChooseUs.headline}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      whyChooseUs: {
                        ...settings.whyChooseUs,
                        headline: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                  Subheadline
                </label>
                <input
                  type="text"
                  value={settings.whyChooseUs.subheadline}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      whyChooseUs: {
                        ...settings.whyChooseUs,
                        subheadline: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
                />
              </div>
            </div>
            <div className="space-y-3 pt-2">
              {settings.whyChooseUs.items.map((item, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[#e3eef0] bg-surface/60 p-4 space-y-2"
                >
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    <select
                      value={item.icon}
                      onChange={(e) => {
                        const next = [...settings.whyChooseUs.items];
                        next[i] = { ...item, icon: e.target.value };
                        setSettings({
                          ...settings,
                          whyChooseUs: { ...settings.whyChooseUs, items: next },
                        });
                      }}
                      className="rounded-lg border border-[#d6e5e8] bg-white px-3 py-2 text-xs"
                    >
                      {AVAILABLE_ICONS.map((ic) => (
                        <option key={ic} value={ic}>
                          {ic}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const next = [...settings.whyChooseUs.items];
                        next[i] = { ...item, title: e.target.value };
                        setSettings({
                          ...settings,
                          whyChooseUs: { ...settings.whyChooseUs, items: next },
                        });
                      }}
                      className="sm:col-span-2 rounded-lg border border-[#d6e5e8] bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="flex gap-2">
                    <textarea
                      rows={2}
                      value={item.description}
                      onChange={(e) => {
                        const next = [...settings.whyChooseUs.items];
                        next[i] = { ...item, description: e.target.value };
                        setSettings({
                          ...settings,
                          whyChooseUs: { ...settings.whyChooseUs, items: next },
                        });
                      }}
                      className="flex-1 rounded-lg border border-[#d6e5e8] bg-white px-3 py-2 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setSettings({
                          ...settings,
                          whyChooseUs: {
                            ...settings.whyChooseUs,
                            items: settings.whyChooseUs.items.filter(
                              (_, j) => j !== i
                            ),
                          },
                        })
                      }
                      className="rounded-lg border border-red-200 bg-white px-2.5 text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  setSettings({
                    ...settings,
                    whyChooseUs: {
                      ...settings.whyChooseUs,
                      items: [
                        ...settings.whyChooseUs.items,
                        {
                          icon: "HeartHandshake",
                          title: "New Highlight",
                          description: "Describe this patient benefit.",
                        },
                      ],
                    },
                  })
                }
                className="text-xs font-semibold text-brand-teal-deep"
              >
                + Add Reason
              </button>
            </div>
          </>
        )}

        {activeTab === "cta" && (
          <>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                CTA Headline
              </label>
              <input
                type="text"
                value={settings.cta.headline}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    cta: { ...settings.cta, headline: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                CTA Description
              </label>
              <textarea
                rows={2}
                value={settings.cta.description}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    cta: { ...settings.cta, description: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                Button Label
              </label>
              <input
                type="text"
                value={settings.cta.buttonLabel}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    cta: { ...settings.cta, buttonLabel: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
              />
            </div>
          </>
        )}

        {activeTab === "contact" && (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                  Contact Number
                </label>
                <input
                  type="text"
                  value={settings.phone}
                  onChange={(e) =>
                    setSettings({ ...settings, phone: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                  WhatsApp Number (with country code)
                </label>
                <input
                  type="text"
                  value={settings.whatsappNumber}
                  onChange={(e) =>
                    setSettings({ ...settings, whatsappNumber: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                  Clinic Email
                </label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) =>
                    setSettings({ ...settings, email: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                Full Address
              </label>
              <input
                type="text"
                value={settings.fullAddress}
                onChange={(e) =>
                  setSettings({ ...settings, fullAddress: e.target.value })
                }
                className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                Google Business Profile URL
              </label>
              <input
                type="url"
                value={settings.googleBusinessUrl}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    googleBusinessUrl: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                Google Maps Embed URL
              </label>
              <input
                type="url"
                value={settings.googleMapsEmbedUrl}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    googleMapsEmbedUrl: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 font-mono text-xs"
              />
            </div>
          </>
        )}

        {activeTab === "footer" && (
          <>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                Footer Description
              </label>
              <textarea
                rows={3}
                value={settings.footer.description}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    footer: { ...settings.footer, description: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                Copyright Text
              </label>
              <input
                type="text"
                value={settings.footer.copyrightText}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    footer: {
                      ...settings.footer,
                      copyrightText: e.target.value,
                    },
                  })
                }
                className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {(["instagram", "facebook", "youtube", "linkedin"] as const).map(
                (platform) => (
                  <div key={platform}>
                    <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                      {platform} URL
                    </label>
                    <input
                      type="url"
                      placeholder={`https://${platform}.com/...`}
                      value={settings.socialLinks[platform] || ""}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          socialLinks: {
                            ...settings.socialLinks,
                            [platform]: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
                    />
                  </div>
                )
              )}
            </div>
          </>
        )}

        {activeTab === "beforeAfter" && (
          <div className="space-y-4">
            <div className="rounded-xl border border-amber-200 bg-amber-50/75 px-4 py-3 text-xs leading-relaxed text-amber-900">
              <strong>Patient Consent Notice:</strong> Only upload genuine,
              consented Smile Craft Dental Clinic transformation photographs. If
              no active cases are listed, the Before &amp; After section stays
              automatically hidden on the website.
            </div>
            {(settings.beforeAfter ?? []).map((item, i) => (
              <div
                key={i}
                className="rounded-2xl border border-[#e3eef0] bg-surface/60 p-4 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={item.isActive}
                      onChange={(e) => {
                        const next = [...(settings.beforeAfter ?? [])];
                        next[i] = { ...item, isActive: e.target.checked };
                        setSettings({ ...settings, beforeAfter: next });
                      }}
                      className="accent-brand-teal"
                    />
                    <span>Show on website</span>
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setSettings({
                        ...settings,
                        beforeAfter: (settings.beforeAfter ?? []).filter(
                          (_, j) => j !== i
                        ),
                      })
                    }
                    className="rounded-lg border border-red-200 bg-white p-1.5 text-red-600"
                    aria-label="Remove case"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Case title"
                    value={item.title}
                    onChange={(e) => {
                      const next = [...(settings.beforeAfter ?? [])];
                      next[i] = { ...item, title: e.target.value };
                      setSettings({ ...settings, beforeAfter: next });
                    }}
                    className="rounded-xl border border-[#d6e5e8] bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Treatment (e.g. Braces & Orthodontics)"
                    value={item.treatment || ""}
                    onChange={(e) => {
                      const next = [...(settings.beforeAfter ?? [])];
                      next[i] = { ...item, treatment: e.target.value };
                      setSettings({ ...settings, beforeAfter: next });
                    }}
                    className="rounded-xl border border-[#d6e5e8] bg-white px-3 py-2 text-sm"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Optional short note..."
                  value={item.description || ""}
                  onChange={(e) => {
                    const next = [...(settings.beforeAfter ?? [])];
                    next[i] = { ...item, description: e.target.value };
                    setSettings({ ...settings, beforeAfter: next });
                  }}
                  className="w-full rounded-xl border border-[#d6e5e8] bg-white px-3 py-2 text-sm"
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <ImageUploadField
                    label="Before Image"
                    folder="smile-craft/gallery"
                    imageUrl={item.beforeImageUrl}
                    imagePublicId={item.beforeImagePublicId}
                    onChange={({ imageUrl, imagePublicId }) => {
                      const next = [...(settings.beforeAfter ?? [])];
                      next[i] = {
                        ...item,
                        beforeImageUrl: imageUrl,
                        beforeImagePublicId: imagePublicId,
                      };
                      setSettings({ ...settings, beforeAfter: next });
                    }}
                  />
                  <ImageUploadField
                    label="After Image"
                    folder="smile-craft/gallery"
                    imageUrl={item.afterImageUrl}
                    imagePublicId={item.afterImagePublicId}
                    onChange={({ imageUrl, imagePublicId }) => {
                      const next = [...(settings.beforeAfter ?? [])];
                      next[i] = {
                        ...item,
                        afterImageUrl: imageUrl,
                        afterImagePublicId: imagePublicId,
                      };
                      setSettings({ ...settings, beforeAfter: next });
                    }}
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setSettings({
                  ...settings,
                  beforeAfter: [
                    ...(settings.beforeAfter ?? []),
                    {
                      title: "",
                      treatment: "",
                      description: "",
                      beforeImageUrl: "",
                      afterImageUrl: "",
                      isActive: true,
                    },
                  ],
                })
              }
              className="text-xs font-bold text-brand-teal-deep hover:underline"
            >
              + Add Consented Case
            </button>
          </div>
        )}

        {activeTab === "testimonials" && (
          <div className="space-y-4">
            <div className="rounded-xl border border-[#d4e7ea] bg-brand-teal-soft/60 px-4 py-3 text-xs leading-relaxed text-brand-teal-dark">
              Publish only genuine, patient-approved feedback. Leave rating
              blank unless verified. When empty, the Testimonials section stays
              automatically hidden on the homepage.
            </div>
            {(settings.testimonials ?? []).map((item, i) => (
              <div
                key={i}
                className="rounded-2xl border border-[#e3eef0] bg-surface/60 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={item.isActive}
                      onChange={(e) => {
                        const next = [...(settings.testimonials ?? [])];
                        next[i] = { ...item, isActive: e.target.checked };
                        setSettings({ ...settings, testimonials: next });
                      }}
                      className="accent-brand-teal"
                    />
                    <span>Show on website</span>
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setSettings({
                        ...settings,
                        testimonials: (settings.testimonials ?? []).filter(
                          (_, j) => j !== i
                        ),
                      })
                    }
                    className="rounded-lg border border-red-200 bg-white p-1.5 text-red-600"
                    aria-label="Remove testimonial"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input
                    type="text"
                    placeholder="Patient name"
                    value={item.patientName}
                    onChange={(e) => {
                      const next = [...(settings.testimonials ?? [])];
                      next[i] = { ...item, patientName: e.target.value };
                      setSettings({ ...settings, testimonials: next });
                    }}
                    className="rounded-xl border border-[#d6e5e8] bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Treatment (optional)"
                    value={item.treatment || ""}
                    onChange={(e) => {
                      const next = [...(settings.testimonials ?? [])];
                      next[i] = { ...item, treatment: e.target.value };
                      setSettings({ ...settings, testimonials: next });
                    }}
                    className="rounded-xl border border-[#d6e5e8] bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="number"
                    min={1}
                    max={5}
                    placeholder="Verified rating (1-5)"
                    value={item.rating ?? ""}
                    onChange={(e) => {
                      const next = [...(settings.testimonials ?? [])];
                      const val = e.target.value ? Number(e.target.value) : undefined;
                      next[i] = { ...item, rating: val };
                      setSettings({ ...settings, testimonials: next });
                    }}
                    className="rounded-xl border border-[#d6e5e8] bg-white px-3 py-2 text-sm"
                  />
                </div>
                <textarea
                  rows={3}
                  placeholder="Genuine patient quote..."
                  value={item.quote}
                  onChange={(e) => {
                    const next = [...(settings.testimonials ?? [])];
                    next[i] = { ...item, quote: e.target.value };
                    setSettings({ ...settings, testimonials: next });
                  }}
                  className="w-full rounded-xl border border-[#d6e5e8] bg-white px-3 py-2 text-sm"
                />
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setSettings({
                  ...settings,
                  testimonials: [
                    ...(settings.testimonials ?? []),
                    {
                      patientName: "",
                      treatment: "",
                      quote: "",
                      isActive: true,
                    },
                  ],
                })
              }
              className="text-xs font-bold text-brand-teal-deep hover:underline"
            >
              + Add Verified Testimonial
            </button>
          </div>
        )}

        {activeTab === "faqs" && (
          <div className="space-y-4">
            <p className="text-xs text-brand-muted">
              Manage the expandable FAQ accordion shown on the homepage.
            </p>
            {(settings.faqs ?? []).map((item, i) => (
              <div
                key={i}
                className="rounded-2xl border border-[#e3eef0] bg-surface/60 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={item.isActive}
                      onChange={(e) => {
                        const next = [...(settings.faqs ?? [])];
                        next[i] = { ...item, isActive: e.target.checked };
                        setSettings({ ...settings, faqs: next });
                      }}
                      className="accent-brand-teal"
                    />
                    <span>Show on website</span>
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setSettings({
                        ...settings,
                        faqs: (settings.faqs ?? []).filter((_, j) => j !== i),
                      })
                    }
                    className="rounded-lg border border-red-200 bg-white p-1.5 text-red-600"
                    aria-label="Remove FAQ"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="Question"
                  value={item.question}
                  onChange={(e) => {
                    const next = [...(settings.faqs ?? [])];
                    next[i] = { ...item, question: e.target.value };
                    setSettings({ ...settings, faqs: next });
                  }}
                  className="w-full rounded-xl border border-[#d6e5e8] bg-white px-3 py-2 text-sm font-semibold"
                />
                <textarea
                  rows={3}
                  placeholder="Answer"
                  value={item.answer}
                  onChange={(e) => {
                    const next = [...(settings.faqs ?? [])];
                    next[i] = { ...item, answer: e.target.value };
                    setSettings({ ...settings, faqs: next });
                  }}
                  className="w-full rounded-xl border border-[#d6e5e8] bg-white px-3 py-2 text-sm"
                />
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setSettings({
                  ...settings,
                  faqs: [
                    ...(settings.faqs ?? []),
                    { question: "", answer: "", isActive: true },
                  ],
                })
              }
              className="text-xs font-bold text-brand-teal-deep hover:underline"
            >
              + Add FAQ Item
            </button>
          </div>
        )}

        {activeTab === "seo" && (
          <>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                Default Meta Title
              </label>
              <input
                type="text"
                value={settings.seo.defaultTitle}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    seo: { ...settings.seo, defaultTitle: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                Default Meta Description
              </label>
              <textarea
                rows={3}
                value={settings.seo.defaultDescription}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    seo: {
                      ...settings.seo,
                      defaultDescription: e.target.value,
                    },
                  })
                }
                className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-[0.08em]">
                Keywords (comma-separated)
              </label>
              <input
                type="text"
                value={settings.seo.keywords.join(", ")}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    seo: {
                      ...settings.seo,
                      keywords: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    },
                  })
                }
                className="w-full rounded-xl border border-[#d6e5e8] px-3 py-2.5 text-sm"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
