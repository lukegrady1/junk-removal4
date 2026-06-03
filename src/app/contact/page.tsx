import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Smartphone, Mail, MapPin, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { FadeIn } from "@/components/motion/FadeIn";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact | Granite State Junk Removal",
};

const serviceAreaTowns = siteConfig.serviceAreaExtended.split(", ");

export default function ContactPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-surface-container-low py-20 md:py-32 px-6 md:px-12">
        <FadeIn>
          <div className="max-w-6xl">
            <span className="font-label text-primary-container font-bold uppercase text-[14px] tracking-[0.05em]">
              Contact Operations
            </span>
            <h1 className="mt-4 font-headline text-[48px] md:text-[72px] font-[800] tracking-[-0.04em] leading-[1.0] uppercase text-on-background">
              Ready to clear the&nbsp;way
            </h1>
            <p className="mt-6 font-body text-[18px] text-on-surface-variant max-w-2xl">
              Professional debris management and hauling services for Manchester
              and Southern New Hampshire. Use the form below to request a site
              assessment or immediate pickup.
            </p>
          </div>
        </FadeIn>
      </section>

      {/* ── Main Content ── */}
      <section className="px-6 md:px-12 py-16 md:py-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left: Form */}
          <div className="lg:col-span-7">
            <FadeIn>
              <ContactForm />
            </FadeIn>
          </div>

          {/* Right: Info panels */}
          <div className="lg:col-span-5 space-y-6">
            {/* Phone box */}
            <FadeIn delay={0.1}>
              <a
                href={siteConfig.phoneHref}
                className="block border-2 border-on-background p-6 hover:bg-surface-container-low transition-colors"
              >
                <Smartphone className="w-6 h-6 text-on-surface-variant mb-3" />
                <span className="font-label text-[14px] uppercase text-on-surface-variant tracking-[0.05em] block mb-1">
                  Call Ops
                </span>
                <span className="font-headline text-[32px] font-bold text-on-background leading-tight">
                  {siteConfig.phone}
                </span>
              </a>
            </FadeIn>

            {/* Email box */}
            <FadeIn delay={0.15}>
              <a
                href={`mailto:${siteConfig.email}`}
                className="block border-2 border-on-background p-6 hover:bg-surface-container-low transition-colors"
              >
                <Mail className="w-6 h-6 text-on-surface-variant mb-3" />
                <span className="font-label text-[14px] uppercase text-on-surface-variant tracking-[0.05em] block mb-1">
                  Email
                </span>
                <span className="font-headline text-[20px] md:text-[24px] font-bold text-on-background leading-tight break-all">
                  {siteConfig.email}
                </span>
              </a>
            </FadeIn>

            {/* Map area */}
            <FadeIn delay={0.2}>
              <div className="relative aspect-square bg-surface-container-highest border-2 border-on-background overflow-hidden group">
                <Image
                  src="/images/contact/map.webp"
                  alt="Service area map centered on Manchester, NH"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                />
                {/* Centered pin icon */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <MapPin className="w-10 h-10 text-primary-container drop-shadow-lg" />
                </div>
                {/* HQ badge */}
                <div className="absolute bottom-4 left-4 bg-on-background text-background px-4 py-2 font-label text-[12px] uppercase tracking-[0.05em] font-bold">
                  HQ: Manchester, NH
                </div>
              </div>
            </FadeIn>

            {/* Hours + Service Areas grid */}
            <FadeIn delay={0.25}>
              <div className="grid grid-cols-2 gap-6">
                {/* Hours */}
                <div>
                  <span className="font-label text-[14px] uppercase text-on-surface-variant tracking-[0.05em] block mb-3">
                    Hours of Operation
                  </span>
                  <ul className="space-y-1 font-body text-[14px] text-on-background">
                    <li>{siteConfig.hours.weekday}</li>
                    <li>{siteConfig.hours.saturday}</li>
                    <li className="text-error font-bold">
                      {siteConfig.hours.sunday}
                    </li>
                  </ul>
                </div>

                {/* Service Areas */}
                <div>
                  <span className="font-label text-[14px] uppercase text-on-surface-variant tracking-[0.05em] block mb-3">
                    Service Areas
                  </span>
                  <ul className="space-y-1 font-body text-[14px] text-on-background">
                    {serviceAreaTowns.map((town) => (
                      <li key={town}>{town}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Closing CTA ── */}
      <section className="bg-surface-container-low px-6 md:px-12 py-20 md:py-32">
        <FadeIn>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-headline text-[40px] md:text-[56px] font-[800] tracking-[-0.04em] leading-[1.0] uppercase text-on-background">
              No job too heavy
            </h2>
            <p className="mt-6 font-body text-[18px] text-on-surface-variant max-w-2xl mx-auto">
              From single appliance pickups to full-scale commercial warehouse
              cleanouts, our crew handles the logistics so you don&apos;t have
              to.
            </p>
            <div className="mt-10">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 bg-primary-container text-on-primary h-16 px-12 uppercase font-label font-bold text-[14px] tracking-widest hover:opacity-90 transition-opacity"
              >
                Request Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
