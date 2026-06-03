import type { Metadata } from "next";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export const metadata: Metadata = {
  title: "About | Granite State Junk Removal",
};

const stats = [
  { number: "12", label: "Years hauling junk" },
  { number: "8400+", label: "Loads cleared out" },
  { number: "24", label: "Towns covered in NH" },
];

const values = [
  {
    num: "01",
    title: "One Flat Price",
    description:
      "We provide clear, all-inclusive pricing before we touch a single item. You will never see a surprise fuel surcharge or labor fee on your final bill.",
  },
  {
    num: "02",
    title: "Property Respect",
    description:
      "Our crew treats your home or office like it is our own. We use floor protection and careful maneuvering to ensure your walls and doorways remain untouched.",
  },
  {
    num: "03",
    title: "Recycling Focus",
    description:
      "We do not just dump everything in a landfill. We actively sort every load to ensure that metal, wood, and electronics are directed to the proper recycling facilities.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-16 pb-24 px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <FadeIn>
            <div className="max-w-xl">
              <h1 className="font-headline text-[48px] md:text-[72px] font-[800] tracking-[-0.04em] leading-[1.0] uppercase text-on-background">
                Hard work. No shortcuts.
              </h1>
              <p className="mt-8 font-body text-[16px] text-on-surface-variant leading-relaxed">
                We started in Manchester with one truck and a simple goal to
                provide the most reliable junk removal service in New Hampshire.
                Our story is not complicated. We saw a need for a hauling
                company that actually shows up on time and treats your property
                with respect.
              </p>
              <p className="mt-6 font-body text-[16px] text-on-surface-variant leading-relaxed">
                Today, Granite State Junk Removal has grown but our approach
                remains exactly the same. We handle the heavy lifting so you do
                not have to. No hidden fees. No excuses. Just clean spaces.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="relative">
              <div className="border-2 border-on-background overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/images/about/crew.webp"
                    alt="Granite State Junk Removal crew"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    preload
                  />
                </div>
              </div>
              <div className="absolute bottom-6 left-6 bg-primary-container text-on-primary px-6 py-4">
                <p className="font-label text-[12px] uppercase tracking-[0.05em]">
                  Founded in
                </p>
                <p className="font-headline text-[18px] font-[800] uppercase">
                  Manchester, NH
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Stats Row */}
      <section className="bg-on-background px-6 md:px-12 py-20">
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`border-2 border-primary-container p-8 md:p-12 ${
                  i < stats.length - 1 ? "md:border-r-0" : ""
                }`}
              >
                <p className="font-headline text-[48px] md:text-[72px] font-[800] tracking-[-0.04em] leading-[1.0] text-primary-fixed">
                  {stat.number}
                </p>
                <p className="mt-4 font-label text-[14px] uppercase tracking-[0.05em] text-surface">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* Values */}
      <section className="px-6 md:px-12 py-24">
        <FadeIn>
          <h2 className="font-headline text-[48px] md:text-[64px] font-[800] tracking-[-0.04em] leading-[1.0] uppercase text-on-background">
            The Granite Standards
          </h2>
        </FadeIn>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value) => (
            <FadeIn key={value.num} delay={0.1}>
              <div className="bg-surface-container-lowest border-2 border-on-background p-8 h-full">
                <p className="font-label text-[14px] text-primary-container uppercase tracking-[0.05em]">
                  {value.num}
                </p>
                <h3 className="mt-4 font-headline text-[24px] font-[800] tracking-[-0.03em] uppercase text-on-background">
                  {value.title}
                </h3>
                <p className="mt-4 font-body text-[16px] text-on-surface-variant leading-relaxed">
                  {value.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <ClosingCTA heading="Ready to clear the clutter?" />
    </>
  );
}
