import type { Metadata } from "next";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export const metadata: Metadata = {
  title: "Gallery | Granite State Junk Removal",
};

const tiles = [
  {
    src: "/images/gallery/dumpster-debris.webp",
    alt: "Full dumpster loaded with debris",
    className: "col-span-2 row-span-2",
  },
  {
    src: "/images/gallery/metal-scrap.webp",
    alt: "Metal scrap pile ready for recycling",
    className: "col-span-1 row-span-2",
  },
  {
    src: "/images/gallery/work-gloves.webp",
    alt: "Heavy-duty work gloves",
    className: "col-span-1 row-span-1",
  },
  {
    src: "/images/gallery/cleared-yard.webp",
    alt: "Cleared residential yard",
    className: "col-span-2 row-span-1",
  },
  {
    src: "/images/gallery/empty-warehouse.webp",
    alt: "Empty warehouse after cleanout",
    className: "col-span-2 row-span-2",
  },
  {
    src: "/images/gallery/e-waste.webp",
    alt: "Electronic waste sorted for recycling",
    className: "col-span-1 row-span-2",
  },
  {
    src: "/images/gallery/chain-hook.webp",
    alt: "Industrial chain hook",
    className: "col-span-1 row-span-1",
  },
  {
    src: "/images/gallery/empty-garage.webp",
    alt: "Empty garage after full cleanout",
    className: "col-span-2 row-span-1",
  },
];

export default function GalleryPage() {
  return (
    <>
      <main className="pt-16 pb-24 px-6 md:px-12">
        <FadeIn>
          <div className="max-w-4xl">
            <p className="font-label text-[14px] text-primary uppercase tracking-[0.05em]">
              Job Archive 2024
            </p>
            <h1 className="mt-4 font-headline text-[48px] md:text-[72px] font-[800] tracking-[-0.04em] leading-[1.0] uppercase text-on-background">
              Proven Results.
            </h1>
            <p className="mt-6 font-body text-[18px] text-on-surface-variant max-w-2xl">
              A visual record of completed hauls and cleared spaces across
              Southern New Hampshire.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 auto-rows-[200px] md:auto-rows-[300px]">
            {tiles.map((tile) => (
              <div
                key={tile.src}
                className={`relative overflow-hidden border-r border-b border-on-background group ${tile.className}`}
              >
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 16vw"
                  className="object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        </FadeIn>
      </main>

      <ClosingCTA heading="Ready to clear your space?" />
    </>
  );
}
