import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff9149]/50 focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-[#1e1e1e] text-white hover:bg-[#ff9149] hover:text-[#1e1e1e] shadow-xs",
        primary:
          "bg-[var(--primary-color)] text-white hover:bg-[#e6762e] shadow-sm",
        secondary:
          "bg-[#fdf6ee] text-[#1e1e1e] border border-[#e8ddd2] hover:border-[#ff9149] hover:bg-[#fff4eb] hover:text-[#b84e0a]",
        outline:
          "border-2 border-[#e8ddd2] bg-white text-[#1e1e1e] hover:border-[#ff9149] hover:bg-[#fff4eb] hover:text-[#b84e0a]",
        outlinePrimary:
          "border-2 border-[var(--primary-color)] bg-white text-[var(--primary-color)] hover:bg-[#fff4eb]",
        ghost: "text-[#5a5550] hover:bg-[#fdf6ee] hover:text-[#1e1e1e]",
        destructive: "bg-red-600 text-white hover:bg-red-700 shadow-xs",
        link: "text-[#b84e0a] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-lg px-3 text-xs",
        lg: "h-12 rounded-xl px-6 text-sm",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
