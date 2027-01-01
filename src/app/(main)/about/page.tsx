import Link from "next/link";
import { HouseRules } from "@/components/about/house-rules";
import { OneRoom } from "@/components/about/one-room";
import { Room, roomColours } from "@/components/about/room-drawing";
import { CategoryCount } from "@/components/marketing/category-count";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "About",
  description:
    "StudioSpace is a peer-to-peer creative workspace marketplace, started in Dhaka to put inspiring, bookable spaces within reach of every creator.",
};

export default function AboutPage() {
  return (
    <>
      <OneRoom
        title="Great work needs a place to happen."
        intro="Rooms like this one used to sit empty, while the people who needed them worked in cafés and spare rooms. So we opened the doors."
      />
      <OneCity />
      <HouseRules />
      <NextMorning />
    </>
  );
}

const FACTS = [
  { title: "1 city", copy: "Dhaka, in every neighbourhood." },
  {
    title: (
      <>
        <CategoryCount /> kinds of space
      </>
    ),
    copy: "From photo studios to art workshops.",
  },
  { title: "No booking fees", copy: "You pay the host directly. We take no cut." },
];

function OneCity() {
  return (
    <section aria-labelledby="city-heading" className="dark-section py-20 lg:py-28">
      <Reveal className="container-page">
        <h2 id="city-heading" className="type-section">
          One city, done well.
        </h2>
        <p className="mt-4 max-w-[580px] text-lg leading-relaxed text-muted">
          We would rather know Dhaka properly than be everywhere. So the hours are real, the gear
          is there, and a person answers.
        </p>
        <ul className="mt-14 grid gap-7 md:grid-cols-3 md:gap-10">
          {FACTS.map((fact) => (
            <li key={fact.copy} className="border-t border-edge pt-5">
              <h3 className="font-display text-[clamp(1.625rem,2.5vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.035em]">
                {fact.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{fact.copy}</p>
            </li>
          ))}
        </ul>
        <p className="mt-12 max-w-[580px] text-[15px] leading-relaxed text-muted">
          We are just getting started. The studios, hosts and reviews you see first are samples
          that show how StudioSpace works.
        </p>
      </Reveal>
    </section>
  );
}

/** The same room, free again. It is always morning here, so the words are black in both themes. */
function NextMorning() {
  return (
    <section
      aria-labelledby="next-heading"
      style={roomColours("morning")}
      className="@container relative overflow-clip text-brand-charcoal [--color-field:var(--color-brand-charcoal)] [--color-ink:var(--color-brand-charcoal)]"
    >
      <div className="absolute inset-0 [--room:96cqw] beside:[--room:min(620px,56cqw)]">
        <Room />
      </div>
      <div className="container-page relative pb-[calc(96cqw+24px)] pt-18 beside:min-h-[56cqw] beside:py-24 lg:min-h-160">
        <div className="beside:max-w-[min(44cqw,560px)]">
          <h2 id="next-heading" className="type-page">
            Tomorrow at 8, it could be you.
          </h2>
          <p className="mt-5 max-w-[420px] text-balance text-lg leading-relaxed">
            Find a room for your idea, or open the door to yours.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/studios">Explore Studios</Link>
            </Button>
            <Button asChild variant="secondary" className="hover:bg-white/40">
              <Link href="/add-studio">List Your Space</Link>
            </Button>
          </div>
          <p className="mt-4">
            Something else on your mind?{" "}
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:no-underline"
            >
              Get In Touch
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
