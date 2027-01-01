import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { Eyebrow, PageHeader } from "@/components/section";

export interface LegalSection {
  id: string;
  title: string;
  /** The first one is the short version. */
  paragraphs: React.ReactNode[];
}

/** The layout of the Terms and the Privacy Policy. */
export function LegalPage({
  title,
  description,
  updated,
  sections,
}: {
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <div className="container-page pb-24">
      <PageHeader eyebrow="Legal" title={title} description={description} />
      <p className="mt-10 text-sm text-muted">Last updated: {updated}</p>

      <div className="mt-12 flex flex-col divide-y divide-line border-y border-line">
        {sections.map((section, i) => (
          <Reveal
            as="section"
            key={section.id}
            id={section.id}
            className="grid scroll-mt-28 gap-4 py-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12"
          >
            <div>
              <Eyebrow>{`Section ${String(i + 1).padStart(2, "0")}`}</Eyebrow>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-ink">
                {section.title}
              </h2>
            </div>
            <div className="flex max-w-2xl flex-col gap-4 text-sm leading-relaxed text-body">
              {section.paragraphs.map((paragraph, j) => (
                <p key={j} className={j === 0 ? "font-medium text-ink" : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function ContactLink() {
  return (
    <Link href="/contact" className="underline underline-offset-4 hover:text-ink">
      contact form
    </Link>
  );
}
