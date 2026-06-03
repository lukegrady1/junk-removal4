import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { StatementBand } from "@/components/sections/StatementBand";
import { Process } from "@/components/sections/Process";
import { GalleryMosaic } from "@/components/sections/GalleryMosaic";
import { Testimonials } from "@/components/sections/Testimonials";
import { Guarantee } from "@/components/sections/Guarantee";
import { FAQ } from "@/components/sections/FAQ";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <ServicesGrid />
      <StatementBand />
      <Process />
      <GalleryMosaic />
      <Testimonials />
      <Guarantee />
      <FAQ />
      <ClosingCTA />
    </main>
  );
}
