import { connectToDatabase } from "@/lib/db";
import { env } from "@/lib/env";
import { EmailMessageModel, type EmailMessageDocument } from "@/lib/models/email-message";
import { EmailTemplateModel, type EmailTemplateDocument } from "@/lib/models/email-template";
import type { EmailMessageRecord, EmailTemplateRecord, EmailTemplateSlug } from "@/types/email";

export const defaultEmailTemplates: EmailTemplateRecord[] = [
  {
    id: "template-order-confirmation",
    slug: "order-confirmation",
    name: "Order Confirmation",
    subject: "Your Rungsang order {{orderNumber}} is confirmed",
    previewText: "We have received your order and are preparing your atelier package.",
    heading: "Your order is confirmed",
    htmlBody:
      "<p>Dear {{customerName}},</p><p>Thank you for placing your order with Rungsang. Your order <strong>{{orderNumber}}</strong> has been confirmed and is now being prepared with atelier care.</p><p>Total: {{orderTotal}}</p><p>Warmly,<br />Rungsang</p>",
    textBody:
      "Dear {{customerName}},\n\nThank you for placing your order with Rungsang. Your order {{orderNumber}} has been confirmed and is now being prepared with atelier care.\n\nTotal: {{orderTotal}}\n\nWarmly,\nRungsang",
    updatedAt: new Date(Date.UTC(2026, 3, 19, 15)).toISOString(),
  },
  {
    id: "template-thank-you-order",
    slug: "thank-you-order",
    name: "Thank You",
    subject: "Thank you for choosing Rungsang",
    previewText: "A note of gratitude from our atelier after your order.",
    heading: "Thank you for your order",
    htmlBody:
      "<p>Dear {{customerName}},</p><p>Thank you for choosing Rungsang. Your order has entered our care and we are honored to craft this experience for you.</p><p>We will keep you updated as your package moves toward dispatch.</p><p>Warm regards,<br />Rungsang</p>",
    textBody:
      "Dear {{customerName}},\n\nThank you for choosing Rungsang. Your order has entered our care and we are honored to craft this experience for you.\n\nWe will keep you updated as your package moves toward dispatch.\n\nWarm regards,\nRungsang",
    updatedAt: new Date(Date.UTC(2026, 3, 19, 15, 5)).toISOString(),
  },
  {
    id: "template-client-outreach",
    slug: "client-outreach",
    name: "Client Outreach",
    subject: "A note from the Rungsang atelier",
    previewText: "Personal client communication from the atelier team.",
    heading: "A note from Rungsang",
    htmlBody:
      "<p>Dear {{customerName}},</p><p>{{messageBody}}</p><p>Warmly,<br />Rungsang</p>",
    textBody:
      "Dear {{customerName}},\n\n{{messageBody}}\n\nWarmly,\nRungsang",
    updatedAt: new Date(Date.UTC(2026, 3, 19, 15, 10)).toISOString(),
  },
];

function toTemplateRecord(document: EmailTemplateDocument): EmailTemplateRecord {
  return {
    id: document._id.toString(),
    slug: document.slug,
    name: document.name,
    subject: document.subject,
    previewText: document.previewText,
    heading: document.heading,
    htmlBody: document.htmlBody,
    textBody: document.textBody,
    updatedAt: document.updatedAt.toISOString(),
  };
}

function toMessageRecord(document: EmailMessageDocument): EmailMessageRecord {
  return {
    id: document._id.toString(),
    to: document.to,
    subject: document.subject,
    templateSlug: document.templateSlug as EmailTemplateSlug | undefined,
    htmlBody: document.htmlBody,
    textBody: document.textBody,
    status: document.status,
    sentBy: document.sentBy,
    createdAt: document.createdAt.toISOString(),
    errorMessage: document.errorMessage ?? undefined,
  };
}

export async function getEmailTemplates() {
  if (!env.mongodbUri) {
    return defaultEmailTemplates;
  }

  try {
    await connectToDatabase();
    const templates = await EmailTemplateModel.find({}).sort({ updatedAt: -1 }).lean<EmailTemplateDocument[]>();

    if (!templates.length) {
      return defaultEmailTemplates;
    }

    return templates.map(toTemplateRecord);
  } catch {
    return defaultEmailTemplates;
  }
}

export async function getEmailTemplateBySlug(slug: EmailTemplateSlug) {
  const templates = await getEmailTemplates();
  return templates.find((template) => template.slug === slug) ?? null;
}

export async function getEmailMessages() {
  if (!env.mongodbUri) {
    return [] satisfies EmailMessageRecord[];
  }

  try {
    await connectToDatabase();
    const messages = await EmailMessageModel.find({}).sort({ createdAt: -1 }).limit(50).lean<EmailMessageDocument[]>();

    return messages.map(toMessageRecord);
  } catch {
    return [] satisfies EmailMessageRecord[];
  }
}
