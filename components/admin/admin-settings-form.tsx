"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { LoaderCircle, Upload } from "lucide-react";
import { saveSiteSettingsAction } from "@/lib/actions/site-settings";
import { getImageObjectPosition } from "@/lib/common";
import { siteImageFields, type SiteImageField } from "@/lib/site-image-fields";
import type { SiteSettings } from "@/types/content";
import type { ProductImage } from "@/types/commerce";

type AdminSettingsFormProps = {
  initialSettings: SiteSettings;
  persistenceEnabled: boolean;
  s3Enabled: boolean;
};

function normalizeImage(image: ProductImage | undefined, fallbackAlt: string) {
  return {
    src: image?.src ?? "",
    alt: image?.alt ?? fallbackAlt,
    width: image?.width,
    height: image?.height,
    positionX: image?.positionX ?? 50,
    positionY: image?.positionY ?? 50,
  } satisfies ProductImage;
}

function HeroPreview({
  image,
  label,
  aspectClass,
}: {
  image: ProductImage;
  label: string;
  aspectClass: string;
}) {
  return (
    <div className="space-y-2">
      <p className="text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">{label}</p>
      <div className={`relative overflow-hidden rounded-[0.3rem] bg-paper-soft ${aspectClass}`}>
        {image.src ? (
          <Image
            alt={image.alt}
            className="object-cover"
            fill
            sizes="(max-width: 1024px) 100vw, 20vw"
            src={image.src}
            style={{ objectPosition: getImageObjectPosition(image) }}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs uppercase tracking-[0.18em] text-ink-muted">
            No image
          </div>
        )}
      </div>
    </div>
  );
}

