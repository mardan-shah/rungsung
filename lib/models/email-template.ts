import { model, models, Schema, type InferSchemaType, type Model } from "mongoose";
import type { EmailTemplateSlug } from "@/types/email";

const EMAIL_TEMPLATE_SLUGS = [
  "order-confirmation",
  "thank-you-order",
  "client-outreach",
] as const satisfies readonly EmailTemplateSlug[];

const emailTemplateSchema = new Schema(
  {
    slug: {
      type: String,
      enum: EMAIL_TEMPLATE_SLUGS,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    name: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    previewText: { type: String, required: true, trim: true },
    heading: { type: String, required: true, trim: true },
    htmlBody: { type: String, required: true },
    textBody: { type: String, required: true },
  },
  {
    collection: "email_templates",
    timestamps: true,
  },
);

export type EmailTemplateDocument = InferSchemaType<typeof emailTemplateSchema> & {
  _id: { toString(): string };
  createdAt: Date;
  updatedAt: Date;
};

export const EmailTemplateModel =
  (models.EmailTemplate as Model<EmailTemplateDocument> | undefined) ??
  model<EmailTemplateDocument>("EmailTemplate", emailTemplateSchema);
