'use server'

import { revalidatePath } from "next/cache";
import { verifyAdminSession } from "@/lib/auth/session";
import { connectToDatabase } from "@/lib/db";
import { env } from "@/lib/env";
import { SiteSettingsModel } from "@/lib/models/site-settings";
import { getSiteSettings } from "@/lib/queries/site-settings";
import { siteSettingsSchema } from "@/lib/validators";
import type { SiteSettings } from "@/types/content";

export type SiteSettingsActionResult = {
  ok: boolean;
  error?: string;
  settings?: SiteSettings;
};

export async function saveSiteSettingsAction(payload: unknown): Promise<SiteSettingsActionResult> {
  await verifyAdminSession();

  const parsed = siteSettingsSchema.safeParse(payload);

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid settings data.",
    };
  }

  if (!env.mongodbUri) {
    return {
      ok: false,
      error: "Add MONGODB_URI to save storefront settings.",
    };
  }

  try {
    await connectToDatabase();
    await SiteSettingsModel.findOneAndUpdate(
      { key: "site" },
      { ...parsed.data, key: "site" },
      { upsert: true, new: true, runValidators: true },
    );

    revalidatePath("/");
    revalidatePath("/ready-to-wear");
    revalidatePath("/custom-design");
    revalidatePath("/atelier");
    revalidatePath("/gallery");
    revalidatePath("/contact-us");
    revalidatePath("/shipping-and-returns");
    revalidatePath("/privacy-policy");
    revalidatePath("/admin/settings");

    return {
      ok: true,
      settings: await getSiteSettings(),
    };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Unable to save settings.",
    };
  }
}
