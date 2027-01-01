import { PageHeader } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata = {
  title: "Contact",
  description: "Questions about a space, hosting or partnerships? Write to the StudioSpace team.",
};

export default function ContactPage() {
  return (
    <div className="container-page pb-24">
      <PageHeader
        title="Talk to a person, not a form black hole."
        description="Questions about a space, ideas for hosting, or something else entirely — every message reaches our small team."
      />

      <div className="mt-14 grid gap-16 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
        <Reveal>
          <ContactForm />
        </Reveal>

        <Reveal delay={80} className="flex flex-col gap-8">
          <aside className="flex flex-col gap-6 rounded-lg border border-line bg-surface p-6 sm:p-7">
            <div className="flex flex-col gap-2">
              <h2 className="type-card text-ink">Where your message goes</h2>
              <p className="text-[15px] leading-relaxed text-body">
                Straight to the StudioSpace team in Dhaka. The form is open day and night, and we
                answer by email.
              </p>
            </div>
            <div className="flex flex-col gap-2 border-t border-line pt-6">
              <h2 className="type-card text-ink">Before you write</h2>
              <p className="text-[15px] leading-relaxed text-body">
                Questions about one studio are best asked in your booking request. The host gets
                your message right away.
              </p>
            </div>
          </aside>
        </Reveal>
      </div>
    </div>
  );
}
