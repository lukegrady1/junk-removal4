import Image from "next/image";

const services = [
  {
    label: "Furniture removal",
    description: "Sofas, mattresses, desks—gone in minutes.",
    image: "/images/home/furniture.webp",
    alt: "Furniture being removed",
  },
  {
    label: "Garage cleanouts",
    description: "Reclaim your parking spot and storage space.",
    image: "/images/home/garage.webp",
    alt: "Garage cleanout in progress",
  },
  {
    label: "Construction debris",
    description: "Drywall, lumber, tile—we haul the heavy stuff.",
    image: "/images/home/construction.webp",
    alt: "Construction debris removal",
  },
  {
    label: "Single-item pickup",
    description: "One call, one item, one flat price.",
    image: "/images/home/single-item.webp",
    alt: "Single item pickup",
  },
];

export function ServicesGrid() {
  return (
    <section className="px-6 md:px-12 py-20">
      <h2 className="font-headline text-[32px] font-bold uppercase text-on-background mb-12">
        Professional Disposal Services
      </h2>

      <div className="service-grid grid grid-cols-1 md:grid-cols-12 border-t-2 border-l-2 border-on-background">
        {/* Left column — featured service */}
        <div className="md:col-span-7 border-r-2 border-b-2 border-on-background p-8 flex flex-col">
          <h3 className="font-headline text-[24px] font-bold uppercase text-on-background">
            Whole-home and estate cleanouts
          </h3>
          <p className="font-body text-[18px] text-on-surface-variant mt-4 max-w-lg">
            From attic to basement, we clear every room so you can move on
            without the mess. Ideal for estates, downsizing, and foreclosures.
          </p>
          <div className="relative w-full aspect-[16/10] mt-8 overflow-hidden">
            <Image
              src="/images/home/cleanout-room.webp"
              alt="Whole-home cleanout in progress"
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Right 2x2 grid */}
        <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.label}
              className="border-r-2 border-b-2 border-on-background p-6 flex flex-col"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 20vw"
                  className="object-cover"
                />
              </div>
              <h3 className="font-headline text-[18px] font-bold uppercase text-on-background mt-4">
                {service.label}
              </h3>
              <p className="font-body text-[14px] text-on-surface-variant mt-2">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
