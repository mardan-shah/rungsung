import { AdminEmailCenter } from "@/components/admin/admin-email-center";
import { AdminPanel, AdminShell } from "@/components/admin/admin-shell";
import { env } from "@/lib/env";
import { getEmailMessages, getEmailTemplates } from "@/lib/queries/email";
import { hasResendConfig } from "@/lib/resend";

export default async function AdminEmailsPage() {
  const [templates, messages] = await Promise.all([
    getEmailTemplates(),
    getEmailMessages(),
  ]);

  return (
    <AdminShell
      active="emails"
      title="Emails"
      description="Manage order confirmation templates, thank-you messaging, and direct client outreach from one protected surface."
      actionLabel="Email Operations"
    >
      <AdminPanel title="Template Studio & Send Desk">
        <AdminEmailCenter
          initialMessages={messages}
          initialTemplates={templates}
          persistenceEnabled={Boolean(env.mongodbUri)}
          resendEnabled={hasResendConfig()}
        />
      </AdminPanel>
    </AdminShell>
  );
}
