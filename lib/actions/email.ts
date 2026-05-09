'use server'

import { revalidatePath } from "next/cache";
import { verifyAdminSession } from "@/lib/auth/session";
import { connectToDatabase } from "@/lib/db";
import { env } from "@/lib/env";
import { EmailMessageModel } from "@/lib/models/email-message";
import { EmailTemplateModel } from "@/lib/models/email-template";
import { getEmailMessages, getEmailTemplates } from "@/lib/queries/email";
import { hasResendConfig, sendTransactionalEmail } from "@/lib/resend";
import { emailSendSchema, emailTemplateSchema } from "@/lib/validators";
import type { EmailMessageRecord, EmailTemplateRecord } from "@/types/email";

export type EmailTemplateActionResult = {
  ok: boolean;
  error?: string;
  templates?: EmailTemplateRecord[];
};

export type SendEmailActionResult = {
  ok: boolean;
  error?: string;
  messages?: EmailMessageRecord[];
};

export async function saveEmailTemplateAction(payload: unknown): Promise<EmailTemplateActionResult> {
  await verifyAdminSession();
  const parsed = emailTemplateSchema.safeParse(payload);

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid template payload.",
    };
  }

  if (!env.mongodbUri) {
    return {
      ok: false,
      error: "Add MONGODB_URI to save email templates.",
    };
  }

  try {
    await connectToDatabase();
    await EmailTemplateModel.findOneAndUpdate(
      { slug: parsed.data.slug },
      parsed.data,
      { upsert: true, new: true, runValidators: true },
    );

    revalidatePath("/admin/emails");

    return {
      ok: true,
      templates: await getEmailTemplates(),
    };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Unable to save template.",
    };
  }
}

export async function sendClientEmailAction(payload: unknown): Promise<SendEmailActionResult> {
  const session = await verifyAdminSession();
  const parsed = emailSendSchema.safeParse(payload);

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid email payload.",
    };
  }

  if (!hasResendConfig()) {
    return {
      ok: false,
      error: "Resend is not configured.",
    };
  }

  try {
    await sendTransactionalEmail({
      to: parsed.data.to,
      subject: parsed.data.subject,
      html: parsed.data.htmlBody,
      text: parsed.data.textBody,
    });

    if (env.mongodbUri) {
      await connectToDatabase();
      await EmailMessageModel.create({
        to: parsed.data.to,
        subject: parsed.data.subject,
        templateSlug: parsed.data.templateSlug,
        htmlBody: parsed.data.htmlBody,
        textBody: parsed.data.textBody,
        status: "sent",
        sentBy: session.email,
      });
    }

    revalidatePath("/admin/emails");

    return {
      ok: true,
      messages: await getEmailMessages(),
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to send email.";

    if (env.mongodbUri) {
      try {
        await connectToDatabase();
        await EmailMessageModel.create({
          to: parsed.data.to,
          subject: parsed.data.subject,
          templateSlug: parsed.data.templateSlug,
          htmlBody: parsed.data.htmlBody,
          textBody: parsed.data.textBody,
          status: "failed",
          sentBy: session.email,
          errorMessage: message,
        });
      } catch {}
    }

    return {
      ok: false,
      error: message,
      messages: await getEmailMessages(),
    };
  }
}
