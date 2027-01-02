"use client";

import { useEffect, useRef } from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { ChevronLeft, X } from "lucide-react";
import { DialogOverlay } from "@/components/ui/dialog";

const HEADER_BUTTON =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-xs text-muted transition-colors hover:bg-quiet hover:text-ink focus-visible:-outline-offset-2";

/**
 * A panel that slides up from the bottom, for phones. The title and the footer
 * stay in place, and what is between them scrolls.
 */
export function Sheet({
  open,
  onOpenChange,
  title,
  onBack,
  footer,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  /** Shows an arrow before the title, for a sheet with more than one step. */
  onBack?: () => void;
  footer?: React.ReactNode;
  children: React.ReactNode;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const shownTitle = useRef(title);
  const opener = useRef<HTMLElement | null>(null);

  // A new step starts at its top, and screen readers hear its name.
  useEffect(() => {
    if (shownTitle.current === title) return;
    shownTitle.current = title;
    body.current?.scrollTo({ top: 0 });
    heading.current?.focus({ preventScroll: true });
  }, [title]);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogOverlay />
        <DialogPrimitive.Content
          // Lets the sheet scroll by itself. See providers.tsx.
          data-lenis-prevent
          aria-describedby={undefined}
          // The keyboard would cover half the sheet if the first field took the focus.
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            opener.current = document.activeElement as HTMLElement | null;
            heading.current?.focus({ preventScroll: true });
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            opener.current?.focus({ preventScroll: true });
          }}
          className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[calc(100dvh-3.5rem)] w-full max-w-xl flex-col overflow-clip rounded-t-xl bg-surface shadow-dropdown outline-none anim-rise"
        >
          <div className="flex shrink-0 items-center gap-1 pb-1 pl-5 pr-2 pt-2.5">
            {onBack ? (
              <button
                type="button"
                onClick={onBack}
                aria-label="Back"
                className={`-ml-3 ${HEADER_BUTTON}`}
              >
                <ChevronLeft className="size-5" aria-hidden />
              </button>
            ) : null}
            <DialogPrimitive.Title
              ref={heading}
              tabIndex={-1}
              className="min-w-0 flex-1 font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-ink outline-none"
            >
              {title}
            </DialogPrimitive.Title>
            <DialogPrimitive.Close className={HEADER_BUTTON} aria-label="Close">
              <X className="size-4" aria-hidden />
            </DialogPrimitive.Close>
          </div>
          <div
            ref={body}
            // `relative` keeps hidden screen reader text inside the part that scrolls.
            className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6 pt-2"
          >
            {children}
          </div>
          {footer ? (
            <div className="flex shrink-0 items-center gap-3 border-t border-line px-5 py-3">
              {footer}
            </div>
          ) : null}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
