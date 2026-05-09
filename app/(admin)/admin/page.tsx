import { AdminPanel, AdminShell } from "@/components/admin/admin-shell";

const recentOrders = [
  { id: "#RS-0921", customer: "Amina K.", date: "Oct 24, 2024", status: "Processing", amount: "Rs. 85,000" },
  { id: "#RS-0920", customer: "Zara M.", date: "Oct 23, 2024", status: "Shipped", amount: "Rs. 120,000" },
  { id: "#RS-0919", customer: "Fatima R. (Custom)", date: "Oct 22, 2024", status: "Consultation", amount: "Pending" },
  { id: "#RS-0918", customer: "Hira S.", date: "Oct 21, 2024", status: "Delivered", amount: "Rs. 45,000" },
];

const quickActions = [
  {
    title: "Draft Newsletter",
    body: "Winter collection announcement is pending review by the editorial team.",
    action: "Continue Editing",
    tone: "brand",
  },
  {
    title: "Hero Carousel",
    body: "Homepage media should switch to the festive atelier story before Friday.",
    action: "Manage Media",
    tone: "neutral",
  },
];

export default function AdminDashboardPage() {
  return (
    <AdminShell
      active="dashboard"
      title="Overview"
      description="Key metrics for the current month across revenue, fulfillment, and couture inquiries."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <AdminPanel
          className="lg:col-span-2"
          title="Recent Orders"
          action={<span className="text-sm text-accent underline underline-offset-4">View All</span>}
        >
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-outline-soft/35 text-ink-muted">
                <tr>
                  <th className="py-3 font-medium">Order ID</th>
                  <th className="py-3 font-medium">Customer</th>
                  <th className="py-3 font-medium">Date</th>
                  <th className="py-3 font-medium">Status</th>
                  <th className="py-3 text-right font-medium">Amount</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-outline-soft/20 text-ink last:border-b-0">
                    <td className="py-4 font-medium">{order.id}</td>
                    <td className="py-4">{order.customer}</td>
                    <td className="py-4 text-ink-muted">{order.date}</td>
                    <td className="py-4">
                      <span className="inline-flex rounded-full bg-paper-raised px-3 py-1 text-xs text-ink">
                        {order.status}
                      </span>
                    </td>
                    <td className="py-4 text-right">{order.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AdminPanel>

        <div className="space-y-6">
          {quickActions.map((item) => (
            <AdminPanel
              key={item.title}
              className={item.tone === "brand" ? "border-brand/20 bg-brand/5" : ""}
              title={item.title}
            >
              <p className="text-sm leading-7 text-ink-muted">{item.body}</p>
              <button className="mt-4 text-sm font-medium text-brand" type="button">
                {item.action}
              </button>
            </AdminPanel>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
