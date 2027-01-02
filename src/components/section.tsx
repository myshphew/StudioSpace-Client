import { cn } from "@/lib/utils";

/** A section's title, with one sentence under it. */
export function SectionHeading({
  title,
  description,
  className,
  id,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <h2 id={id} className="type-section max-w-3xl text-ink">
        {title}
      </h2>
      {description ? <p className="max-w-xl leading-relaxed text-body">{description}</p> : null}
    </div>
  );
}

/** The title at the top of every page except Home and the account pages. */
export function PageHeader({
  title,
  description,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("flex flex-col gap-5 pt-12 sm:pt-14", className)}>
      <h1 className="type-page max-w-4xl text-ink">{title}</h1>
      {description ? (
        <p className="max-w-2xl text-lg leading-relaxed text-body">{description}</p>
      ) : null}
    </header>
  );
}

/** The title at the top of an account page, beside the account menu. */
export function AccountHeader({
  title,
  description,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("flex flex-col gap-2.5", className)}>
      <h1 className="type-account text-ink">{title}</h1>
      {description ? (
        <p className="max-w-[800px] leading-relaxed text-body">{description}</p>
      ) : null}
    </header>
  );
}
