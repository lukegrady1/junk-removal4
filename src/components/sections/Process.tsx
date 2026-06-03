"use client";

const steps = [
  {
    number: "01",
    name: "Show us",
    description:
      "Walk us through the project or send photos for an instant assessment.",
  },
  {
    number: "02",
    name: "Lock in price",
    description:
      "Receive a firm, flat quote. The price we say is the price you pay.",
  },
  {
    number: "03",
    name: "We carry out",
    description:
      "Our crew does all the heavy lifting. You don\u2019t have to lift a finger.",
  },
  {
    number: "04",
    name: "We sweep",
    description:
      "We leave your space debris-free and ready for whatever\u2019s next.",
  },
];

export function Process() {
  return (
    <section className="px-6 md:px-12 py-20">
      <h2 className="font-headline text-[32px] font-bold uppercase text-on-background mb-12">
        The Method
      </h2>

      <div className="border-t-2 border-on-background">
        {steps.map((step) => (
          <div
            key={step.number}
            className="group grid grid-cols-12 items-center border-b-2 border-on-background py-6 px-4 hover:bg-primary hover:text-on-primary transition-colors cursor-default"
          >
            <div className="col-span-2">
              <span className="font-headline text-[72px] text-primary group-hover:text-on-primary transition-colors leading-none">
                {step.number}
              </span>
            </div>
            <div className="col-span-3">
              <span className="font-headline text-[32px] uppercase">
                {step.name}
              </span>
            </div>
            <div className="col-span-7">
              <p className="font-body text-[18px]">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
