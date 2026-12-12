import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      className={cn(
        "flex min-h-[84px] w-full rounded-xl border border-[#e8ddd2] bg-white px-3.5 py-2.5 text-sm text-[#1e1e1e] placeholder:text-[#8c8279] focus:outline-none focus:border-[var(--primary-color)] focus:ring-2 focus:ring-[#ff9149]/20 disabled:cursor-not-allowed disabled:opacity-50 transition-all",
        className
      )}
      ref={ref}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";

export { Textarea };
