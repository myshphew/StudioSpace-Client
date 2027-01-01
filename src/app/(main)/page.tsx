import Link from "next/link";
import { Lamp } from "@/components/lamp";
import { CategoryGrid } from "@/components/marketing/category-grid";
import { FeaturedStudios } from "@/components/marketing/featured-studios";
import { Hero } from "@/components/marketing/hero";
import { HomeSteps } from "@/components/marketing/home-steps";
import { HostGuarantee } from "@/components/marketing/host-guarantee";
import { PhotoPrints } from "@/components/marketing/photo-prints";
import { Sticker } from "@/components/marketing/sticker";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="relative py-20 sm:py-28">
        <Sticker
          name="voice"
          className="right-[7%] top-0 w-22 -translate-y-2/5 rotate-7 sm:w-32 lg:right-[17%] lg:w-38"
        />
        <FeaturedStudios />
      </div>
      <div className="relative">
        <Sticker
          name="record"
          className="left-[8%] top-0 w-24 -translate-y-1/2 -rotate-8 sm:left-[62%] sm:w-36 lg:w-42"
        />
        <CategoryGrid />
      </div>
      <HomeSteps />
      <div className="relative flex flex-col gap-20 py-20 sm:gap-28 sm:py-28">
        <Sticker
          name="clapper"
          className="right-[8%] top-0 w-22 -translate-y-1/2 rotate-6 sm:w-32 lg:w-36"
        />
        <WhyStudioSpace />
        <HostGuarantee />
      </div>
      <HostCta />
      <FinalCta />
    </>
  );
}

const REASONS = [
  {
    title: "Spaces for every idea",
    copy: "From small recording rooms to full-scale production studios, find a space that fits your work.",
  },
  {
    title: "Know what you're booking",
    copy: "Explore photos, amenities, equipment, pricing and studio details before sending a request.",
  },
  {
    title: "Direct connection",
    copy: "Connect with space owners and arrange the details of your booking directly.",
  },
  {
    title: "Built around your schedule",
    copy: "Explore available dates and request the time that works for your project.",
  },
];

function WhyStudioSpace() {
  return (
    <section
      aria-labelledby="why-heading"
      className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16"
    >
      <PhotoPrints className="w-full self-center" />
      <div className="flex flex-col justify-between gap-10">
        <Reveal>
          <SectionHeading
            id="why-heading"
            title="More than four walls. A place to make things happen."
          />
        </Reveal>
        <dl>
          {REASONS.map((reason) => (
            <div
              key={reason.title}
              className="grid gap-x-8 gap-y-1.5 border-t border-edge py-6 last:pb-0 sm:grid-cols-[1fr_1.5fr]"
            >
              <dt className="type-card text-ink">{reason.title}</dt>
              <dd className="leading-relaxed text-body">{reason.copy}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Orange in both themes, so the text, outlines and buttons here don't change either. */
function HostCta() {
  return (
    <section
      aria-labelledby="host-cta-heading"
      className="relative overflow-hidden bg-brand-orange text-brand-charcoal [--color-ink:var(--color-brand-charcoal)]"
    >
      <div className="container-page relative flex flex-col items-start justify-center gap-6 py-20 lg:min-h-[480px]">
        <Lamp
          lit
          cord={8}
          className="absolute right-16 top-0 hidden w-60 text-brand-charcoal lg:block xl:right-28 xl:w-[300px]"
          glowClassName="fill-brand-canvas"
        />
        <h2 id="host-cta-heading" className="type-section max-w-[620px]">
          Your space could inspire someone&rsquo;s next big idea.
        </h2>
        <p className="max-w-[520px] text-[17px] leading-relaxed">
          Share your creative space with photographers, filmmakers, musicians and creators looking
          for somewhere to make their next project happen.
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button asChild variant="onOrange">
            <Link href="/add-studio">List Your Space</Link>
          </Button>
          <Link
            href="/how-it-works"
            className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:no-underline"
          >
            Learn how hosting works
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Runs straight on into the footer, which has the same background. */
function FinalCta() {
  return (
    <section aria-labelledby="final-cta-heading" className="dark-section relative">
      <Sticker
        name="mug"
        className="right-[12%] top-0 w-22 -translate-y-1/2 rotate-6 sm:left-[56%] sm:right-auto sm:w-30 lg:w-36"
      />
      <div className="container-page pt-20 sm:pt-24">
        <div className="flex flex-col items-start gap-6 border-b border-line pb-14 sm:flex-row sm:items-center sm:justify-between">
          <h2 id="final-cta-heading" className="type-section">
            Your next idea needs a place.
          </h2>
          <Button asChild>
            <Link href="/studios">Find Your Space</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
