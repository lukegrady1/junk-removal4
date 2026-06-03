export function TrustStrip() {
  const items = [
    "4.9 STARS",
    "HAULING SINCE 2010",
    "LICENSED AND INSURED",
    "FLAT UPFRONT PRICING",
  ];

  return (
    <section className="bg-on-background text-surface py-4 px-6 md:px-12">
      <div className="flex flex-wrap justify-around md:justify-start md:space-x-12">
        {items.map((item) => (
          <span
            key={item}
            className="font-label text-[14px] uppercase tracking-[0.05em] py-1"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
