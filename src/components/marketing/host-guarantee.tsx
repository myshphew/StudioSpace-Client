import Link from "next/link";
import { Camera, IdCard, MessageCircle, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Sticker } from "@/components/marketing/sticker";
import { SectionHeading } from "@/components/section";
import { Button } from "@/components/ui/button";

/** Only promise what the site really does, and keep the Terms page the same. */
const PROMISES = [
  {
    icon: ShieldCheck,
    title: "Liability, made clear",
    copy: "The price, deposit and cancellation policy are saved with every studio, so both sides know the deal before a booking. StudioSpace doesn't insure sessions.",
  },
  {
    icon: IdCard,
    title: "Profiles on both sides",
    copy: "Only people with an account can host or book. You see who is asking before you confirm, and the exact address stays private until you do.",
  },
  {
    icon: Camera,
    title: "Equipment safety",
    copy: "List what's in the room and set a security deposit. Creators see both before they ask, and pay the deposit directly to you.",
  },
  {
    icon: MessageCircle,
    title: "A way to reach us, 24/7",
    copy: "The contact form is open day and night for hosts and creators, and your message goes straight to the StudioSpace team.",
  },
];

export function HostGuarantee() {
  return (
    <section
      aria-labelledby="guarantee-heading"
      className="container-page grid gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] xl:gap-16"
    >
      <Reveal className="relative flex flex-col items-start gap-6 xl:self-start">
        <SectionHeading
          id="guarantee-heading"
          title="Host Guarantee & Creator Support."
          description="What you can count on here, whether you're opening your doors or walking through them."
        />
        <Button asChild variant="secondary">
          <Link href="/terms#what-we-guarantee">What We Promise</Link>
        </Button>
        <Sticker
          name="palette"
          className="-bottom-7 right-0 w-20 rotate-9 min-[360px]:right-[8%] sm:w-30 xl:bottom-auto xl:right-[14%] xl:top-full xl:mt-6 xl:w-40"
        />
      </Reveal>

      <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {PROMISES.map(({ icon: Icon, title, copy }, i) => (
          <Reveal as="li" key={title} delay={(i % 2) * 60} className="flex flex-col gap-2">
            <Icon className="mb-2 size-7 text-ink" strokeWidth={1.5} aria-hidden />
            <h3 className="type-card text-ink">{title}</h3>
            <p className="leading-relaxed text-body">{copy}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
