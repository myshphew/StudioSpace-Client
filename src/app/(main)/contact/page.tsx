import { PageHeader } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/section";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata = {
  title: "Contact — StudioSpace",
  description: "Questions about a space, hosting or partnerships? Write to the StudioSpace team.",
};

export default function ContactPage() {
  return (
    <div className="container-page pb-24">
      <PageHeader
        eyebrow="Contact"
        title="Talk to a person, not a form black hole."
        description="Questions about a space, ideas for hosting, or something else entirely — every message reaches our small team."
      />

      <div className="mt-20 grid gap-16 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
        <Reveal>
          <ContactForm />
        </Reveal>

        <Reveal delay={80} className="flex flex-col gap-8">
          <aside className="flex flex-col gap-6 rounded-lg border border-neutral-200 bg-neutral-50 p-6 sm:p-7">
            <div className="flex flex-col gap-2">
              <Eyebrow>Where your message goes</Eyebrow>
              <p className="text-sm leading-relaxed text-neutral-700">
                Straight to the StudioSpace team in Dhaka. The form is open day and night, and we
                answer by email.
              </p>
            </div>
            <div className="flex flex-col gap-2 border-t border-neutral-200 pt-6">
              <Eyebrow>Before you write</Eyebrow>
              <p className="text-sm leading-relaxed text-neutral-700">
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
