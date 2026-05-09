import { Resend } from "resend";
import { env } from "@/lib/env";
import { getEmailTemplateBySlug } from "@/lib/queries/email";
import { getSiteSettings } from "@/lib/queries/site-settings";
import type { EmailTemplateSlug } from "@/types/email";

let resendClient: Resend | null = null;

function getResendClient() {
  if (!env.resendApiKey) {
    return null;
  }

  resendClient ??= new Resend(env.resendApiKey);
  return resendClient;
}

export function hasResendConfig() {
  return Boolean(env.resendApiKey && env.resendFromEmail);
}

export function applyTemplateVariables(template: string, variables: Record<string, string>) {
  return Object.entries(variables).reduce(
    (current, [key, value]) =>
      current.replaceAll(`{{${key}}}`, value),
    template,
  );
}

export async function sendTransactionalEmail({
  to,
  subject,
  html,
  text,
}: {
  to: string;
  subject: string;
  html: string;
  text: string;
}) {
  const resend = getResendClient();

  if (!resend || !env.resendFromEmail) {
    throw new Error("Resend is not configured.");
  }

  const settings = await getSiteSettings();

  return resend.emails.send({
    from: env.resendFromEmail || settings.contactEmail,
    to,
    subject,
    html,
    text,
  });
}

export async function sendTemplateEmail({
  slug,
  to,
  variables,
}: {
  slug: EmailTemplateSlug;
  to: string;
  variables: Record<string, string>;
}) {
  const template = await getEmailTemplateBySlug(slug);

  if (!template) {
    throw new Error(`Email template not found: ${slug}`);
  }

  const subject = applyTemplateVariables(template.subject, variables);
  const html = applyTemplateVariables(template.htmlBody, variables);
  const text = applyTemplateVariables(template.textBody, variables);

  return sendTransactionalEmail({
    to,
    subject,
    html,
    text,
  });
}

export async function sendOrderConfirmationEmail({
  to,
  customerName,
  orderNumber,
  orderTotal,
}: {
  to: string;
  customerName: string;
  orderNumber: string;
  orderTotal: string;
}) {
  return sendTemplateEmail({
    slug: "order-confirmation",
    to,
    variables: {
      customerName,
      orderNumber,
      orderTotal,
    },
  });
}
