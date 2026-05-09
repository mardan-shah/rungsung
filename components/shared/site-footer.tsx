import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="w-full bg-paper-soft pb-12 pt-24">
      <div className="flex w-full flex-col items-center px-8 text-center">
        <div className="mb-8 block font-script text-2xl text-ink">Rungsang</div>
        <div className="mb-16 flex flex-wrap justify-center gap-8 font-body text-[10px] uppercase tracking-[0.2em]">
          <Link className="text-ink/60 transition-colors duration-300 hover:text-[#ef3d70]" href="/gallery">
            Gallery
          </Link>
          <Link className="text-ink/60 transition-colors duration-300 hover:text-[#ef3d70]" href="/shipping-and-returns">
            Shipping &amp; Returns
          </Link>
          <Link className="text-ink/60 transition-colors duration-300 hover:text-[#ef3d70]" href="/privacy-policy">
            Privacy Policy
          </Link>
          <Link className="text-ink/60 transition-colors duration-300 hover:text-[#ef3d70]" href="/contact-us">
            Contact Us
          </Link>
        </div>
        <p className="font-body text-[10px] uppercase tracking-[0.2em] text-ink/60">
          Copyright 2024 Rungsang Atelier. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
