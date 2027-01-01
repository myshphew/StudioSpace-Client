"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import type { Studio, StudioPage } from "@/lib/types";
import { CANCELLATION_POLICY_LABEL } from "@/lib/constants";
import { useLists } from "@/lib/lists";
import { formatDate, formatMoney, formatMonth, formatTime, pluralize } from "@/lib/format";
import { Avatar } from "@/components/avatar";
import { Gallery } from "@/components/studio/gallery";
import { BookingPanel } from "@/components/booking/booking-panel";
import { SimilarStudios } from "@/components/studio/similar-studios";
import { FavoriteButton } from "@/components/studio/favorite-button";
import { StarRow } from "@/components/status";
import { Reveal } from "@/components/reveal";

export function StudioDetailContent({ studio, host, reviews }: StudioPage) {
  const category = useLists().labelOf(studio.category);
  const specs = [
    { label: "Studio type", value: category || "Studio" },
    { label: "Capacity", value: `Up to ${pluralize(studio.capacity, "person", "people")}` },
    { label: "Size", value: `${studio.sizeSqft.toLocaleString("en-US")} sq. ft.` },
    { label: "Minimum booking", value: pluralize(studio.minHours, "hour") },
    { label: "Hourly rate", value: `${formatMoney(studio.hourlyRate)} / hr` },
    { label: "Security deposit", value: formatMoney(studio.securityDeposit) },
  ];

  const weeklyRows = (
    <table>
      <caption className="sr-only">Weekly opening hours</caption>
      <tbody>
        {openDays(studio).map((day) => (
          <tr key={day.day} className="flex justify-between gap-4 py-0.5">
            <td className="text-muted">{day.day}</td>
            <td className="font-medium text-ink">
              {day.open}–{day.close}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <>
      <div className="container-page pt-6">
        <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-ink hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/studios" className="hover:text-ink hover:underline">
                Studios
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>{category || "Studio"}</li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="font-medium text-ink">
              {studio.name}
            </li>
          </ol>
        </nav>
      </div>

      <article className="container-page pb-24">
        <div className="flex flex-col gap-8 pt-8">
          {/* Title block */}
          <Reveal className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-xs bg-quiet px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-body">
                    {category || "Studio"}
                  </span>
                  {studio.status !== "active" ? (
                    <span className="rounded-xs bg-warning-soft px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-warning">
                      {studio.status === "draft"
                        ? "Draft listing"
                        : studio.status === "paused"
                          ? "Paused — not accepting new bookings"
                          : "Archived"}
                    </span>
                  ) : null}
                </div>
                <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.045em] text-ink sm:text-6xl">
                  {studio.name}
                </h1>
                <p className="max-w-2xl text-lg leading-relaxed text-body">
                  {studio.tagline}
                </p>
              </div>
              <div className="hidden shrink-0 sm:block">
                <FavoriteButton studioId={studio.id} studioName={studio.name} />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-body">
              <span className="flex items-center gap-1.5">
                <MapPin className="size-4 text-muted" aria-hidden />
                {studio.area}, {studio.city}, Bangladesh
              </span>
              {studio.rating > 0 ? (
                <span className="flex items-center gap-1.5">
                  <span className="font-semibold text-ink">{studio.rating.toFixed(1)}</span>
                  <span>({pluralize(studio.reviewCount, "review")})</span>
                </span>
              ) : (
                <span className="text-muted">No reviews yet</span>
              )}
            </div>
          </Reveal>

          <Gallery images={studio.images} studioName={studio.name} />
        </div>

        <div className="mt-16 grid gap-16 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
          {/* Left column */}
          <div className="flex min-w-0 flex-col gap-16">
            <section aria-labelledby="about-heading" className="flex flex-col gap-5">
              <h2
                id="about-heading"
                className="font-display text-3xl font-bold tracking-[-0.035em] text-ink"
              >
                A blank canvas for your best ideas.
              </h2>
              <div className="max-w-2xl space-y-4 text-[15px] leading-relaxed text-body">
                {studio.description.split(/\n\s*\n/).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </section>

            <section aria-labelledby="specs-heading" className="flex flex-col gap-6">
              <h2
                id="specs-heading"
                className="font-display text-3xl font-bold tracking-[-0.035em] text-ink"
              >
                The space at a glance.
              </h2>
              <dl className="grid max-w-2xl gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2">
                {specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-4 bg-surface px-5 py-4"
                  >
                    <dt className="text-sm text-muted">{spec.label}</dt>
                    <dd className="text-sm font-semibold text-ink">{spec.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="max-w-xl text-sm leading-relaxed text-muted">
                {CANCELLATION_POLICY_LABEL[studio.cancellationPolicy]}
              </p>
            </section>

            <section aria-labelledby="equipment-heading" className="flex flex-col gap-6">
              <h2
                id="equipment-heading"
                className="font-display text-3xl font-bold tracking-[-0.035em] text-ink"
              >
                Everything you need to get started.
              </h2>
              <div className="flex max-w-2xl flex-col gap-6">
                <ChipRows label="Equipment" items={studio.equipment} />
                <ChipRows label="Amenities" items={studio.amenities} />
              </div>
            </section>

            <section aria-labelledby="host-heading" className="flex flex-col gap-6">
              <h2
                id="host-heading"
                className="font-display text-3xl font-bold tracking-[-0.035em] text-ink"
              >
                Meet your host.
              </h2>
              <div className="flex max-w-2xl items-start gap-5">
                <Avatar name={host.name} image={host.image} className="size-14 text-lg" />
                <div className="flex min-w-0 flex-col gap-1.5">
                  <p className="font-display text-lg font-bold tracking-[-0.02em] text-ink">
                    {host.name}
                  </p>
                  <p className="text-sm text-muted">
                    Studio owner · Member since {formatMonth(host.memberSince)}
                  </p>
                  {host.bio ? (
                    <p className="mt-1 break-words text-sm leading-relaxed text-body">
                      {host.bio}
                    </p>
                  ) : null}
                </div>
              </div>
            </section>

            <section aria-labelledby="availability-heading" className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <h2
                  id="availability-heading"
                  className="font-display text-3xl font-bold tracking-[-0.035em] text-ink"
                >
                  Find a time that works.
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-body">
                  Choose a date and time in the booking panel and send a request. The time is yours
                  once the host confirms it.
                </p>
              </div>
              <div className="grid max-w-xl gap-4 sm:grid-cols-2">
                <div className="rounded-md border border-line bg-surface p-4 text-sm">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                    Weekly opening hours
                  </p>
                  {weeklyRows}
                </div>
                <div className="rounded-md border border-line bg-surface p-4 text-sm">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                    Unavailable dates
                  </p>
                  {studio.unavailableDates.length === 0 ? (
                    <p className="text-body">Only closed weekdays listed.</p>
                  ) : (
                    <ul className="flex flex-col gap-1 text-body">
                      {studio.unavailableDates.slice(0, 5).map((d) => (
                        <li key={d}>{formatDate(d)}</li>
                      ))}
                      {studio.unavailableDates.length > 5 ? (
                        <li className="text-muted">
                          And {studio.unavailableDates.length - 5} more dates…
                        </li>
                      ) : null}
                    </ul>
                  )}
                  <p className="mt-3 text-xs text-muted">
                    Up to {studio.advanceWindowDays} days ahead.
                  </p>
                </div>
              </div>
            </section>

            {reviews.length > 0 ? (
              <section aria-labelledby="reviews-heading" className="flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                  <h2
                    id="reviews-heading"
                    className="font-display text-3xl font-bold tracking-[-0.035em] text-ink"
                  >
                    Creators have been here.
                  </h2>
                  <p className="max-w-xl text-sm text-body">
                    These are sample reviews, written to show what this part looks like.
                  </p>
                </div>
                <ul className="flex flex-col gap-px overflow-hidden rounded-md border border-line bg-line">
                  {reviews.map((r) => (
                    <li key={r.id} className="flex flex-col gap-3 bg-surface p-5 sm:p-6">
                      <StarRow value={r.rating} />
                      <blockquote className="max-w-2xl text-[15px] leading-relaxed text-body">
                        “{r.text}”
                      </blockquote>
                      <p className="text-sm text-muted">
                        <span className="font-semibold text-ink">{r.author}</span>
                        {" · "}
                        {r.context} · {formatDate(r.date)}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          {/* Right rail */}
          <div>
            <div className="lg:sticky lg:top-28">
              <BookingPanel studio={studio} hostName={host.name} weeklyHours={weeklyRows} />
            </div>
          </div>
        </div>
      </article>

      <SimilarStudios studio={studio} />
    </>
  );
}

function ChipRows({ label, items }: { label: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
        {label}
      </p>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-[13px] text-body"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function openDays(studio: Studio) {
  const names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const rows: Array<{ day: string; open: string; close: string }> = [];
  for (const [dayStr, hours] of Object.entries(studio.weeklyHours)) {
    const idx = Number(dayStr);
    if (!hours) continue;
    rows.push({ day: names[idx], open: formatTime(hours.open), close: formatTime(hours.close) });
  }
  const ordered = [1, 2, 3, 4, 5, 6, 0];
  return rows.sort(
    (a, b) => ordered.indexOf(names.indexOf(a.day)) - ordered.indexOf(names.indexOf(b.day)),
  );
}
