"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/cn";
import { MobileNav } from "./MobileNav";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-16 bg-surface border-b-2 border-on-background z-50 flex items-center justify-between px-6 md:px-16">
        {/* Logo */}
        <Link
          href="/"
          className="font-[family-name:var(--font-headline)] uppercase text-[32px] font-black tracking-tighter leading-none"
        >
          GRANITE STATE
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center h-full">
          {siteConfig.nav.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "h-full flex items-center px-4 font-[family-name:var(--font-label)] text-[14px] uppercase tracking-[0.05em] font-medium transition-colors",
                  isActive
                    ? "text-primary border-b-2 border-primary"
                    : "text-on-surface-variant hover:bg-primary hover:text-on-primary"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <a
            href={siteConfig.phoneHref}
            className="hidden lg:block font-[family-name:var(--font-label)] text-[14px] font-bold"
          >
            {siteConfig.phone}
          </a>
          <Link
            href="/contact"
            className="hidden md:inline-flex bg-primary-container text-on-primary px-6 py-3 uppercase font-[family-name:var(--font-label)] text-[14px] items-center"
          >
            Haul it away
          </Link>
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
