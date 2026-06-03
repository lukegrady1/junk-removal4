"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

type MobileNavProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "tween", duration: 0.3 }}
          className="fixed inset-0 bg-surface z-40 flex flex-col"
        >
          {/* Close button */}
          <div className="flex justify-end p-6">
            <button onClick={onClose} aria-label="Close menu">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Nav links */}
          <nav className="flex flex-col items-center justify-center flex-1 gap-8">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="font-[family-name:var(--font-label)] text-[24px] uppercase tracking-[0.05em] font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Bottom CTA */}
          <div className="flex flex-col items-center gap-4 pb-12 px-6">
            <a
              href={siteConfig.phoneHref}
              className="font-[family-name:var(--font-label)] text-[16px] font-bold"
            >
              {siteConfig.phone}
            </a>
            <Link
              href="/contact"
              onClick={onClose}
              className="bg-primary-container text-on-primary px-10 py-5 uppercase font-[family-name:var(--font-label)] text-[14px] font-bold tracking-[0.05em] inline-flex items-center justify-center w-full text-center"
            >
              Haul it away
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
