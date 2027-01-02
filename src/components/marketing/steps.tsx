import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

export interface Step {
  title: string;
  copy: string;
}

/** Steps that happen in this order, each under its number. */
export function Steps({ steps, className }: { steps: Step[]; className?: string }) {
  return (
    <ol className={cn("grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-x-7", className)}>
      {steps.map((step, i) => (
        <Reveal as="li" key={step.title} className="flex flex-col border-t-2 border-ink pt-5">
          <span className="type-section leading-none text-ink" aria-hidden>
            {i + 1}
          </span>
          <h3 className="type-card mt-8 text-ink lg:mt-14">{step.title}</h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-body">{step.copy}</p>
        </Reveal>
      ))}
    </ol>
  );
}
