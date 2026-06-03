"use client";

import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

const services = [
  "RESIDENTIAL CLEANOUT",
  "CONSTRUCTION DEBRIS",
  "APPLIANCE REMOVAL",
  "YARD WASTE",
  "COMMERCIAL SERVICE",
] as const;

const inputStyles =
  "h-14 w-full bg-surface border-2 border-on-background px-4 font-body text-[16px] text-on-background rounded-none focus:border-primary-container focus:outline-none transition-colors";

const labelStyles =
  "font-label text-[14px] uppercase text-on-surface-variant tracking-[0.05em] mb-2 block";

export function ContactForm() {
  return (
    <form className="space-y-6">
      {/* Name + Phone row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className={labelStyles}>
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className={inputStyles}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelStyles}>
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            className={inputStyles}
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className={labelStyles}>
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className={inputStyles}
        />
      </div>

      {/* Service */}
      <div>
        <label htmlFor="service" className={labelStyles}>
          Service
        </label>
        <select
          id="service"
          name="service"
          required
          className={cn(inputStyles, "appearance-none cursor-pointer")}
          defaultValue=""
        >
          <option value="" disabled>
            Select a service
          </option>
          {services.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className={labelStyles}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={cn(
            inputStyles,
            "h-auto py-3 resize-none"
          )}
        />
      </div>

      {/* Submit */}
      <div>
        <button
          type="submit"
          className="w-full md:w-auto h-16 px-12 bg-primary-container text-on-primary uppercase font-label font-bold text-[14px] tracking-widest inline-flex items-center justify-center gap-3 hover:opacity-90 transition-opacity rounded-none cursor-pointer"
        >
          Haul it away
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </form>
  );
}
