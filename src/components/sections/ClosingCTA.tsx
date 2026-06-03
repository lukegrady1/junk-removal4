import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

interface ClosingCTAProps {
  heading?: string;
  variant?: "primary" | "dark";
}

export function ClosingCTA({
  heading = "Ready to reclaim your space?",
  variant = "primary",
}: ClosingCTAProps) {
  return (
    <section
      className={
        variant === "primary"
          ? "bg-primary-container text-on-primary py-24 text-center px-6"
          : "bg-on-background text-surface py-24 text-center px-6"
      }
    >
      <h2 className="font-headline text-[36px] md:text-[72px] uppercase font-[800] tracking-tight leading-tight">
        {heading}
      </h2>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-8">
        <a
          href={siteConfig.phoneHref}
          className="font-headline text-[32px] font-black"
        >
          {siteConfig.phone}
        </a>
        <Link
          href="/contact"
          className="bg-on-background text-surface px-10 py-5 uppercase font-label text-[14px] inline-block hover:opacity-90 transition-opacity"
        >
          Haul it away
        </Link>
      </div>
    </section>
  );
}
