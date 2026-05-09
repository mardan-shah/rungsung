import { AdminOrdersBoard } from "@/components/admin/admin-orders-board";
import { AdminPanel, AdminShell } from "@/components/admin/admin-shell";

const queue = [
  "24 orders need courier labels before 5 PM.",
  "3 bridal clients are waiting on measurement approvals.",
  "2 exchange requests need confirmation from customer care.",
];

export default function AdminOrdersPage() {
  return (
    <AdminShell
      active="orders"
      title="Orders"
      description="Track fulfillment, appointment-linked orders, and couture client progress from one operating surface."
      actionLabel="Download Manifest"
    >
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.9fr)_minmax(320px,1fr)]">
        <AdminPanel title="Order Board">
          <AdminOrdersBoard />
        </AdminPanel>

        <div className="space-y-6">
          <AdminPanel title="Fulfillment Queue">
            <ul className="space-y-4 text-sm leading-7 text-ink-muted">
              {queue.map((item) => (
                <li key={item} className="border-b border-outline-soft/20 pb-4 last:border-b-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </AdminPanel>

          <AdminPanel title="Courier Snapshot">
            <div className="space-y-5">
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink-muted">Domestic</p>
                <p className="mt-2 text-sm text-ink">18 shipments booked today</p>
              </div>
              <div>
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink-muted">International</p>
                <p className="mt-2 text-sm text-ink">7 customs forms awaiting invoice upload</p>
              </div>
            </div>
          </AdminPanel>
        </div>
      </div>
    </AdminShell>
  );
}
