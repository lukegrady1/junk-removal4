import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="bg-inverse-surface text-surface py-20 px-6 md:px-16">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Column 1 - Brand */}
        <div className="md:col-span-5">
          <h2 className="font-[family-name:var(--font-headline)] uppercase font-black tracking-tighter text-4xl md:text-5xl mb-6">
            GRANITE STATE
          </h2>
          <p className="font-[family-name:var(--font-label)] text-[12px] uppercase tracking-[0.05em] opacity-80">
            {siteConfig.license}
          </p>
          <p className="font-[family-name:var(--font-label)] text-[12px] uppercase tracking-[0.05em] opacity-80">
            {siteConfig.insurance}
          </p>
        </div>

        {/* Column 2 - Contact */}
        <div className="md:col-span-3 border-l-2 border-outline-variant/20 pl-8">
          <h3 className="font-[family-name:var(--font-label)] text-[12px] uppercase tracking-[0.05em] text-primary-fixed mb-4">
            Contact
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li>{siteConfig.address.full}</li>
          </ul>
        </div>

        {/* Column 3 - Hours & Service Area */}
        <div className="md:col-span-4 border-l-2 border-outline-variant/20 pl-8">
          <h3 className="font-[family-name:var(--font-label)] text-[12px] uppercase tracking-[0.05em] text-primary-fixed mb-4">
            Service Hours
          </h3>
          <ul className="space-y-2 text-sm">
            <li>{siteConfig.hours.weekday}</li>
            <li>{siteConfig.hours.saturday}</li>
            <li>{siteConfig.hours.sunday}</li>
          </ul>
          <p className="mt-4 text-sm">{siteConfig.serviceArea}</p>
          <p className="mt-8 opacity-50 text-sm uppercase tracking-widest">
            Built for the granite state
          </p>
        </div>
      </div>
    </footer>
  );
}
