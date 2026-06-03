import { cn } from "@/lib/cn";
import { ReactNode } from "react";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("max-w-screen-2xl mx-auto", className)}>
      {children}
    </div>
  );
}
