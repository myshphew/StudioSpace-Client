"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/** A person's photo, or their initials when there is none or it doesn't load. */
export function Avatar({
  name,
  image,
  className,
}: {
  name: string;
  image?: string | null;
  className?: string;
}) {
  const [broken, setBroken] = useState<string | null>(null);
  const showPhoto = Boolean(image) && broken !== image;

  return (
    <span
      className={cn(
        "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-neutral-950 font-display text-sm font-bold text-brand-canvas",
        className,
      )}
    >
      {showPhoto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image!}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setBroken(image!)}
          className="size-full object-cover"
        />
      ) : (
        initials(name)
      )}
    </span>
  );
}

function initials(name: string) {
  const letters = name
    .split(" ")
    .map((part) => part.charAt(0))
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return letters || "S";
}
