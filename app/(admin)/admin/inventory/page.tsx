import { AdminInventoryTabs } from "@/components/admin/admin-inventory-tabs";
import { AdminPanel, AdminShell } from "@/components/admin/admin-shell";
import { env } from "@/lib/env";
import { getAdminProductRecords } from "@/lib/queries/products";
import { hasS3Config } from "@/lib/r2";

const inventoryNotes = [
  "Reorder blush silk lining before next production run.",
  "Midnight bridal veils should be shifted to custom-only allocation.",
  "Festive pret restock can begin after Friday fitting approvals.",
];

export default async function AdminInventoryPage() {
  const products = await getAdminProductRecords();

  return (
    <AdminShell
      active="inventory"
      title="Inventory"
      description="Monitor finished garments, atelier materials, and reserve levels for custom work."
      actionLabel="Update Stock Ledger"
    >
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.9fr)_minmax(320px,1fr)]">
        <AdminPanel title="Stock Registry">
          <AdminInventoryTabs
            initialProducts={products}
            persistenceEnabled={Boolean(env.mongodbUri)}
            s3Enabled={hasS3Config()}
          />
        </AdminPanel>

        <div className="space-y-6">
          <AdminPanel title="Material Notes">
            <ul className="space-y-4 text-sm leading-7 text-ink-muted">
              {inventoryNotes.map((note) => (
                <li key={note} className="border-b border-outline-soft/20 pb-4 last:border-b-0 last:pb-0">
                  {note}
                </li>
              ))}
            </ul>
          </AdminPanel>

          <AdminPanel className="border-brand/20 bg-brand/5" title="Reserve Allocation">
            <p className="text-sm leading-7 text-ink-muted">
              Seven premium rolls are currently ring-fenced for custom bridal consultations over the next two weeks.
            </p>
          </AdminPanel>
        </div>
      </div>
    </AdminShell>
  );
}
