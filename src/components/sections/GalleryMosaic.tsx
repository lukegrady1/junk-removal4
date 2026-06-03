import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function GalleryMosaic() {
  return (
    <section className="bg-on-background">
      <div className="flex">
        <div className="relative w-1/4 aspect-square border-2 border-on-background overflow-hidden">
          <Image
            src="/images/home/work-boots.webp"
            alt="Work boots on a job site"
            fill
            sizes="25vw"
            className="object-cover"
          />
        </div>
        <div className="relative w-2/4 aspect-[2/1] border-2 border-on-background overflow-hidden">
          <Image
            src="/images/home/truck-wide.webp"
            alt="Junk removal truck loaded and ready"
            fill
            sizes="50vw"
            className="object-cover"
          />
        </div>
        <div className="relative w-1/4 aspect-square border-2 border-on-background overflow-hidden">
          <Image
            src="/images/home/boxes.webp"
            alt="Boxes stacked for removal"
            fill
            sizes="25vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="px-6 md:px-12 py-8">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-2 text-surface uppercase font-label text-[14px] tracking-[0.05em] hover:opacity-80 transition-opacity"
        >
          See the work
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
