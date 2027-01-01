import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/section";
import { Button } from "@/components/ui/button";

const STEPS = [
  {
    n: "01",
    title: "Discover Spaces",
    copy: "Search by location, type, price and date, and look around with photos and equipment lists.",
  },
  {
    n: "02",
    title: "Select Shoot Hours",
    copy: "Pick a day and a start time in the calendar. Taken times are crossed out.",
  },
  {
    n: "03",
    title: "Book Instantly",
    copy: "Send your booking on the spot. It's pending until the host confirms it, and then the time is yours.",
  },
  {
    n: "04",
    title: "Create & Produce",
    copy: "Get the exact address, pay the host directly and make the thing you came to make.",
  },
];

/** Dark editorial how-it-works band for the homepage. */
export function HomeSteps() {
  return (
    <section aria-labelledby="steps-heading" className="relative">
      <div className="dark-section bg-neutral-950 py-20 text-brand-canvas sm:py-28">
        <div className="container-page">
          <Eyebrow className="!text-neutral-400">Simple by design</Eyebrow>
          <h2
            id="steps-heading"
            className="mt-4 max-w-xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.04em] sm:text-5xl"
          >
            How booking works.
          </h2>
          <p className="mt-4 max-w-lg text-base text-neutral-400">
            Four steps from idea to creation. Most of your time should go into the work, not the
            booking.
          </p>

          <ol className="mt-14 grid gap-px overflow-hidden rounded-md border border-neutral-800 bg-neutral-800 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <li key={step.n} className="flex flex-col gap-6 bg-neutral-950 p-6 sm:p-8">
                <p className="font-display text-6xl font-black leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_var(--color-neutral-700)]">
                  {step.n}
                </p>
                <div className="flex flex-col gap-2">
                  <p className="font-display text-xl font-bold tracking-[-0.025em] text-brand-canvas">
                    {step.title}
                  </p>
                  <p className="text-sm leading-relaxed text-neutral-400">{step.copy}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex items-center gap-4">
            <Button asChild variant="onDark">
              <Link href="/how-it-works">
                See How It Works
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
