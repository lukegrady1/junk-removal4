"use client";

import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const faqs = [
  {
    question: "How do you determine pricing?",
    answer:
      "Our pricing is based on the volume of junk in the truck. We offer flat rates that include all labor, disposal fees, and taxes\u2014no hidden surcharges ever.",
  },
  {
    question: "What items do you not take?",
    answer:
      "We cannot haul hazardous materials including wet paint, oil, gasoline, or asbestos. We can provide referrals for specialized hazardous waste disposal.",
  },
  {
    question: "Are you available on weekends?",
    answer:
      "Yes, we operate Monday through Saturday from 6am to 7pm to accommodate busy residential and commercial schedules.",
  },
  {
    question: "Do I need to move items outside?",
    answer:
      "No. Our crew will remove items from wherever they are located\u2014basements, attics, or backyards. You just point, and we haul it away.",
  },
  {
    question: "How soon can you come?",
    get answer() {
      return `We often have same-day or next-day availability. Give us a call at ${siteConfig.phone} for the fastest scheduling.`;
    },
  },
];

export function FAQ() {
  return (
    <section className="px-6 md:px-12 py-20">
      <h2 className="font-headline text-[32px] font-bold uppercase text-on-background text-center mb-12">
        Frequently Asked Questions
      </h2>

      <div className="max-w-3xl mx-auto border-t-2 border-on-background">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group border-b-2 border-on-background"
          >
            <summary className="py-6 cursor-pointer flex items-center justify-between font-label uppercase font-bold text-on-background tracking-[0.05em] list-none [&::-webkit-details-marker]:hidden">
              {faq.question}
              <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180 shrink-0 ml-4" />
            </summary>
            <p className="pb-6 font-body text-[16px] text-on-surface-variant leading-relaxed">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
