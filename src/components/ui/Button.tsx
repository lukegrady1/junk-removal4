import Link from "next/link";
import { cn } from "@/lib/cn";
import { ReactNode } from "react";

const variants = {
  primary: "bg-primary-container text-on-primary hover:bg-primary",
  secondary: "bg-on-background text-surface hover:brightness-125",
  white: "bg-surface text-on-background hover:bg-on-background hover:text-surface",
  ghost: "bg-transparent text-on-surface border-2 border-on-background hover:bg-on-background hover:text-surface",
};

type ButtonProps = {
  variant?: keyof typeof variants;
  href?: string;
  children: ReactNode;
  className?: string;
  type?: "button" | "submit";
};

export function Button({ variant = "primary", href, children, className, type = "button" }: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center px-10 py-5 font-[family-name:var(--font-label)] text-[14px] uppercase tracking-[0.05em] font-bold transition-colors",
    variants[variant],
    className
  );

  if (href) {
    return <Link href={href} className={classes}>{children}</Link>;
  }

  return <button type={type} className={classes}>{children}</button>;
}
