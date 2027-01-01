"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { toast } from "sonner";
import type { Booking } from "@/lib/types";
import { download, errorMessage } from "@/lib/api";
import { Button } from "@/components/ui/button";

/** Downloads the PDF invoice. Only confirmed bookings have one, also after the session. */
export function InvoiceButton({
  booking,
  label,
  className,
}: {
  booking: Booking;
  label: string;
  className?: string;
}) {
  const [busy, setBusy] = useState(false);
  if (booking.status !== "confirmed" && booking.status !== "completed") return null;

  const save = async () => {
    setBusy(true);
    try {
      await download(`/bookings/${booking.id}/invoice`, `StudioSpace-${booking.reference}.pdf`);
      toast.success("Invoice downloaded.");
    } catch (error) {
      toast.error(errorMessage(error));
    }
    setBusy(false);
  };

  return (
    <Button
      variant="secondary"
      size="sm"
      disabled={busy}
      onClick={save}
      aria-label={label}
      className={className}
    >
      <Download className="size-4" aria-hidden />
      {busy ? "Preparing..." : "Download Invoice"}
    </Button>
  );
}
