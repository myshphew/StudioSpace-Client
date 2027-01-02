import Image from "next/image";
import artStudio from "@/components/marketing/prints/art-studio.jpg";
import photoStudio from "@/components/marketing/prints/photo-studio.jpg";
import recordingStudio from "@/components/marketing/prints/recording-studio.jpg";
import stamp from "@/components/marketing/stamp.svg";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

/**
 * From the bottom of the pile to the top. Sizes follow the width of the pile.
 * The photos are from Unsplash and saved here, so they never change.
 */
const PRINTS = [
  {
    src: artStudio,
    alt: "A painter's studio with canvases, a white chair and shelves of paint",
    className: "left-[5.2%] top-[4%] w-[55%] -rotate-7",
    photo: "aspect-[13/10] object-[60%_50%]",
  },
  {
    src: photoStudio,
    alt: "A wooden chair in front of a glowing orange backdrop",
    className: "right-[3%] top-[10.7%] w-[52%] rotate-5",
    photo: "aspect-[10/11] object-[52%_50%]",
  },
  {
    src: recordingStudio,
    alt: "A wood-lined recording studio with speakers around a mixing desk",
    className: "bottom-[2%] left-[0.8%] w-[57%] -rotate-2",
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
          key={print.alt}
          className={cn(
            "absolute rounded-xs bg-white p-[2cqw] pb-[5.5cqw] shadow-print",
            print.className,
          )}
        >
          <Image
            src={print.src}
            alt={print.alt}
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
