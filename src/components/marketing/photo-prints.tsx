import Image from "next/image";
import stamp from "@/components/marketing/stamp.svg";
import { Reveal } from "@/components/reveal";
import { IMG } from "@/lib/photos";
import { cn } from "@/lib/utils";

/** From the bottom of the pile to the top. Sizes follow the width of the pile. */
const PRINTS = [
  {
    src: IMG.loungeSofa,
    alt: "A brown leather sofa in a light, quiet room",
    className: "left-[2%] top-[4%] w-[55%] -rotate-7",
    photo: "aspect-[13/10]",
  },
  {
    src: IMG.musicRoomGuitars,
    alt: "Guitars on the wall above a mixing desk in a music studio",
    className: "right-[3%] top-[9%] w-[52%] rotate-5",
    photo: "aspect-[10/11] object-[38%_50%]",
  },
  {
    src: IMG.photoStudioCyc,
    alt: "A photo studio with large lights around a white backdrop",
    className: "bottom-[2%] left-[4%] w-[57%] -rotate-2",
    photo: "aspect-[13/9]",
  },
];

/**
 * Printed photos of studios lying on the page, with the stamp on the corner.
 * Paper is white in both themes, so the prints and the stamp never change.
 */
export function PhotoPrints({ className }: { className?: string }) {
  return (
    <Reveal className={cn("@container relative aspect-[624/580]", className)}>
      {PRINTS.map((print) => (
        <div
          key={print.src}
          className={cn(
            "absolute rounded-xs bg-white p-[2cqw] pb-[5.5cqw] shadow-print",
            print.className,
          )}
        >
          <Image
            src={print.src}
            alt={print.alt}
            width={1600}
            height={1067}
            sizes="(min-width: 1024px) 26vw, 52vw"
            className={cn("w-full object-cover", print.photo)}
          />
        </div>
      ))}
      <Image
        src={stamp}
        alt="StudioSpace, spaces for ideas"
        className="absolute bottom-[3%] right-[4%] size-[28cqw] -rotate-12 rounded-full bg-white p-[1.5cqw] shadow-print"
      />
    </Reveal>
  );
}
