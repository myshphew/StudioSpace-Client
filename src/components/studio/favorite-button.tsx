"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { api, errorMessage } from "@/lib/api";
import { useSession } from "@/lib/auth/session";
import { useFavorites } from "@/lib/favorites";
import { withNext } from "@/lib/safe-next";
import { cn } from "@/lib/utils";

export function FavoriteButton({
  studioId,
  studioName,
  className,
}: {
  studioId: string;
  studioName: string;
  className?: string;
}) {
  const { user, ready } = useSession();
  const router = useRouter();
  const { data, mutate } = useFavorites();
  // What was just asked for, shown at once while the server saves it.
  const [wanted, setWanted] = useState<boolean | null>(null);
  const active = wanted ?? data?.studios.some((studio) => studio.id === studioId) ?? false;

  const onClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!ready || wanted !== null) return;
    if (!user) {
      toast("Log in to save this studio", {
        description: "Your favorites are kept in your StudioSpace account.",
      });
      router.push(withNext("/login", window.location.pathname + window.location.search));
      return;
    }
    setWanted(!active);
    try {
      await api(`/favorites/${studioId}`, { method: active ? "DELETE" : "PUT" });
      toast.success(active ? "Removed from favorites." : "Added to favorites.");
      await mutate();
    } catch (error) {
      toast.error(errorMessage(error));
    }
    setWanted(null);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={active ? `Remove ${studioName} from favorites` : `Save ${studioName}`}
      aria-pressed={active}
      className={cn(
        "flex size-11 shrink-0 items-center justify-center rounded-full bg-surface text-ink transition-colors hover:bg-quiet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
        className,
      )}
    >
      <Heart
        className={cn(
          "size-5 transition-colors",
          active && "fill-error text-error",
        )}
        aria-hidden
      />
    </button>
  );
}