export function AdminSettingsForm({
  initialSettings,
  persistenceEnabled,
  s3Enabled,
}: AdminSettingsFormProps) {
  const [settings, setSettings] = useState(initialSettings);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [uploadingField, setUploadingField] = useState<SiteImageField | null>(null);
  const [selectedImageKey, setSelectedImageKey] = useState<SiteImageField>("homeHeroImage");

  function updateHeroField(key: SiteImageField, image: ProductImage) {
    setSettings((current) => ({
      ...current,
      [key]: image,
    }));
  }

  async function uploadHeroImage(key: SiteImageField, folder: string, file: File) {
    setUploadingField(key);
    setError(null);

    try {
      const body = new FormData();
      body.append("file", file);
      body.append("folder", folder);

      const response = await fetch("/api/admin/uploads", {
        method: "POST",
        body,
      });
      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
        url?: string;
        width?: number;
        height?: number;
      };

      if (!response.ok || !result.ok || !result.url) {
        throw new Error(result.error ?? "Upload failed.");
      }

      updateHeroField(key, {
        src: result.url,
        alt: siteImageFields.find((item) => item.key === key)?.label ?? key,
        width: result.width,
        height: result.height,
        positionX: 50,
        positionY: 50,
      });
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Upload failed.");
    } finally {
      setUploadingField(null);
    }
  }

  function save() {
    startTransition(async () => {
      const result = await saveSiteSettingsAction(settings);

      if (!result.ok || !result.settings) {
        setError(result.error ?? "Unable to save settings.");
        return;
      }

      setSettings(result.settings);
      setMessage("Settings saved.");
      setError(null);
    });
  }

  return (
    <div className="space-y-6">
      {!persistenceEnabled ? (
        <div className="rounded-[0.35rem] border border-brand/20 bg-brand/5 px-4 py-3 text-sm text-ink-muted">
          Settings are using defaults until <code>MONGODB_URI</code> is available.
        </div>
      ) : null}
      {!s3Enabled ? (
        <div className="rounded-[0.35rem] border border-outline-soft/35 bg-paper-soft px-4 py-3 text-sm text-ink-muted">
          Hero image uploads need S3 configured. Manual URLs still work.
        </div>
      ) : null}
      {message ? (
        <div className="rounded-[0.35rem] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {message}
        </div>
      ) : null}
      {error ? (
        <div className="rounded-[0.35rem] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {(() => {
        const selectedField =
          siteImageFields.find((field) => field.key === selectedImageKey) ?? siteImageFields[0];
        const image = normalizeImage(settings[selectedField.key], selectedField.label);

        return (
          <div className="rounded-[0.35rem] border border-outline-soft/30 bg-paper-soft p-5">
            <div className="grid gap-4 md:grid-cols-[minmax(220px,320px)_1fr] md:items-end">
              <label className="space-y-2">
                <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Image Slot</span>
                <select
                  className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper px-4 py-3"
                  value={selectedField.key}
                  onChange={(event) => setSelectedImageKey(event.target.value as SiteImageField)}
                >
                  {siteImageFields.map((field) => (
                    <option key={field.key} value={field.key}>
                      {field.label}
                    </option>
                  ))}
                </select>
              </label>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-ink-muted">{selectedField.label}</p>
                <p className="mt-1 text-sm text-ink-muted">Upload, preview, and adjust focus for the selected image.</p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <input
                className="min-w-[280px] flex-1 rounded-[0.25rem] border border-outline-soft/40 bg-paper px-4 py-3"
                value={image.src}
                onChange={(event) =>
                  updateHeroField(selectedField.key, {
                    ...image,
                    src: event.target.value,
                  })
                }
              />
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-[0.25rem] bg-paper px-3 py-2 text-sm text-brand">
                <Upload className="h-4 w-4" strokeWidth={1.8} />
                {uploadingField === selectedField.key ? "Uploading..." : "Upload"}
                <input
                  className="hidden"
                  disabled={!s3Enabled}
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) {
                      void uploadHeroImage(selectedField.key, selectedField.folder, file);
                    }
                    event.target.value = "";
                  }}
                  type="file"
                />
              </label>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <HeroPreview aspectClass={selectedField.aspectClass} image={image} label="Actual area preview" />
              <div className="space-y-4">
                <HeroPreview aspectClass="aspect-[3/2]" image={image} label="Alternate crop preview" />
                <label className="block text-xs uppercase tracking-[0.18em] text-ink-muted">Horizontal Focus</label>
                <input
                  className="w-full"
                  max="100"
                  min="0"
                  type="range"
                  value={image.positionX ?? 50}
                  onChange={(event) =>
                    updateHeroField(selectedField.key, {
                      ...image,
                      positionX: Number(event.target.value),
                    })
                  }
                />
                <label className="block text-xs uppercase tracking-[0.18em] text-ink-muted">Vertical Focus</label>
                <input
                  className="w-full"
                  max="100"
                  min="0"
                  type="range"
                  value={image.positionY ?? 50}
                  onChange={(event) =>
                    updateHeroField(selectedField.key, {
                      ...image,
                      positionY: Number(event.target.value),
                    })
                  }
                />
              </div>
            </div>
          </div>
        );
      })()}

      <div className="grid gap-5 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Home Featured Product Count</span>
          <input
            className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper px-4 py-3"
            type="number"
            value={settings.homeFeaturedReadyCount}
            onChange={(event) =>
              setSettings((current) => ({
                ...current,
                homeFeaturedReadyCount: Number(event.target.value || 1),
              }))
            }
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Ready-to-Wear Default Count</span>
          <input
            className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper px-4 py-3"
            type="number"
            value={settings.readyWearDefaultCount}
            onChange={(event) =>
              setSettings((current) => ({
                ...current,
                readyWearDefaultCount: Number(event.target.value || 1),
              }))
            }
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Custom Default Count</span>
          <input
            className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper px-4 py-3"
            type="number"
            value={settings.customDefaultCount}
            onChange={(event) =>
              setSettings((current) => ({
                ...current,
                customDefaultCount: Number(event.target.value || 1),
              }))
            }
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">From Email</span>
          <input
            className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper px-4 py-3"
            type="email"
            value={settings.contactEmail}
            onChange={(event) =>
              setSettings((current) => ({
                ...current,
                contactEmail: event.target.value,
              }))
            }
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">Reply Name</span>
          <input
            className="w-full rounded-[0.25rem] border border-outline-soft/40 bg-paper px-4 py-3"
            value={settings.contactReplyName}
            onChange={(event) =>
              setSettings((current) => ({
                ...current,
                contactReplyName: event.target.value,
              }))
            }
          />
        </label>
      </div>

      <div className="flex justify-end">
        <button
          className="inline-flex items-center gap-2 rounded-[0.25rem] bg-brand px-5 py-3 text-sm text-white"
          disabled={pending}
          onClick={save}
          type="button"
        >
          {pending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
          Save Layout Controls
        </button>
      </div>
    </div>
  );
}
