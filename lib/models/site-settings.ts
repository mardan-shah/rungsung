import { model, models, Schema, type InferSchemaType, type Model } from "mongoose";

const siteImageSchema = new Schema(
  {
    src: { type: String, required: true, trim: true },
    alt: { type: String, required: true, trim: true },
    width: { type: Number, required: false },
    height: { type: Number, required: false },
    positionX: { type: Number, required: false, min: 0, max: 100, default: 50 },
    positionY: { type: Number, required: false, min: 0, max: 100, default: 50 },
  },
  { _id: false },
);

const siteSettingsSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true, default: "site" },
    homeHeroImage: { type: siteImageSchema, required: true },
    homeBespokeImage: { type: siteImageSchema, required: true },
    readyWearHeroImage: { type: siteImageSchema, required: true },
    readyWearEditorialImage: { type: siteImageSchema, required: true },
    customHeroImage: { type: siteImageSchema, required: true },
    atelierHeroImage: { type: siteImageSchema, required: true },
    atelierSilksImage: { type: siteImageSchema, required: true },
    atelierNeedleImage: { type: siteImageSchema, required: true },
    atelierCutterImage: { type: siteImageSchema, required: true },
    atelierEmbroidererImage: { type: siteImageSchema, required: true },
    atelierDyerImage: { type: siteImageSchema, required: true },
    atelierMaterialsImage: { type: siteImageSchema, required: true },
    atelierMobileHeroImage: { type: siteImageSchema, required: true },
    atelierMobileWeaverImage: { type: siteImageSchema, required: true },
    atelierMobileEmbroidererImage: { type: siteImageSchema, required: true },
    galleryCrimsonImage: { type: siteImageSchema, required: true },
    galleryEmbroideryImage: { type: siteImageSchema, required: true },
    galleryOrganzaImage: { type: siteImageSchema, required: true },
    galleryStoneImage: { type: siteImageSchema, required: true },
    contactHeroImage: { type: siteImageSchema, required: true },
    contactFooterImage: { type: siteImageSchema, required: true },
    contactMobileBoutiqueImage: { type: siteImageSchema, required: true },
    shippingHeroImage: { type: siteImageSchema, required: true },
    shippingDetailImage: { type: siteImageSchema, required: true },
    shippingBackImage: { type: siteImageSchema, required: true },
    shippingMobilePackagingImage: { type: siteImageSchema, required: true },
    privacyDesktopImage: { type: siteImageSchema, required: true },
    homeFeaturedReadyCount: { type: Number, required: true, min: 1, default: 3 },
    readyWearDefaultCount: { type: Number, required: true, min: 1, default: 12 },
    customDefaultCount: { type: Number, required: true, min: 1, default: 8 },
    contactEmail: { type: String, required: true, trim: true },
    contactReplyName: { type: String, required: true, trim: true },
  },
  {
    collection: "site_settings",
    timestamps: true,
  },
);

export type SiteSettingsDocument = InferSchemaType<typeof siteSettingsSchema> & {
  _id: { toString(): string };
  createdAt: Date;
  updatedAt: Date;
};

export const SiteSettingsModel =
  (models.SiteSettings as Model<SiteSettingsDocument> | undefined) ??
  model<SiteSettingsDocument>("SiteSettings", siteSettingsSchema);
