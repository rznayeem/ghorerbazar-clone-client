import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide transition-colors whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "border-transparent bg-[#1e1e1e] text-white",
        primary: "border-transparent bg-[var(--primary-color)] text-[#1e1e1e]",
        warm: "border-[#ffd9bd] bg-[#fff4eb] text-[#b84e0a]",
        success: "border-emerald-200 bg-emerald-50 text-[#168755]",
        indigo: "border-indigo-200 bg-indigo-50 text-indigo-700",
        purple: "border-purple-200 bg-purple-50 text-purple-700",
        destructive: "border-red-200 bg-red-50 text-red-700",
        outline: "border-[#e8ddd2] bg-white text-[#5a5550]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
