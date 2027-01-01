import { cn } from "@/lib/utils";

/** A row of buttons that chooses which part of a list to show. On phones it scrolls sideways. */
export function FilterPills({
  label,
  options,
  value,
  onChange,
}: {
  /** Spoken name of the group, such as "Show bookings". */
  label: string;
  options: { value: string; label: string; count: number }[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="-mx-5 -my-1 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0"
    >
      {options.map((option) => {
        const isOn = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isOn}
            onClick={() => onChange(option.value)}
            className={cn(
              "inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-sm border px-4 text-sm font-semibold transition-colors",
              isOn
                ? "border-transparent bg-strong text-on-strong"
                : "border-field text-ink hover:border-ink hover:bg-quiet",
            )}
          >
            {option.label}
            <span className={cn("font-medium tabular-nums", !isOn && "text-muted")}>
              {option.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
