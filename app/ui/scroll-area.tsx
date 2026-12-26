"use client";

import * as React from "react";
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
import { motion } from "framer-motion";
// Adapted from shadcn/ui (Base UI Scroll Area).

function ScrollArea({
  className,
  children,
  ...props
}: ScrollAreaPrimitive.Root.Props) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={`relative min-h-0 ${className ?? ""}`}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        render={<motion.div layoutScroll />}
        data-slot="scroll-area-viewport"
        className="size-full overscroll-contain focus-visible:outline-offset-[-1px]"
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}

function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: ScrollAreaPrimitive.Scrollbar.Props) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      data-orientation={orientation}
      orientation={orientation}
      className={`absolute right-0 top-0 bottom-0 flex w-1 touch-none select-none transition-opacity data-[scrolling]:opacity-100 hover:opacity-100 opacity-0 ${className ?? ""}`}
      {...props}
    >
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        className="relative flex-1 bg-current opacity-25 rounded-full"
      />
    </ScrollAreaPrimitive.Scrollbar>
  );
}

export { ScrollArea, ScrollBar };
