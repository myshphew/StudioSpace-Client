"use client";

import { useState } from "react";
import { api, errorMessage } from "@/lib/api";
import { refreshBookings } from "@/lib/refresh";
import type { Booking, Studio } from "@/lib/types";
import type { BookingChoice } from "@/components/booking/use-booking-choice";

/** Sends the chosen time to the host, for the dialog and for the sheet on phones. */
export function useBookingRequest(studio: Studio, choice: BookingChoice) {
  // Kept here, so closing the dialog by accident doesn't lose the message.
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");

  /** Gives back the booking, or null when it didn't work. Then `problem` says why. */
  const send = async () => {
    const { date, startMin, hours } = choice;
    if (date === null || startMin === null) return null;
    setBusy(true);
    setProblem("");
    let sent: Booking | null = null;
    try {
      const { booking } = await api<{ booking: Booking }>("/bookings", {
        method: "POST",
        body: { studioId: studio.id, date, startMin, hours, message: message.trim() },
      });
      sent = booking;
      setMessage("");
      void refreshBookings();
    } catch (error) {
      setProblem(errorMessage(error));
      // Someone may have just taken this time, so show what's really free.
      await choice.reload().catch(() => undefined);
    }
    setBusy(false);
    return sent;
  };

  return { message, setMessage, busy, problem, clearProblem: () => setProblem(""), send };
}

export type BookingRequest = ReturnType<typeof useBookingRequest>;
