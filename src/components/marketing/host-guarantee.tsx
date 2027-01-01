import Link from "next/link";
import { ArrowRight, Camera, IdCard, MessageCircle, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section";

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
    <section aria-label="Host Guarantee and Creator Support" className="container-page">
      <Reveal>
        <SectionHeading
          eyebrow="Looking after both sides"
          title="Host Guarantee & Creator Support."
          description="What you can count on here, whether you're opening your doors or walking through them."
        />
      </Reveal>

      <ul className="mt-12 grid gap-px overflow-hidden rounded-md border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
        {PROMISES.map(({ icon: Icon, title, copy }, i) => (
          <Reveal as="li" key={title} delay={i * 60} className="h-full">
            <div className="flex h-full flex-col gap-5 bg-neutral-50 p-6 sm:p-8">
              <Icon className="size-7 text-neutral-950" strokeWidth={1.5} aria-hidden />
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-lg font-bold tracking-[-0.025em] text-neutral-950">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-700">{copy}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>

      <Link
        href="/terms#what-we-guarantee"
        className="link-underline mt-8 inline-flex items-center gap-2 text-sm font-semibold text-neutral-950 hover:underline"
      >
        What we promise, and what we don&rsquo;t
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </section>
  );
}
