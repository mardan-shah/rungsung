import { model, models, Schema, type InferSchemaType, type Model } from "mongoose";
import type { EmailTemplateSlug } from "@/types/email";

const EMAIL_STATUSES = ["sent", "failed"] as const;

const emailMessageSchema = new Schema(
  {
    to: { type: String, required: true, trim: true, index: true },
    subject: { type: String, required: true, trim: true },
    templateSlug: { type: String, required: false, trim: true },
    htmlBody: { type: String, required: true },
    textBody: { type: String, required: true },
    status: {
      type: String,
      enum: EMAIL_STATUSES,
      required: true,
      default: "sent",
      index: true,
    },
    sentBy: { type: String, required: true, trim: true },
    errorMessage: { type: String, required: false, trim: true },
  },
  {
    collection: "email_messages",
    timestamps: true,
  },
);

export type EmailMessageDocument = InferSchemaType<typeof emailMessageSchema> & {
  _id: { toString(): string };
  createdAt: Date;
  updatedAt: Date;
  templateSlug?: EmailTemplateSlug;
};

export const EmailMessageModel =
  (models.EmailMessage as Model<EmailMessageDocument> | undefined) ??
  model<EmailMessageDocument>("EmailMessage", emailMessageSchema);
