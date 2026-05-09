import { AdminPanel, AdminShell } from "@/components/admin/admin-shell";

const customProjects = [
  { client: "Amina Zahra", line: "Bridal Lehenga", phase: "Sketch Review", due: "Apr 22" },
  { client: "Hooria Malik", line: "Reception Saree", phase: "Fabric Approval", due: "Apr 24" },
  { client: "Sania Noor", line: "Festive Capsule", phase: "Measurements Locked", due: "Apr 26" },
];

const notes = [
  "Schedule video review with Amina before embroidery placement is approved.",
  "Prepare tonal swatches for Hooria's reception saree consultation.",
  "Pattern team needs final hem notes for the Sania Noor capsule.",
];

export default function AdminCustomDesignsPage() {
  return (
    <AdminShell
      active="custom-designs"
      title="Custom Designs"
      description="Oversee bespoke consultations, sketch approvals, and atelier production milestones."
      actionLabel="Create Consultation"
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <AdminPanel className="lg:col-span-2" title="Active Couture Projects">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {customProjects.map((project) => (
              <div key={project.client} className="rounded-[0.4rem] border border-outline-soft/30 bg-paper p-5">
                <p className="text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">{project.phase}</p>
                <h3 className="mt-3 font-heading text-xl text-ink">{project.client}</h3>
                <p className="mt-2 text-sm text-ink-muted">{project.line}</p>
                <div className="mt-5 flex items-center justify-between text-sm">
                  <span className="text-ink-muted">Due</span>
                  <span className="font-medium text-ink">{project.due}</span>
                </div>
              </div>
            ))}
          </div>
        </AdminPanel>

        <div className="space-y-6">
          <AdminPanel title="Atelier Notes">
            <ul className="space-y-4 text-sm leading-7 text-ink-muted">
              {notes.map((note) => (
                <li key={note} className="border-b border-outline-soft/20 pb-4 last:border-b-0 last:pb-0">
                  {note}
                </li>
              ))}
            </ul>
          </AdminPanel>

          <AdminPanel className="border-brand/20 bg-brand/5" title="Pipeline Health">
            <p className="text-sm leading-7 text-ink-muted">
              Consultations are weighted toward bridal this week. Shift one senior artisan to fitting prep on Thursday.
            </p>
          </AdminPanel>
        </div>
      </div>
    </AdminShell>
  );
}
