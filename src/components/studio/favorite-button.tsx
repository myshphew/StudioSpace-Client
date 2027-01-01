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
  size = "md",
}: {
  studioId: string;
  studioName: string;
  className?: string;
  size?: "sm" | "md";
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
        "flex items-center justify-center rounded-full border border-neutral-200 bg-neutral-50/90 backdrop-blur transition-colors hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950",
        size === "md" ? "size-10" : "size-9",
        className,
      )}
    >
      <Heart
        className={cn(
          size === "md" ? "size-[18px]" : "size-4",
          "transition-colors",
          active ? "fill-error text-error" : "text-neutral-800",
        )}
        aria-hidden
      />
    </button>
  );
}
