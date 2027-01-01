import Link from "next/link";
import { LampSteps, type LampStep } from "@/components/marketing/lamp-steps";
import { PageHeader, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "How It Works",
  description:
    "From browsing spaces to sending a booking request, and from listing your studio to managing incoming requests.",
};

export default function HowItWorksPage() {
  return (
    <div className="container-page pb-24">
      <PageHeader
        title="Simple from both sides of the space."
        description="StudioSpace connects creators looking for a place to make things with studio owners opening their doors. Here's exactly what happens — no fine print required."
      />

      {/* Creator flow */}
      <Reveal className="mt-24">
        <SectionHeading
          title="Book a space. Make your thing."
          description="Four steps between spotting a studio and walking through its door."
        />
      </Reveal>
      <div className="mt-12">
        <LampSteps steps={CREATOR_STEPS} />
      </div>

      <Reveal className="mt-10">
        <div className="flex flex-col gap-4 rounded-lg bg-quiet p-6 sm:flex-row sm:items-start sm:gap-8 sm:p-8">
          <h3 className="type-card shrink-0 text-ink">Good to know</h3>
          <div className="flex max-w-3xl flex-col gap-3 leading-relaxed text-body">
            <p>
              <strong className="font-semibold text-ink">A request is not a confirmation.</strong> Every booking starts as
              a request. The host reviews it and confirms — only then is your time
              reserved. If it can&rsquo;t fit, the host declines and you&rsquo;ll have
              that request open to rebook elsewhere.
            </p>
            <p>
              <strong className="font-semibold text-ink">Payments are arranged directly with the host.</strong> StudioSpace
              doesn&rsquo;t charge or process your money at this stage. You and the host
              settle fees and any security deposit between yourselves.
            </p>
          </div>
        </div>
      </Reveal>

      {/* Host flow */}
      <Reveal className="mt-24">
        <SectionHeading
          title="Share your space. Keep control."
          description="Your studio stays yours — you decide who gets in and when."
        />
      </Reveal>
      <div className="mt-12">
        <LampSteps steps={HOST_STEPS} />
      </div>

      {/* What you always control */}
      <Reveal className="mt-24">
        <div className="grid gap-10 rounded-xl border border-line bg-surface p-8 sm:p-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div className="flex flex-col gap-4">
            <h2 className="type-section text-ink">
              Confirm or decline. It&rsquo;s your call.
            </h2>
            <p className="max-w-md leading-relaxed text-body">
              Creators send requests with the details in plain sight. You see the
              date, the time, and the message before anything is confirmed.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            {CONTROL_POINTS.map((c) => (
              <div key={c.title} className="flex flex-col gap-1.5 border-t border-edge pt-5 first:border-0 first:pt-0">
                <h3 className="type-card text-ink">{c.title}</h3>
                <p className="leading-relaxed text-body">{c.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Where to go next */}
      <Reveal as="section" className="mt-24 flex flex-col items-start gap-6 border-y border-line py-20">
        <h2 className="type-section max-w-2xl text-ink">
          Take the tour, then book your first session.
        </h2>
        <p className="max-w-md text-base text-body">
          Browse the spaces that are open right now, or see what it takes to list
          your own.
        </p>
        <div className="mt-2 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/studios">Explore Studios</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="/add-studio">List Your Space</Link>
          </Button>
        </div>
      </Reveal>
    </div>
  );
}

const CREATOR_STEPS: LampStep[] = [
  {
    title: "Browse",
    copy: "Filter by neighbourhood, category, capacity or hourly rate — then look inside every space with photos, equipment lists and host notes.",
  },
  {
    title: "Pick your time",
    copy: "Check the studio's weekly hours and open dates, then use the calendar to pick a start time that suits your project.",
  },
  {
    title: "Send a request",
    copy: "Tell the host what you're making and when. Your request stays pending until the host looks at it.",
  },
  {
    title: "Confirm and create",
    copy: "Once the host confirms, the time is yours and you see the exact address. Pay the host directly and show up ready to work.",
    isLit: true,
  },
];

const HOST_STEPS: LampStep[] = [
  {
    title: "List",
    copy: "Add your studio step by step — the basics, pricing, photos, equipment and the hours it's available.",
  },
  {
    title: "Review requests",
    copy: "Requests show up in your list with the creator's message and preferred slot. Nothing is confirmed without you.",
  },
  {
    title: "Confirm or decline",
    copy: "Confirm a booking to hold the time, or decline it so the creator can look at other spaces.",
    isLit: true,
  },
  {
    title: "Meet your creators",
    copy: "Deal directly with creators for payment and session details — many turn once-off bookings into regular clients.",
    isLit: true,
  },
];

const CONTROL_POINTS = [
  {
    title: "Availability lives in one place",
    copy: "Set weekly opening hours and block out specific dates. The calendar shown to creators always mirrors it.",
  },
  {
    title: "No double bookings",
    copy: "Two requests for the same time can't both be confirmed. The first one wins and the second is stopped.",
  },
  {
    title: "Cancellations follow your policy",
    copy: "Publish your cancellation policy on the listing — flexible, moderate or strict — so creators know it before they request.",
  },
  {
    title: "Pause whenever you need to",
    copy: "Take the listing off the market without deleting it. Paused spaces stop accepting new requests and come back when you're ready.",
  },
];
