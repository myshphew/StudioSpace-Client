import { cn } from "@/lib/utils";

/** Shown where there is nothing yet: what it is for, and where to go next. */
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
        "flex flex-col items-center rounded-lg bg-quiet px-6 py-16 text-center sm:px-8 sm:py-20",
        className,
      )}
    >
      <p className="type-block text-ink">{title}</p>
      <p className="mt-3 max-w-md leading-relaxed text-body">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
