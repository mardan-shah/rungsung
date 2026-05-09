import { z } from "zod";

export const productTypeSchema = z.enum(["ready_to_wear", "custom"]);
export const productCategorySchema = z.enum([
  "bridal",
  "festive",
  "casual",
  "evening",
  "pret",
  "atelier",
]);
export const productStatusSchema = z.enum(["draft", "active", "archived"]);

export const productImageSchema = z.object({
  src: z.string().url(),
  alt: z.string().min(1),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
  positionX: z.number().min(0).max(100).optional(),
  positionY: z.number().min(0).max(100).optional(),
});

export const productColorSchema = z.object({
  name: z.string().min(1),
  hex: z.string().min(1),
});

export const productEditorSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().optional(),
  type: productTypeSchema,
  category: productCategorySchema,
  description: z.string().min(1),
  price: z.number().nonnegative().optional(),
  startingPrice: z.number().nonnegative().optional(),
  status: productStatusSchema,
  featured: z.boolean(),
  tags: z.array(z.string().min(1)).default([]),
  collectionSlug: z.string().optional(),
  leadTime: z.string().optional(),
  stockLabel: z.string().optional(),
  sizeOptions: z.array(z.string().min(1)).default([]),
  colorOptions: z.array(productColorSchema).default([]),
  fabricNotes: z.string().optional(),
  careNotes: z.string().optional(),
  coverImage: productImageSchema,
  gallery: z.array(productImageSchema).default([]),
  details: z.array(z.string().min(1)).default([]),
});

export type ProductEditorInput = z.infer<typeof productEditorSchema>;

export const siteSettingsSchema = z.object({
  homeHeroImage: productImageSchema,
  homeBespokeImage: productImageSchema,
  readyWearHeroImage: productImageSchema,
  readyWearEditorialImage: productImageSchema,
  customHeroImage: productImageSchema,
  atelierHeroImage: productImageSchema,
  atelierSilksImage: productImageSchema,
  atelierNeedleImage: productImageSchema,
  atelierCutterImage: productImageSchema,
  atelierEmbroidererImage: productImageSchema,
  atelierDyerImage: productImageSchema,
  atelierMaterialsImage: productImageSchema,
  atelierMobileHeroImage: productImageSchema,
  atelierMobileWeaverImage: productImageSchema,
  atelierMobileEmbroidererImage: productImageSchema,
  galleryCrimsonImage: productImageSchema,
  galleryEmbroideryImage: productImageSchema,
  galleryOrganzaImage: productImageSchema,
  galleryStoneImage: productImageSchema,
  contactHeroImage: productImageSchema,
  contactFooterImage: productImageSchema,
  contactMobileBoutiqueImage: productImageSchema,
  shippingHeroImage: productImageSchema,
  shippingDetailImage: productImageSchema,
  shippingBackImage: productImageSchema,
  shippingMobilePackagingImage: productImageSchema,
  privacyDesktopImage: productImageSchema,
  homeFeaturedReadyCount: z.number().int().min(1).max(12),
  readyWearDefaultCount: z.number().int().min(1).max(48),
  customDefaultCount: z.number().int().min(1).max(48),
  contactEmail: z.string().email(),
  contactReplyName: z.string().min(1),
});

export const emailTemplateSlugSchema = z.enum([
  "order-confirmation",
  "thank-you-order",
  "client-outreach",
]);

export const emailTemplateSchema = z.object({
  slug: emailTemplateSlugSchema,
  name: z.string().min(1),
  subject: z.string().min(1),
  previewText: z.string().min(1),
  heading: z.string().min(1),
  htmlBody: z.string().min(1),
  textBody: z.string().min(1),
});

export const emailSendSchema = z.object({
  to: z.string().email(),
  subject: z.string().min(1),
  htmlBody: z.string().min(1),
  textBody: z.string().min(1),
  templateSlug: emailTemplateSlugSchema.optional(),
});
