import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-2 rounded-xs px-2.5 py-1 text-[13px] font-semibold leading-5",
  {
    variants: {
      tone: {
        neutral: "bg-quiet text-body",
        /* Has a lamp in it, so it stays plain around the glow. */
        lamp: "border border-edge bg-surface text-ink",
        error: "bg-error-soft text-error",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

function Badge({
  className,
  tone,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}

export { Badge };
