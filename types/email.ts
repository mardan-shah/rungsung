export type EmailTemplateSlug = "order-confirmation" | "thank-you-order" | "client-outreach";

export type EmailTemplateRecord = {
  id: string;
  slug: EmailTemplateSlug;
  name: string;
  subject: string;
  previewText: string;
  heading: string;
  htmlBody: string;
  textBody: string;
  updatedAt: string;
};

export type EmailMessageRecord = {
  id: string;
  to: string;
  subject: string;
  templateSlug?: EmailTemplateSlug;
  htmlBody: string;
  textBody: string;
  status: "sent" | "failed";
  sentBy: string;
  createdAt: string;
  errorMessage?: string;
};
