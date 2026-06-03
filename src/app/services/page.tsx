import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export const metadata: Metadata = {
  title: "Services | Granite State Junk Removal",
};

const services = [
  {
    title: "Whole-home and estate cleanouts",
    image: "/images/services/estate-cleanout.webp",
    description:
      "Complete removal of all unwanted items from residential properties. We specialize in managing large scale transitions with efficiency and respect for the property owner's requirements.",
  },
  {
    title: "Furniture and appliance removal",
    image: "/images/services/furniture-appliance.webp",
    description:
      "Safe extraction of heavy appliances and bulk furniture. Our team handles the logistical challenge of moving oversized units through tight spaces without damage to your interior surfaces.",
  },
  {
    title: "Garage and basement and attic clear-outs",
    image: "/images/services/garage-basement.webp",
    description:
      "Systematic clearing of storage areas. We remove years of accumulated debris from secondary spaces, restoring functional square footage to your home or commercial facility.",
  },
  {
    title: "Construction and demolition debris",
    image: "/images/services/construction-debris.webp",
    description:
      "Post-construction cleanup for contractors and homeowners. We haul away drywall, wood framing, concrete, and roofing materials quickly to keep your job site safe and operational.",
  },
  {
    title: "Yard waste and shed removal",
    image: "/images/services/yard-waste.webp",
    description:
      "Removal of landscape debris and outdoor structures. From fallen branches to complete demolition of old sheds and decks, we provide full-service exterior clearing.",
  },
  {
    title: "Single-item pickup",
    image: "/images/services/single-item.webp",
    description:
      "No job is too small for our professional crew. Whether it's a single sofa or a lone treadmill, we provide the same level of engineered professionalism to every service call.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <main className="pt-16 pb-24 px-6 md:px-12">
        <FadeIn>
          <div className="max-w-4xl">
            <h1 className="font-headline text-[48px] md:text-[72px] font-[800] tracking-[-0.04em] leading-[1.0] uppercase text-on-background">
              Industrial Strength Services
            </h1>
            <p className="mt-6 font-body text-[18px] text-on-surface-variant max-w-2xl">
              Professional junk removal built for every scale of job across
              Southern New Hampshire.
            </p>
          </div>
        </FadeIn>

        <div className="mt-24 space-y-32">
          {services.map((service, i) => (
            <FadeIn key={service.title} delay={0.1}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative w-full aspect-video overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover grayscale contrast-125"
                    />
                  </div>
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <h2 className="font-headline text-[32px] md:text-[40px] font-[800] tracking-[-0.03em] leading-[1.1] uppercase text-on-background">
                    {service.title}
                  </h2>
                  <p className="mt-4 font-body text-[16px] text-on-surface-variant leading-relaxed">
                    {service.description}
                  </p>
                  <Link
                    href="/contact"
                    className="mt-8 bg-primary-container text-on-primary px-10 py-5 uppercase font-label text-[14px] inline-block hover:opacity-90 transition-opacity"
                  >
                    Haul it away
                  </Link>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </main>

      <ClosingCTA heading="Ready for disposal" />
    </>
  );
}
