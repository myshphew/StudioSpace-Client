import Link from "next/link";
import { LampSteps, type LampStep } from "@/components/marketing/lamp-steps";
import { SectionHeading } from "@/components/section";
import { Button } from "@/components/ui/button";

const STEPS: LampStep[] = [
  {
    title: "Discover Spaces",
    copy: "Search by location, type, price and date, and look around with photos and equipment lists.",
  },
  {
    title: "Select Shoot Hours",
    copy: "Pick a day and a start time in the calendar. Taken times are crossed out.",
  },
  {
    title: "Book Instantly",
    copy: "Send your booking on the spot. The lamp comes on when the host confirms it, and then the time is yours.",
    isLit: true,
  },
  {
    title: "Create & Produce",
    copy: "Get the exact address, pay the host directly and make the thing you came to make.",
    isLit: true,
  },
];

export function HomeSteps() {
  return (
    <section aria-labelledby="steps-heading" className="bg-quiet">
      <div className="container-page grid gap-x-16 gap-y-12 pb-20 sm:pb-24 xl:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
        <div className="flex flex-col items-start gap-6 pt-20 sm:pt-24">
          <SectionHeading
            id="steps-heading"
            title="How booking works."
            description="Four steps from idea to creation. Until the host says yes, your request is waiting and nothing is booked."
          />
          <Button asChild variant="secondary">
            <Link href="/how-it-works">See How It Works</Link>
          </Button>
        </div>
        {/* On wide screens the lamps hang from the top of the section instead of a rail. */}
        <LampSteps steps={STEPS} className="xl:border-t-0" />
      </div>
    </section>
  );
}
