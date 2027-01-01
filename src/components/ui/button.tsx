import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-semibold tracking-[-0.01em] transition-colors duration-200 ease-[var(--ease-standard)] disabled:pointer-events-none disabled:opacity-55 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
  {
    variants: {
      variant: {
        primary: "bg-brand-orange text-brand-charcoal hover:bg-[#f25d27] active:bg-[#e65521]",
        secondary: "border border-edge bg-transparent text-ink hover:bg-quiet hover:border-muted",
        dark: "bg-strong text-on-strong hover:bg-strong/85",
        ghost: "bg-transparent text-ink hover:bg-quiet active:bg-line",
        /* These two sit on a background that never changes, so they don't either. */
        onDark: "bg-brand-canvas text-brand-charcoal hover:bg-white",
        onOrange: "bg-brand-charcoal text-brand-canvas hover:bg-brand-charcoal/85",
        link: "text-ink underline-offset-4 hover:underline !px-0 !h-auto",
      },
      size: {
        sm: "h-10 px-4 text-[13px]",
        md: "h-12 px-6",
        lg: "h-13 px-7",
        icon: "size-10 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
