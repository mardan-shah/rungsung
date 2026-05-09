import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-paper px-5">
      <div className="max-w-xl space-y-4 text-center">
        <p className="type-eyebrow text-accent">Not found</p>
        <h1 className="type-h1 text-ink">The page you requested is not part of this atelier.</h1>
        <p className="type-body-lg text-ink-muted">
          The route may be missing, or the placeholder data for that product has not
          been generated in this seeded build.
        </p>
        <div className="flex justify-center">
          <Link className="cta-primary" href="/">
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
