import Image from "next/image";
import clapper from "@/components/marketing/stickers/clapper.svg";
import { cn } from "@/lib/utils";

const STICKERS = { clapper };

/**
 * A sticker on the home page. Only for looks, so screen readers skip it and
 * clicks go through. Put it in a `relative` parent, and give it a width, a place
 * and a tilt. It must never cover words or buttons, at any screen width.
 */
export function Sticker({
  name,
  className,
}: {
  name: keyof typeof STICKERS;
  className: string;
}) {
  return (
    <Image
      src={STICKERS[name]}
      alt=""
      className={cn(
        "pointer-events-none absolute z-10 h-auto select-none sticker-shadow",
        className,
      )}
    />
  );
}
