import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans font-medium tracking-[-0.01em] transition-all duration-150 ease-out active:translate-y-[0.5px] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-45",
  {
    variants: {
      variant: {
        default:
          "border border-neutral-950 bg-neutral-950 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] hover:border-neutral-800 hover:bg-neutral-800",
        outline:
          "border border-neutral-300 bg-white text-neutral-950 hover:border-neutral-950 hover:bg-neutral-50",
        outlineStrong:
          "border border-neutral-950 bg-white text-neutral-950 hover:bg-neutral-100",
        inverse:
          "border border-white bg-white text-neutral-950 hover:border-neutral-200 hover:bg-neutral-200 focus-visible:ring-white focus-visible:ring-offset-neutral-950",
        ghost:
          "border border-transparent text-neutral-700 hover:bg-neutral-100 hover:text-black",
        glass:
          "border border-white/25 bg-black/75 text-white backdrop-blur-md hover:border-white/50 hover:bg-black focus-visible:ring-white focus-visible:ring-offset-black",
      },
      size: {
        default: "h-11 px-5 text-sm rounded-[6px]",
        sm: "h-9 px-4 text-xs rounded-[5px]",
        xs: "h-8 px-3 text-xs rounded-[4px]",
        lg: "h-12 px-6 text-[15px] rounded-[6px]",
        icon: "h-8 w-8 rounded-[5px] p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const Button = React.forwardRef(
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

export { Button };
