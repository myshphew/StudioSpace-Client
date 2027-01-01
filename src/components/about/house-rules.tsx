import { Reveal } from "@/components/reveal";

const RULES = [
  {
    title: "Show the room as it is.",
    copy: "The good light and the tight corners. No surprises at the door.",
  },
  {
    title: "Creators set the pace.",
    copy: "Book a short session or a whole day. Nobody pushes extras on you.",
  },
  {
    title: "The host has the last word.",
    copy: "No booking happens without the host's yes.",
  },
  {
    title: "Small is welcome.",
    copy: "A one-person shoot counts as much as a full production day.",
  },
];

/** A sheet of paper taped to the wall. Paper is white in both themes, like the photo prints. */
export function HouseRules() {
  return (
    <section aria-labelledby="rules-heading" className="container-page py-24 sm:py-28 lg:py-36">
      <Reveal>
        <div className="relative mx-auto max-w-[760px] -rotate-[1.6deg] bg-white px-6 pb-12 pt-14 text-brand-charcoal shadow-print sm:px-16 sm:pb-16 sm:pt-18">
          <div
            aria-hidden="true"
            className="absolute -top-4.5 left-1/2 h-9.5 w-32 -translate-x-1/2 rotate-[2.5deg] bg-[#f5b546]/90"
          />
          <h2 id="rules-heading" className="type-section">
            House rules
          </h2>
          <ul className="mt-5">
            {RULES.map((rule) => (
              <li key={rule.title} className="py-5">
                <h3 className="font-display text-[clamp(1.5rem,2.3vw,2rem)] font-bold leading-[1.15] tracking-[-0.035em]">
                  {rule.title}
                </h3>
                <p className="mt-1.5 max-w-[520px] leading-relaxed text-[#55554e]">{rule.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
