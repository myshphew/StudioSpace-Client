import Image from "next/image";
import camera from "@/components/marketing/stickers/camera.svg";
import clapper from "@/components/marketing/stickers/clapper.svg";
import mug from "@/components/marketing/stickers/mug.svg";
import palette from "@/components/marketing/stickers/palette.svg";
import record from "@/components/marketing/stickers/record.svg";
import voice from "@/components/marketing/stickers/voice.svg";
import { cn } from "@/lib/utils";

const STICKERS = { camera, clapper, mug, palette, record, voice };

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
