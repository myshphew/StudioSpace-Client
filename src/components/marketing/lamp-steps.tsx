import { Lamp } from "@/components/lamp";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

export interface LampStep {
  title: string;
  copy: string;
  /** The room is yours from this step on. */
  isLit?: boolean;
}

/**
 * Numbered steps under a row of lamps, which hang a little lower each time.
 * They come on at the step where the host has said yes.
 */
export function LampSteps({ steps, className }: { steps: LampStep[]; className?: string }) {
  return (
    <ol
      className={cn(
        "grid grid-cols-2 gap-x-6 gap-y-12 border-t-2 border-ink lg:grid-cols-4 lg:gap-x-7",
        className,
      )}
    >
      {steps.map((step, i) => (
        <Reveal as="li" key={step.title} className="flex flex-col">
          <div className="h-44 lg:h-60">
            <Lamp
              lit={step.isLit}
              cord={10 + Math.min(i, 2) * 12}
              className="w-20 lg:w-28"
              glowClassName={step.isLit ? "lamp-waits" : undefined}
            />
          </div>
          <h3 className="type-card text-ink">
            {i + 1}. {step.title}
          </h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-body">{step.copy}</p>
        </Reveal>
      ))}
    </ol>
  );
}
