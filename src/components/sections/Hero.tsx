import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { FadeIn } from "@/components/motion/FadeIn";

export function Hero() {
  return (
    <section className="min-h-[calc(100vh-64px)] flex flex-col justify-center px-6 md:px-12 py-16">
      <FadeIn>
        <div className="max-w-5xl">
          <h1 className="font-headline text-[48px] md:text-[72px] font-[800] tracking-[-0.04em] leading-[1.0] uppercase text-on-background">
            Heavy lifting, handled.
          </h1>
          <p className="mt-6 font-body text-[18px] text-on-surface-variant max-w-2xl">
            Flat-priced junk removal and real muscle for homes and businesses
            across the Granite State.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-8">
            <Link
              href="/contact"
              className="bg-primary-container text-on-primary px-10 py-5 uppercase font-label text-[14px] inline-block hover:opacity-90 transition-opacity"
            >
              Haul it away
            </Link>
            <a
              href={siteConfig.phoneHref}
              className="font-headline text-[32px] font-black text-on-background"
            >
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={0.2}>
        <div className="relative w-full aspect-[21/9] mt-16 overflow-hidden">
          <Image
            src="/images/home/hero-truck.webp"
            alt="Professional crew loading a box truck in a driveway"
            fill
            sizes="100vw"
            className="object-cover"
            preload
          />
        </div>
      </FadeIn>
    </section>
  );
}
