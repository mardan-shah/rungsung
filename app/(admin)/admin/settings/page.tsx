import { AdminSettingsForm } from "@/components/admin/admin-settings-form";
import { AdminPanel, AdminShell } from "@/components/admin/admin-shell";
import { env } from "@/lib/env";
import { getSiteSettings } from "@/lib/queries/site-settings";
import { hasS3Config } from "@/lib/r2";

export default async function AdminSettingsPage() {
  const settings = await getSiteSettings();

  return (
    <AdminShell
      active="settings"
      title="Settings"
      description="Adjust storefront image slots, collection defaults, and sender identity without touching code."
      actionLabel="Layout Controls"
    >
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.45fr)_minmax(340px,1fr)]">
        <AdminPanel title="Storefront Controls">
          <AdminSettingsForm
            initialSettings={settings}
            persistenceEnabled={Boolean(env.mongodbUri)}
            s3Enabled={hasS3Config()}
          />
        </AdminPanel>

        <div className="space-y-6">
          <AdminPanel className="border-brand/20 bg-brand/5" title="What This Controls">
            <ul className="space-y-3 text-sm leading-7 text-ink-muted">
              <li>All storefront editorial and hero image slots</li>
              <li>Atelier, gallery, contact, shipping, and privacy imagery</li>
              <li>Default visible product counts for home, ready-made, and custom pages</li>
              <li>Atelier email sender identity for outbound messaging</li>
            </ul>
          </AdminPanel>

          <AdminPanel title="Security Posture">
            <p className="text-sm leading-7 text-ink-muted">
              Admin changes are protected by a signed session cookie, server-side authorization checks, and an inactivity timeout that expires after 30 minutes without use.
            </p>
          </AdminPanel>
        </div>
      </div>
    </AdminShell>
  );
}
