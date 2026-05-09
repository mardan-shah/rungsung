import type { ReactNode } from "react";
import Link from "next/link";
import {
  BrushCleaning,
  ChartColumnIncreasing,
  Cog,
  Mail,
  GalleryVerticalEnd,
  Package2,
  ShoppingBag,
} from "lucide-react";
import { logoutAdminAction } from "@/lib/auth/actions";
import { requireAdminSession } from "@/lib/auth/dal";

type AdminSectionKey = "dashboard" | "orders" | "inventory" | "custom-designs" | "emails" | "settings";

type AdminShellProps = {
  active: AdminSectionKey;
  title: string;
  description: string;
  actionLabel?: string;
  children: ReactNode;
};

type AdminStat = {
  label: string;
  value: string;
  detail: string;
};

const navItems: Array<{
  href: string;
  label: string;
  key: AdminSectionKey;
  icon: typeof ChartColumnIncreasing;
}> = [
  { href: "/admin", label: "Dashboard", key: "dashboard", icon: ChartColumnIncreasing },
  { href: "/admin/orders", label: "Orders", key: "orders", icon: ShoppingBag },
  { href: "/admin/inventory", label: "Inventory", key: "inventory", icon: Package2 },
  { href: "/admin/custom-designs", label: "Custom Designs", key: "custom-designs", icon: BrushCleaning },
  { href: "/admin/emails", label: "Emails", key: "emails", icon: Mail },
  { href: "/admin/settings", label: "Settings", key: "settings", icon: Cog },
];

const summaryStats: Record<AdminSectionKey, AdminStat[]> = {
  dashboard: [
    { label: "Total Revenue", value: "Rs. 4.2M", detail: "+12.5% from last month" },
    { label: "Active Orders", value: "142", detail: "24 require attention" },
    { label: "Custom Inquiries", value: "18", detail: "5 new messages today" },
  ],
  orders: [
    { label: "Open Orders", value: "142", detail: "31 awaiting courier handoff" },
    { label: "Average Basket", value: "Rs. 78K", detail: "Luxury bridal orders lead" },
    { label: "Returns Pending", value: "06", detail: "2 exchanges need approval" },
  ],
  inventory: [
    { label: "Ready Pieces", value: "286", detail: "Across 18 core silhouettes" },
    { label: "Low Stock", value: "12", detail: "Prioritize festive colorways" },
    { label: "Fabric Rolls", value: "53", detail: "7 reserved for custom work" },
  ],
  "custom-designs": [
    { label: "Live Consultations", value: "09", detail: "3 bridal, 6 occasionwear" },
    { label: "Sketches Pending", value: "14", detail: "Awaiting artisan review" },
    { label: "Measurements Locked", value: "22", detail: "Ready for pattern cutting" },
  ],
  emails: [
    { label: "Templates", value: "03", detail: "Order and client messaging flows" },
    { label: "Messages Sent", value: "48", detail: "Across confirmations and outreach" },
    { label: "Reply Load", value: "07", detail: "Client follow-ups pending" },
  ],
  settings: [
    { label: "Store Channels", value: "04", detail: "Web, WhatsApp, boutique, private" },
    { label: "Admin Seats", value: "11", detail: "2 pending approval" },
    { label: "Automation Rules", value: "17", detail: "Shipping and inquiry triggers" },
  ],
};

export async function AdminShell({ active, title, description, actionLabel = "Export Report", children }: AdminShellProps) {
  const session = await requireAdminSession();
  const stats = summaryStats[active];

  return (
    <div className="min-h-screen bg-paper-soft">
      <div className="mx-auto flex min-h-screen max-w-[1720px] flex-col lg:flex-row">
        <aside className="border-b border-outline-soft/50 bg-paper px-5 py-6 lg:sticky lg:top-0 lg:h-screen lg:w-[18rem] lg:border-b-0 lg:border-r lg:px-6 lg:py-8">
          <div className="mb-8 flex items-center gap-4 lg:mb-12 lg:flex-col lg:text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-paper-raised text-brand shadow-[0_12px_30px_rgba(183,3,74,0.12)] lg:h-20 lg:w-20">
              <GalleryVerticalEnd className="h-7 w-7 lg:h-8 lg:w-8" strokeWidth={1.7} />
            </div>
            <div>
              <h2 className="font-heading text-xl text-ink lg:text-2xl">Atelier Admin</h2>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-ink-muted">Managing Heritage</p>
            </div>
          </div>

          <div className="mb-6 rounded-[0.5rem] bg-paper-soft px-4 py-3 text-sm text-ink-muted lg:mb-8">
            Signed in as
            <div className="mt-1 font-medium text-ink">{session.email}</div>
          </div>

          <nav className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.key === active;

              return (
                <Link
                  key={item.key}
                  className={`flex min-w-max items-center gap-3 rounded-full px-4 py-3 text-sm transition-all duration-200 lg:rounded-r-full lg:rounded-l-none ${
                    isActive
                      ? "bg-brand-soft text-brand shadow-[0_10px_24px_rgba(183,3,74,0.10)]"
                      : "text-ink-muted hover:bg-paper-soft hover:text-ink"
                  }`}
                  href={item.href}
                >
                  <Icon className="h-4.5 w-4.5" strokeWidth={1.8} />
                  <span className="whitespace-nowrap">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 hidden rounded-[0.5rem] bg-paper-soft p-5 lg:block">
            <p className="text-[0.68rem] uppercase tracking-[0.2em] text-ink-muted">Brand Signature</p>
            <div className="mt-4 font-script text-4xl text-accent/70">Rungsang</div>
          </div>

          <form action={logoutAdminAction} className="mt-4 lg:mt-6">
            <button
              className="w-full rounded-[0.25rem] bg-paper-soft px-4 py-3 text-sm text-ink transition-colors hover:bg-paper-raised"
              type="submit"
            >
              Sign Out
            </button>
          </form>
        </aside>

        <main className="min-w-0 flex-1 bg-paper px-5 py-6 sm:px-7 lg:px-10 lg:py-10">
          <header className="mb-8 flex flex-col gap-5 border-b border-outline-soft/40 pb-8 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="font-heading text-3xl text-ink sm:text-4xl">{title}</h1>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-ink-muted">{description}</p>
            </div>
            <button
              className="inline-flex w-full items-center justify-center rounded-[0.25rem] bg-paper-soft px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-paper-raised lg:w-auto"
              type="button"
            >
              {actionLabel}
            </button>
          </header>

          <section className="mb-8 grid gap-4 md:grid-cols-3 lg:mb-10 lg:gap-6">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`rounded-[0.5rem] border p-6 ${
                  index === 2
                    ? "border-brand/15 bg-brand/5"
                    : "border-outline-soft/35 bg-paper-soft"
                }`}
              >
                <p className={`text-[0.72rem] uppercase tracking-[0.18em] ${index === 2 ? "text-brand" : "text-ink-muted"}`}>
                  {stat.label}
                </p>
                <div className="mt-4 font-heading text-3xl text-ink">{stat.value}</div>
                <p className="mt-2 text-sm text-ink-muted">{stat.detail}</p>
              </div>
            ))}
          </section>

          {children}
        </main>
      </div>
    </div>
  );
}

export function AdminPanel({
  children,
  title,
  action,
  className = "",
}: {
  children: ReactNode;
  title: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-[0.5rem] border border-outline-soft/35 bg-paper-soft p-6 ${className}`}>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="font-heading text-xl text-ink">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
