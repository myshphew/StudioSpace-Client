"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import type { Swiper as SwiperInstance } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { StudioImage } from "@/components/studio/studio-image";
import { cn } from "@/lib/utils";

/** The large photo with previous and next, small photos beside it, and all of them in a dialog. */
export function Gallery({ images, studioName }: { images: string[]; studioName: string }) {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [active, setActive] = useState(0);
  const hasMany = images.length > 1;
  const describe = (index: number) => `${studioName}, photo ${index + 1} of ${images.length}`;

  // Goes around at both ends.
  const show = (index: number) => swiper?.slideTo((index + images.length) % images.length);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    show(active + (e.key === "ArrowLeft" ? -1 : 1));
  };

  if (!hasMany) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 lg:aspect-[21/9]">
        <StudioImage
          src={images[0]}
          alt={`${studioName}, photo`}
          priority
          sizes="92vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className="grid gap-3 lg:grid-cols-[5fr_4fr]">
      <section
        aria-roledescription="carousel"
        aria-label={`Photos of ${studioName}`}
        onKeyDown={onKeyDown}
        className="relative min-w-0 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100"
      >
        <Swiper onSwiper={setSwiper} onSlideChange={(instance) => setActive(instance.activeIndex)}>
          {images.map((src, i) => (
            <SwiperSlide key={`${src}-${i}`} aria-hidden={i !== active}>
              <div className="relative aspect-[16/10]">
                <StudioImage
                  src={src}
                  alt={describe(i)}
                  priority={i === 0}
                  sizes="(min-width: 1024px) 55vw, 92vw"
                  className="object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="absolute bottom-3 right-3 z-10 flex items-center rounded-full bg-neutral-50/90 p-1 backdrop-blur sm:bottom-4 sm:right-4">
          <StepButton label="Previous photo" onClick={() => show(active - 1)}>
            <ChevronLeft className="size-5" aria-hidden />
          </StepButton>
          <span
            aria-live="polite"
            className="min-w-12 text-center text-xs font-semibold tabular-nums text-neutral-950"
          >
            {active + 1} of {images.length}
          </span>
          <StepButton label="Next photo" onClick={() => show(active + 1)}>
            <ChevronRight className="size-5" aria-hidden />
          </StepButton>
        </div>
      </section>

      <div className="relative grid grid-cols-2 gap-3 lg:grid-rows-2">
        {images.slice(0, 4).map((src, i) => (
          <button
            key={`${src}-${i}`}
            type="button"
            onClick={() => show(i)}
            aria-label={`Show photo ${i + 1}`}
            aria-pressed={active === i}
            className={cn(
              "relative aspect-[4/3] overflow-hidden rounded-md border border-neutral-200 bg-neutral-100 outline-offset-2 outline-neutral-950 lg:aspect-auto",
              active === i && "ring-2 ring-neutral-950",
            )}
          >
            <StudioImage
              src={src}
              alt=""
              sizes="(min-width: 1024px) 22vw, 45vw"
              className="object-cover transition-opacity duration-200 hover:opacity-85"
            />
          </button>
        ))}

        <Dialog>
          <DialogTrigger asChild>
            <Button
              variant="secondary"
              size="sm"
              className="absolute bottom-3 right-3 bg-neutral-50"
            >
              <Expand className="size-4" aria-hidden />
              View All Photos
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl sm:max-w-4xl">
            <DialogHeader>
              <DialogTitle>Photos of {studioName}</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {images.map((src, i) => (
                <div
                  key={`${src}-${i}`}
                  className="relative aspect-[16/10] overflow-hidden rounded-md bg-neutral-100"
                >
                  <StudioImage
                    src={src}
                    alt={describe(i)}
                    sizes="(min-width: 1024px) 38vw, 92vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

function StepButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex size-10 items-center justify-center rounded-full text-neutral-950 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950"
    >
      {children}
    </button>
  );
}
