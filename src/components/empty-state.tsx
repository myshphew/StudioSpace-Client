import { Lamp } from "@/components/lamp";
import { cn } from "@/lib/utils";

/** Shown where there is nothing yet: a quiet room with the lamp off. */
export function EmptyState({
  title,
  description,
  action,
  className,
  role,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
  role?: "alert";
}) {
  return (
    <div
      role={role}
      className={cn(
        "flex flex-col items-center rounded-lg bg-quiet px-6 pb-14 text-center sm:px-8",
        className,
      )}
    >
      <Lamp cord={14} className="w-20" />
      <p className="type-block mt-8 text-ink">{title}</p>
      <p className="mt-3 max-w-md leading-relaxed text-body">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
