import Link from "next/link";
import { StudioFloor } from "@/components/about/studio-floor";
import { CategoryCount } from "@/components/marketing/category-count";
import { Reveal } from "@/components/reveal";
import { Room } from "@/components/room";
import { SectionHeading } from "@/components/section";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "About",
  description:
    "StudioSpace is a peer-to-peer creative workspace marketplace, started in Dhaka to put inspiring, bookable spaces within reach of every creator.",
};

export default function AboutPage() {
  return (
    <>
      <BigStudio />
      <Story id="story-heading" title="Our story">
        <p>
          StudioSpace started from an obvious frustration: the creative work in this city was
          everywhere, but the spaces for it were hard to find. Great rooms — a daylight loft, a
          purpose-built cyclorama, a soundproofed podcast corner — sat quiet between bookings while
          creators settled for cafés and spare rooms.
        </p>
        <p>
          So we built the directory we wished existed. One place where studio owners show their
          space honestly — photos, hours, equipment, rules — and creators can compare, choose and
          send a booking request without ten phone calls.
        </p>
        <p>
          We started in Dhaka, where finding a studio often still means word of mouth and a chain of
          DMs. If it works here, it works anywhere clubs, collectives and small crews make things
          under the same pressure.
        </p>
      </Story>
      <Values />
      <Today />
      <Story id="city-heading" title="Why one city">
        <p>
          We&rsquo;d rather go deep than wide. One city, every neighbourhood in it, every kind of
          space — photography, film, music, podcasts, art. When you search, the results should be
          real: hours you can book, gear that&rsquo;s actually there, hosts who actually respond.
        </p>
        <p>
          And because bookings are reviewed by hosts, both sides deal with a person, not just a
          system. That&rsquo;s the part we never want to smooth away.
        </p>
      </Story>
      <MakeSomething />
    </>
  );
}

/** A wide room with every kind of studio in it. The title is in the light of the lamp. */
function BigStudio() {
  return (
    <section
      aria-labelledby="about-heading"
      className="group/room relative overflow-hidden bg-room [--color-lit:var(--color-beam)] [--lamp:clamp(104px,15svh,148px)] [--spread:max(74vw,420px)] has-[[aria-pressed=false]]:[--color-lit:var(--color-room)]"
    >
      <Room startsLit cord={8} className="">
        {null}
      </Room>
      {/* Lets clicks through to the lamp, which is behind this */}
      <div className="pointer-events-none relative pt-[calc(var(--lamp)*1.33+2.25rem)]">
        <div className="container-page pointer-events-auto flex flex-col items-center gap-6 pb-14 text-center sm:pb-16">
          <h1 id="about-heading" className="type-page max-w-4xl text-balance text-ink">
            Built on the idea that great work needs a place to happen.
          </h1>
          <p className="max-w-[620px] text-balance text-lg leading-relaxed text-body">
            StudioSpace is a marketplace where creators find inspiring, bookable production spaces —
            and studio owners turn their space into an opportunity.
          </p>
        </div>
        <StudioFloor />
      </div>
    </section>
  );
}

/** A title on the left and its words on the right. */
function Story({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="container-page py-20 sm:py-28">
      <Reveal className="grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
        <SectionHeading id={id} title={title} />
        <div className="flex max-w-2xl flex-col gap-5 text-lg leading-relaxed text-body">
          {children}
        </div>
      </Reveal>
    </section>
  );
}

const VALUES = [
  {
    title: "Direct and honest",
    copy: "Listings show the real space — the good light and the tight corners. Booking happens between people, and details stay in plain sight from request to confirmation.",
  },
  {
    title: "Creators set the agenda",
    copy: "We build around the session: short lead times, flexible durations, no shiny upsells on the way to the calendar.",
  },
  {
    title: "Hosts keep the upper hand on their home turf",
    copy: "No booking happens without the host's approval. Set your hours, your policies and your pace — it's your space first.",
  },
  {
    title: "Small is a feature",
    copy: "One-person shoots and two-hour podcast sessions are as welcome as full production days. Every listing says its minimum so no one's guessing.",
  },
];

function Values() {
  return (
    <section aria-labelledby="values-heading" className="bg-quiet">
      <div className="container-page grid gap-x-16 gap-y-10 py-20 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
        <Reveal>
          <SectionHeading id="values-heading" title="Four things we refuse to compromise." />
        </Reveal>
        <dl>
          {VALUES.map((value) => (
            <div
              key={value.title}
              className="grid gap-x-8 gap-y-1.5 border-t border-edge py-6 last:pb-0 sm:grid-cols-[1fr_1.5fr]"
            >
              <dt className="type-card text-ink">{value.title}</dt>
              <dd className="leading-relaxed text-body">{value.copy}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const STATS = [
  { label: "City to start with", value: "1", note: "Dhaka, in every neighbourhood." },
  {
    label: "Kinds of space",
    value: <CategoryCount />,
    note: "From photo studios to art workshops.",
  },
  { label: "Booking fees", value: "$0", note: "You pay the host directly. We take no cut." },
];

function Today() {
  return (
    <section aria-labelledby="today-heading" className="dark-section py-20 sm:py-24">
      <div className="container-page">
        <Reveal>
          <SectionHeading id="today-heading" title="Where we are today" />
        </Reveal>
        <ul className="mt-12 grid gap-x-7 gap-y-12 sm:grid-cols-3">
          {STATS.map((stat) => (
            <Reveal as="li" key={stat.label} className="border-t-2 border-ink pt-5">
              <p className="font-display text-6xl font-bold leading-none tracking-[-0.05em] sm:text-7xl">
                {stat.value}
              </p>
              <h3 className="type-card mt-8 text-ink lg:mt-14">{stat.label}</h3>
              <p className="mt-1.5 max-w-xs leading-relaxed text-muted">{stat.note}</p>
            </Reveal>
          ))}
        </ul>
        <p className="mt-12 max-w-xl leading-relaxed text-muted">
          We are just getting started. The studios, hosts and reviews you see first are samples that
          show how StudioSpace works.
        </p>
      </div>
    </section>
  );
}

/** Orange in both themes, so the text and the button here don't change either. */
function MakeSomething() {
  return (
    <section
      aria-labelledby="make-heading"
      className="bg-brand-orange text-brand-charcoal [--color-ink:var(--color-brand-charcoal)]"
    >
      <div className="container-page flex flex-col items-start gap-8 py-20 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-6">
          <h2 id="make-heading" className="type-section max-w-[620px]">
            Come make something with us.
          </h2>
          <p className="max-w-[520px] text-[17px] leading-relaxed">
            Whether you&rsquo;re looking for a space or opening one, StudioSpace works best when you
            do.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button asChild variant="onOrange">
            <Link href="/studios">Explore Studios</Link>
          </Button>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:no-underline"
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </section>
  );
}
