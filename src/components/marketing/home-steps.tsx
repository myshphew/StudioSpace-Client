import Link from "next/link";
import { Steps, type Step } from "@/components/marketing/steps";
import { SectionHeading } from "@/components/section";
import { Button } from "@/components/ui/button";

const STEPS: Step[] = [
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
    copy: "Send your booking on the spot. The time is yours as soon as the host confirms it.",
  },
  {
    title: "Create & Produce",
    copy: "Get the exact address, pay the host directly and make the thing you came to make.",
  },
];

export function HomeSteps() {
  return (
    <section aria-labelledby="steps-heading" className="bg-quiet">
      <div className="container-page grid gap-x-16 gap-y-12 py-20 sm:py-24 xl:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
        <div className="flex flex-col items-start gap-6">
          <SectionHeading
            id="steps-heading"
            title="How booking works."
            description="Four steps from idea to creation. Until the host says yes, your request is waiting and nothing is booked."
          />
          <Button asChild variant="secondary">
            <Link href="/how-it-works">See How It Works</Link>
          </Button>
        </div>
        <Steps steps={STEPS} />
      </div>
    </section>
  );
}
