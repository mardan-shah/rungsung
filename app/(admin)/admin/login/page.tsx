import { AdminLoginForm } from "@/components/admin/admin-login-form";

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-paper-soft px-6 py-16">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[0.6rem] border border-outline-soft/35 bg-paper shadow-[0_30px_80px_rgba(30,27,19,0.1)] lg:grid-cols-[1.1fr_0.9fr]">
        <section className="hidden bg-[radial-gradient(circle_at_top_left,rgba(183,3,74,0.12),transparent_40%),linear-gradient(135deg,#f7f1e8_0%,#efe5d5_100%)] p-12 lg:block">
          <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink-muted">Rungsang Admin</p>
          <h1 className="mt-6 font-heading text-5xl leading-tight text-ink">
            Protected access
            <br />
            for the atelier team.
          </h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-ink-muted">
            Inventory, storefront controls, email templates, and client communications are locked behind an expiring admin session.
          </p>
        </section>

        <section className="p-8 sm:p-10 lg:p-12">
          <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink-muted">Admin Sign In</p>
          <h2 className="mt-3 font-heading text-3xl text-ink">Welcome back</h2>
          <p className="mt-3 max-w-md text-sm leading-7 text-ink-muted">
            Sessions expire after 30 minutes of inactivity and refresh automatically while the admin area is in use.
          </p>

          <div className="mt-10">
            <AdminLoginForm />
          </div>
        </section>
      </div>
    </main>
  );
}
