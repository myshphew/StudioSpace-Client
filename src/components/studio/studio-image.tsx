import Image from "next/image";
import { ImageIcon } from "lucide-react";

/**
 * A studio photo that fills its parent, which sets the shape. Drafts may not
 * have a photo yet, so there is a quiet stand-in for that.
 */
export function StudioImage({
  src,
  alt,
  className,
  priority,
  sizes = "(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 92vw",
}: {
  src: string | null | undefined;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  if (!src) {
    return (
      <span className="absolute inset-0 flex items-center justify-center text-neutral-500">
        <ImageIcon className="size-6" aria-hidden />
        <span className="sr-only">No photo yet</span>
      </span>
    );
  }
  return (
    <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={className} />
  );
}
