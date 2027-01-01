"use client";

import Link from "next/link";
import type { ListingStatus, Studio, StudioPage } from "@/lib/types";
import { CANCELLATION_POLICY_LABEL } from "@/lib/constants";
import { useLists } from "@/lib/lists";
import { formatDate, formatMoney, formatMonth, formatTime, pluralize } from "@/lib/format";
import { useNow } from "@/lib/hooks";
import { Avatar } from "@/components/avatar";
import { Gallery } from "@/components/studio/gallery";
import { BookingPanel } from "@/components/booking/booking-panel";
import { SimilarStudios } from "@/components/studio/similar-studios";
import { FavoriteButton } from "@/components/studio/favorite-button";
import { StarRating, StarRow } from "@/components/status";
import { Lamp } from "@/components/lamp";
import { Button } from "@/components/ui/button";
import { useFreeDay } from "@/components/booking/use-booking-choice";

const NOT_BOOKABLE: Partial<Record<ListingStatus, string>> = {
  draft: "Draft, only you can see it",
  paused: "Paused, not taking new bookings",
  archived: "Archived",
};

export function StudioDetailContent({ studio, host, reviews }: StudioPage) {
  const category = useLists().labelOf(studio.category) || "Studio";
  // Next.js keeps the last pages in memory, so places to jump to need a name of their own.
  const facts = [
    { value: String(studio.capacity), label: studio.capacity === 1 ? "person" : "people at most" },
    { value: studio.sizeSqft.toLocaleString("en-US"), label: "square feet" },
    { value: pluralize(studio.minHours, "hour"), label: "shortest booking" },
    { value: formatMoney(studio.securityDeposit), label: "security deposit" },
  ];

  return (
    <div className="flex flex-col gap-24 pb-24">
      <article className="container-page">
        <nav aria-label="Breadcrumb" className="pt-4 text-[15px] text-muted">
          <ol className="flex flex-wrap items-center gap-x-2">
            <li>
              <Link href="/studios" className={CRUMB}>
                Studios
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href={`/studios?category=${studio.category}`} className={CRUMB}>
                {category}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink">
              {studio.name}
            </li>
          </ol>
        </nav>

        <header className="mt-3 flex items-end justify-between gap-6">
          <div className="flex min-w-0 flex-col gap-4">
            <h1 className="type-page max-w-4xl break-words text-ink">{studio.name}</h1>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-ink">
              <p>
                {category} in {studio.area}, {studio.city}
              </p>
              {studio.rating > 0 ? (
                <div className="flex items-center gap-1.5">
                  <StarRating rating={studio.rating} showCount={false} className="text-base" />
                  <a href={`#reviews-${studio.id}`} className="text-body underline underline-offset-4 hover:text-ink">
                    {pluralize(studio.reviewCount, "review")}
                  </a>
                </div>
              ) : (
                <p className="text-muted">No reviews yet</p>
              )}
              {NOT_BOOKABLE[studio.status] ? (
                <p className="flex items-center gap-2 font-semibold">
                  <Lamp className="w-5" />
                  {NOT_BOOKABLE[studio.status]}
                </p>
              ) : (
                <NextFreeDay studio={studio} />
              )}
            </div>
          </div>
          <FavoriteButton
            studioId={studio.id}
            studioName={studio.name}
            className="border border-field"
          />
        </header>

        <div className="mt-8">
          <Gallery images={studio.images} studioName={studio.name} />
        </div>

        {/* On smaller screens the booking panel is further down the page. */}
        <div className="mt-6 flex items-center justify-between gap-4 lg:hidden">
          <p className="text-muted">
            <span className="type-block text-ink">{formatMoney(studio.hourlyRate)}</span> / hr
          </p>
          {studio.status === "active" ? (
            <Button asChild variant="dark">
              <a href={`#book-${studio.id}`}>See Free Times</a>
            </Button>
          ) : null}
        </div>

        <div className="mt-14 grid gap-x-16 gap-y-16 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px] xl:gap-x-20">
          <div className="flex min-w-0 flex-col gap-14">
            <p className="max-w-[680px] font-display text-2xl font-medium leading-snug tracking-[-0.02em] text-ink sm:text-[28px]">
              {studio.tagline}
            </p>

            <dl className="grid grid-cols-2 gap-6 border-y border-edge py-7 sm:grid-cols-4">
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-0.5">
                  <dt className="order-1 text-[15px] text-muted">{fact.label}</dt>
                  <dd className="type-block text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <Part id="about" title="About this space">
              <div className="flex max-w-2xl flex-col gap-4 leading-relaxed text-body">
                {studio.description.split(/\n\s*\n/).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </Part>

            <Part id="equipment" title="Everything you need to get started">
              <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
                <PlainList label="Equipment" items={studio.equipment} />
                <PlainList label="Amenities" items={studio.amenities} />
                <OpeningHours studio={studio} />
              </div>
            </Part>

            <Part id="host" title="Your host">
              <div className="flex max-w-2xl items-start gap-5">
                <Avatar name={host.name} image={host.image} className="size-16 text-xl" />
                <div className="flex min-w-0 flex-col">
                  <p className="type-card text-ink">{host.name}</p>
                  <p className="mt-0.5 text-[15px] text-muted">
                    Member since {formatMonth(host.memberSince)}
                  </p>
                  {host.bio ? (
                    <p className="mt-3 break-words leading-relaxed text-body">{host.bio}</p>
                  ) : null}
                </div>
              </div>
            </Part>

            <Part id="cancelling" title="If plans change">
              <p className="max-w-2xl leading-relaxed text-body">
                {CANCELLATION_POLICY_LABEL[studio.cancellationPolicy]}
              </p>
            </Part>

            {reviews.length > 0 ? (
              <Part id={`reviews-${studio.id}`} title="Creators have been here">
                <p className="-mt-2 max-w-xl text-body">
                  These are sample reviews, written to show what this part looks like.
                </p>
                <ul className="flex max-w-2xl flex-col">
                  {reviews.map((r) => (
                    <li key={r.id} className="flex flex-col gap-3 border-t border-edge py-7 last:pb-0">
                      <StarRow value={r.rating} />
                      <blockquote className="text-lg leading-relaxed text-ink">“{r.text}”</blockquote>
                      <p className="text-[15px] text-muted">
                        <span className="font-semibold text-ink">{r.author}</span>, {r.context},{" "}
                        {formatDate(r.date)}
                      </p>
                    </li>
                  ))}
                </ul>
              </Part>
            ) : null}
          </div>

          {/* Taller than most screens, so it stops at its button, not at its top. */}
          <div
            id={`book-${studio.id}`}
            className="scroll-mt-24 lg:flex lg:flex-col lg:justify-end [@media(min-height:1120px)]:lg:justify-start"
          >
            <div className="lg:sticky lg:bottom-6 [@media(min-height:1120px)]:lg:bottom-auto [@media(min-height:1120px)]:lg:top-24">
              <BookingPanel studio={studio} hostName={host.name} />
            </div>
          </div>
        </div>
      </article>

      <SimilarStudios studio={studio} />
    </div>
  );
}

const CRUMB = "inline-block py-2 underline-offset-4 hover:text-ink hover:underline";

/** Lit while there is still a day to book. */
function NextFreeDay({ studio }: { studio: Studio }) {
  const { isReady, freeDay } = useFreeDay(studio);
  if (!isReady) return null;
  return (
    <p className="flex items-center gap-2 font-semibold">
      <Lamp lit={freeDay !== null} className="w-5" />
      {freeDay ? `Next free on ${formatDate(freeDay, { weekday: "short", month: "short", day: "numeric" })}` : "No free days right now"}
    </p>
  );
}

function Part({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="flex scroll-mt-28 flex-col gap-6"
    >
      <h2 id={`${id}-heading`} className="type-block text-ink">
        {title}
      </h2>
      {children}
    </section>
  );
}

function PlainList({ label, items }: { label: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h3 className="text-[15px] text-muted">{label}</h3>
      <ul className="mt-3 flex flex-col gap-2.5 text-ink">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function OpeningHours({ studio }: { studio: Studio }) {
  const now = useNow();
  const closed = studio.unavailableDates.filter((day) => now && day >= now.date).sort();
  return (
    <div>
      <h3 className="text-[15px] text-muted">Opening hours, Dhaka time</h3>
      <table className="mt-3 w-full">
        <tbody>
          {openDays(studio).map((day) => (
            <tr key={day.day} className="flex justify-between gap-4 pb-2.5">
              <th scope="row" className="text-left font-normal text-ink">
                {day.day}
              </th>
              <td className="whitespace-nowrap text-body">
                {day.open} to {day.close}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {closed.length > 0 ? (
        <p className="mt-1 text-[15px] text-muted">
          Also closed on{" "}
          {closed
            .slice(0, 4)
            .map((day) => formatDate(day, { month: "short", day: "numeric" }))
            .join(", ")}
          {closed.length > 4 ? " and other dates." : "."}
        </p>
      ) : null}
      <p className="mt-1 text-[15px] text-muted">
        Book up to {pluralize(studio.advanceWindowDays, "day")} ahead.
      </p>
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
