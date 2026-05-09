import { model, models, Schema, type InferSchemaType, type Model } from "mongoose";
import type { ProductCategory, ProductStatus, ProductType } from "@/types/commerce";

const PRODUCT_TYPES = ["ready_to_wear", "custom"] as const satisfies readonly ProductType[];
const PRODUCT_CATEGORIES = [
  "bridal",
  "festive",
  "casual",
  "evening",
  "pret",
  "atelier",
] as const satisfies readonly ProductCategory[];
const PRODUCT_STATUSES = ["draft", "active", "archived"] as const satisfies readonly ProductStatus[];

const productImageSchema = new Schema(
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

const productColorSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    hex: { type: String, required: true, trim: true },
  },
  { _id: false },
);

const productSchema = new Schema(
  {
    type: {
      type: String,
      enum: PRODUCT_TYPES,
      required: true,
      index: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, required: false, trim: true },
    category: {
      type: String,
      enum: PRODUCT_CATEGORIES,
      required: true,
      index: true,
    },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: false, min: 0 },
    startingPrice: { type: Number, required: false, min: 0 },
    status: {
      type: String,
      enum: PRODUCT_STATUSES,
      required: true,
      default: "draft",
      index: true,
    },
    leadTime: { type: String, required: false, trim: true },
    featured: { type: Boolean, required: true, default: false, index: true },
    tags: { type: [String], default: [] },
    collectionSlug: { type: String, required: false, trim: true, index: true },
    coverImage: { type: productImageSchema, required: true },
    gallery: { type: [productImageSchema], default: [] },
    details: { type: [String], default: [] },
    sizeOptions: { type: [String], default: [] },
    colorOptions: { type: [productColorSchema], default: [] },
    fabricNotes: { type: String, required: false, trim: true },
    careNotes: { type: String, required: false, trim: true },
    stockLabel: { type: String, required: false, trim: true },
  },
  {
    collection: "products",
    timestamps: true,
  },
);

productSchema.index({ type: 1, category: 1, status: 1 });
productSchema.index({ featured: 1, type: 1, status: 1 });

export type ProductDocument = InferSchemaType<typeof productSchema> & {
  _id: { toString(): string };
  createdAt: Date;
  updatedAt: Date;
};

export const ProductModel =
  (models.Product as Model<ProductDocument> | undefined) ??
  model<ProductDocument>("Product", productSchema);
