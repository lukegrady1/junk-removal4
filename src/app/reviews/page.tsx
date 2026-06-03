import type { Metadata } from "next";
import { Star, StarHalf } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export const metadata: Metadata = {
  title: "Reviews | Granite State Junk Removal",
};

const reviews = [
  {
    name: "Lisa Pelletier",
    location: "Manchester",
    quote:
      "Professional, fast, and left the garage cleaner than when they arrived. Highly recommend for any major cleanout.",
  },
  {
    name: "James O'Brien",
    location: "Nashua",
    quote:
      "Showed up exactly on time. They handled an old piano and some heavy machinery without a single scratch on the floors. Absolute muscle.",
  },
  {
    name: "Sarah Chen",
    location: "Concord",
    quote:
      "Used them for our commercial renovation. They hauled three full truckloads in one morning. Efficiency is an understatement.",
  },
  {
    name: "Mike G.",
    location: "Derry",
    quote:
      "Best pricing in Southern NH. No hidden fees or surprise additions to the quote.",
  },
  {
    name: "Amanda Royce",
    location: "Bedford",
    quote:
      "The team was incredibly respectful and helpful. We were clearing out my late father's estate and they made a difficult day much easier. Genuine professionals.",
  },
  {
    name: "Robert Sullivan",
    location: "Londonderry",
    quote:
      "Granite State Junk Removal is the only service I use for my property management company. Reliable and consistent every time.",
  },
];

function FiveStars() {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={18}
          fill="currentColor"
          className="text-primary-container"
        />
      ))}
    </div>
  );
}

function RatingStars() {
  return (
    <div className="flex gap-1">
      {[...Array(4)].map((_, i) => (
        <Star
          key={i}
          size={28}
          fill="currentColor"
          className="text-primary-container"
        />
      ))}
      <StarHalf
        size={28}
        fill="currentColor"
        className="text-primary-container"
      />
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <>
      <main className="pt-16 pb-24 px-6 md:px-12">
        {/* Header */}
        <FadeIn>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-12">
            <div className="border-l-8 border-primary-container pl-8">
              <p className="font-label text-[14px] text-primary uppercase tracking-[0.05em]">
                Customer Satisfaction
              </p>
              <h1 className="mt-4 font-headline text-[48px] md:text-[72px] font-[800] tracking-[-0.04em] leading-[1.0] uppercase text-on-background">
                Real Results
              </h1>
            </div>
            <div className="flex items-center gap-6">
              <div>
                <RatingStars />
                <p className="mt-2 font-label text-[12px] uppercase tracking-[0.05em] text-on-surface-variant">
                  Average Google Rating
                </p>
              </div>
              <p className="font-headline text-[64px] md:text-[80px] font-[800] tracking-[-0.04em] leading-[1.0] text-on-background">
                4.9
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Reviews Masonry */}
        <FadeIn delay={0.2}>
          <div className="mt-20 columns-1 md:columns-2 lg:columns-3 gap-6">
              {reviews.map((review) => (
                <div
                  key={review.name}
                  className="mb-6 break-inside-avoid bg-surface-container-lowest border-2 border-on-background p-8"
                >
                  <FiveStars />
                  <p className="mt-4 font-body text-[16px] text-on-surface-variant leading-relaxed italic">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <p className="mt-6 font-label text-[14px] uppercase tracking-[0.05em] text-on-background">
                    {review.name}
                  </p>
                  <p className="font-label text-[12px] uppercase tracking-[0.05em] text-on-surface-variant">
                    {review.location}
                  </p>
                </div>
              ))}
          </div>
        </FadeIn>
      </main>

      <ClosingCTA heading="Join our list of satisfied customers" />
    </>
  );
}
