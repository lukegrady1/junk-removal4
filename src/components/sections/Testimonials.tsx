import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 border-y-2 border-on-background">
      {/* Testimonial 1 */}
      <div className="bg-surface-container p-12 md:border-r-2 border-on-background">
        <Quote className="w-10 h-10 text-on-surface-variant mb-6" />
        <blockquote className="font-headline text-[32px] italic text-on-background leading-tight">
          Cleared out my whole garage in under two hours. Professional, fast,
          and the price was exactly what they quoted.
        </blockquote>
        <p className="font-label uppercase font-bold text-on-surface-variant mt-8 tracking-[0.05em]">
          &mdash; SARAH M., MANCHESTER
        </p>
      </div>

      {/* Testimonial 2 */}
      <div className="bg-surface p-12">
        <Quote className="w-10 h-10 text-on-surface-variant mb-6" />
        <blockquote className="font-headline text-[32px] italic text-on-background leading-tight">
          Highest quality service in NH. They handled my estate cleanout with
          total respect and efficiency. Highly recommend.
        </blockquote>
        <p className="font-label uppercase font-bold text-on-surface-variant mt-8 tracking-[0.05em]">
          &mdash; JAMES K., NASHUA
        </p>
      </div>
    </section>
  );
}
