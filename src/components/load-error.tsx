import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/api";

/** Shown in place of content that couldn't be loaded. */
export function LoadError({ error, onRetry }: { error: unknown; onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center gap-4 rounded-md border border-dashed border-neutral-300 bg-neutral-100/60 px-8 py-16 text-center"
    >
      <p className="font-display text-2xl font-bold tracking-[-0.03em] text-neutral-950">
        This didn&rsquo;t load.
      </p>
      <p className="max-w-md text-sm leading-relaxed text-neutral-600">{errorMessage(error)}</p>
      <Button className="mt-2" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}
