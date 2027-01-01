"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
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

/** The large photo with previous and next, the next two beside it, and all of them in a dialog. */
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
      <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-quiet lg:aspect-[21/9]">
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
    <div className="grid gap-3 lg:h-[clamp(400px,38vw,560px)] lg:grid-cols-[2fr_1fr]">
      <section
        aria-roledescription="carousel"
        aria-label={`Photos of ${studioName}`}
        onKeyDown={onKeyDown}
        className="relative min-h-0 min-w-0 overflow-hidden rounded-md bg-quiet"
      >
        <Swiper
          onSwiper={setSwiper}
          onSlideChange={(instance) => setActive(instance.activeIndex)}
          className="h-full"
        >
          {images.map((src, i) => (
            <SwiperSlide key={`${src}-${i}`} aria-hidden={i !== active}>
              <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full">
                <StudioImage
                  src={src}
                  alt={describe(i)}
                  priority={i === 0}
                  sizes="(min-width: 1024px) 62vw, 92vw"
                  className="object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 flex items-center justify-between sm:inset-x-5 sm:bottom-5">
          <span
            aria-live="polite"
            className="rounded-sm bg-brand-charcoal px-3.5 py-2 text-[15px] font-semibold tabular-nums text-brand-canvas"
          >
            {active + 1} of {images.length}
          </span>
          <span className="pointer-events-auto flex gap-2">
            <StepButton label="Previous photo" onClick={() => show(active - 1)}>
              <ChevronLeft className="size-5" aria-hidden />
            </StepButton>
            <StepButton label="Next photo" onClick={() => show(active + 1)}>
              <ChevronRight className="size-5" aria-hidden />
            </StepButton>
          </span>
        </div>
      </section>

      <div className="relative grid min-h-0 auto-rows-fr grid-cols-2 gap-3 lg:grid-cols-1">
        {images.slice(1, 3).map((src, i) => (
          <button
            key={`${src}-${i}`}
            type="button"
            onClick={() => show(i + 1)}
            aria-label={`Show photo ${i + 2}`}
            aria-pressed={active === i + 1}
            className="relative aspect-[4/3] min-h-0 overflow-hidden rounded-md bg-quiet outline-offset-2 lg:aspect-auto"
          >
            <StudioImage
              src={src}
              alt=""
              sizes="(min-width: 1024px) 31vw, 45vw"
              className="object-cover transition-opacity duration-200 hover:opacity-85"
            />
          </button>
        ))}

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="onDark" size="sm" className="absolute bottom-3 right-3">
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
                  className="relative aspect-[16/10] overflow-hidden rounded-md bg-quiet"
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
      className="flex size-12 items-center justify-center rounded-full bg-brand-canvas text-brand-charcoal transition-colors hover:bg-white"
    >
      {children}
    </button>
  );
}
