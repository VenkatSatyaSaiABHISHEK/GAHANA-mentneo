import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "../../lib/utils";

const Slider = React.forwardRef(({ className, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn(
      "relative flex w-full touch-none select-none items-center py-2",
      className
    )}
    {...props}
  >
    <SliderPrimitive.Track className="relative h-1 w-full grow overflow-hidden rounded-[2px] bg-neutral-200">
      <SliderPrimitive.Range className="absolute h-full bg-neutral-950" />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb className="relative block h-5 w-3 cursor-grab rounded-[2px] border border-neutral-950 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.22)] transition-colors duration-150 after:absolute after:inset-y-1 after:left-1/2 after:w-px after:-translate-x-1/2 after:bg-neutral-400 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 active:cursor-grabbing disabled:pointer-events-none disabled:opacity-45" />
  </SliderPrimitive.Root>
));
Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
