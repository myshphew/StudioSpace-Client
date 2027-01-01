"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Maximize2 } from "lucide-react";
import useSWR from "swr";
import type { Booking, StudioPage } from "@/lib/types";
import { bookingHref } from "@/lib/bookings";
import { formatDate, formatRange } from "@/lib/format";
import { InvoiceButton } from "@/components/booking/invoice-button";
import { Lamp } from "@/components/lamp";
import { BookingStatusBadge } from "@/components/status";
import { StudioDrawing } from "@/components/account/studio-drawing";
import { StudioImage } from "@/components/studio/studio-image";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

/** The booking that comes first, beside a room drawn for that kind of studio. */
export function NextBooking({
  booking,
  isHost,
  ownCategory,
}: {
  booking: Booking;
  /** It is at the signed-in person's own studio. */
  isHost: boolean;
  /** The category of that studio. */
  ownCategory: string | undefined;
}) {
  // A booking doesn't say what kind of studio it is for. The studio may be gone by now.
  const { data, error } = useSWR<StudioPage>(
    isHost ? null : `/studios/${encodeURIComponent(booking.studioId)}`,
    { shouldRetryOnError: false },
  );
  const category = isHost
    ? (ownCategory ?? "")
    : (data?.studio.category ?? (error ? "" : undefined));

  const person = isHost
    ? { name: booking.creatorName, email: booking.creatorEmail }
    : { name: booking.hostName, email: booking.hostEmail };

  return (
    <section
      aria-labelledby="next-booking"
      className="relative overflow-hidden rounded-lg bg-quiet @min-[50rem]:grid @min-[50rem]:grid-cols-[minmax(0,1fr)_clamp(320px,40%,400px)]"
    >
      {/* Where there is no space for the drawing, only its lamp. */}
      <Lamp
        lit
        cord={14}
        className="absolute right-6 top-0 w-14 @2xl:right-10 @2xl:w-20 @min-[50rem]:hidden"
      />

      <div className="flex flex-col items-start px-5 py-6 @2xl:px-10 @2xl:py-9">
        <h2 id="next-booking" className="font-semibold text-body">
          {isHost ? "Next at your studio" : "Your next booking"}
        </h2>
        <p className="mt-3.5 font-display text-3xl font-bold leading-[1.08] tracking-[-0.04em] text-ink @2xl:text-[40px]">
          <span className="block pr-16 @2xl:pr-0">
            {formatDate(booking.date, { weekday: "long", month: "short", day: "numeric" })}
          </span>
          <span className="block">{formatRange(booking)}</span>
        </p>

        <div className="mt-6.5 grid w-full grid-cols-[64px_minmax(0,1fr)] items-center gap-x-3.5 gap-y-2.5 @2xl:grid-cols-[96px_minmax(0,1fr)] @2xl:gap-x-4.5">
          <div className="@2xl:row-span-2">
            <StudioPhoto booking={booking} />
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <Link
              href={`/studios/${booking.studioId}`}
              className="min-w-0 break-words font-display text-xl font-bold leading-tight tracking-[-0.025em] text-ink underline-offset-4 hover:underline"
            >
              {booking.studioName}
            </Link>
            <BookingStatusBadge status={booking.status} />
          </div>
          <div className="col-span-full flex min-w-0 flex-col gap-1.5 text-[15px] text-body @2xl:col-span-1">
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden />
              <span className="min-w-0 break-words">{booking.address || booking.studioArea}</span>
            </p>
            {person.email ? (
              <p className="flex items-start gap-2">
                <Mail className="mt-0.5 size-4 shrink-0 text-muted" aria-hidden />
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  {person.name},{" "}
                  <a href={`mailto:${person.email}`} className="underline underline-offset-4">
                    {person.email}
                  </a>
                </span>
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-6.5 flex flex-wrap gap-2.5">
          <Button asChild variant="dark" size="sm">
            <Link href={bookingHref(booking, isHost)}>View Booking</Link>
          </Button>
          <InvoiceButton booking={booking} label={`Download invoice for ${booking.studioName}`} />
        </div>
      </div>

      <StudioDrawing category={category} className="hidden @min-[50rem]:block" />
    </section>
  );
}

/** A small photo that opens the whole one. */
function StudioPhoto({ booking }: { booking: Booking }) {
  const frame = "relative block size-16 overflow-hidden rounded-[8px] bg-page @2xl:size-24";
  if (!booking.studioImage) {
    return (
      <span className={frame}>
        <StudioImage src={null} alt="" />
      </span>
    );
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`See the photo of ${booking.studioName}`}
          className={`${frame} group`}
        >
          <StudioImage
            src={booking.studioImage}
            alt=""
            sizes="96px"
            className="object-cover transition-opacity duration-200 group-hover:opacity-85"
          />
          <span
            className="absolute bottom-1 right-1 flex size-5.5 items-center justify-center rounded-xs bg-brand-charcoal text-brand-canvas @2xl:bottom-1.5 @2xl:right-1.5 @2xl:size-6.5"
            aria-hidden
          >
            <Maximize2 className="size-3.5" />
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl" aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>{booking.studioName}</DialogTitle>
        </DialogHeader>
        <Image
          src={booking.studioImage}
          alt={`${booking.studioName}, photo`}
          width={1200}
          height={900}
          sizes="(min-width: 720px) 624px, 92vw"
          className="h-auto max-h-[calc(100dvh-14rem)] w-full rounded-md bg-quiet object-contain"
        />
        <DialogFooter>
          <Button asChild variant="secondary" size="sm">
            <Link href={`/studios/${booking.studioId}`}>View Studio</Link>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
