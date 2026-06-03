import { siteConfig } from "@/lib/site-config";

export function Guarantee() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 border-b-2 border-on-background">
      {/* Left — Guarantee statement */}
      <div className="p-16 md:border-r-2 border-on-background">
        <h2 className="font-headline text-[32px] font-bold uppercase text-on-background mb-6">
          The Granite Guarantee
        </h2>
        <p className="font-body text-[18px] text-on-surface-variant leading-relaxed">
          We promise a flat, upfront price and a spotless clean-up every time.
          If we don&apos;t leave your space better than we found it, the labor
          is on us.
        </p>
      </div>

      {/* Right — Credentials & Sustainability */}
      <div className="p-16 bg-surface-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
          <div>
            <h3 className="font-label text-[14px] uppercase font-bold tracking-[0.05em] text-on-background mb-4">
              Credentials
            </h3>
            <ul className="space-y-3">
              {siteConfig.credentials.map((item) => (
                <li
                  key={item}
                  className="font-body text-[16px] text-on-surface-variant"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-label text-[14px] uppercase font-bold tracking-[0.05em] text-on-background mb-4">
              Sustainability
            </h3>
            <ul className="space-y-3">
              {siteConfig.sustainability.map((item) => (
                <li
                  key={item}
                  className="font-body text-[16px] text-on-surface-variant"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
