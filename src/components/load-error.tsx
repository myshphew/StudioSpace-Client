import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/api";

/** Shown in place of content that couldn't be loaded. */
export function LoadError({ error, onRetry }: { error: unknown; onRetry: () => void }) {
  return (
    <EmptyState
      role="alert"
      title="This didn't load."
      description={errorMessage(error)}
      action={<Button onClick={onRetry}>Try again</Button>}
    />
  );
}
