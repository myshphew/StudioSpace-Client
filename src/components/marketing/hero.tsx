"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { Swiper as SwiperInstance } from "swiper";
import { Autoplay, EffectFade } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import type { StudioCategory } from "@/lib/types";
import { CATEGORY_META } from "@/lib/constants";
import { IMG } from "@/lib/photos";
import { Eyebrow } from "@/components/section";
import { Button } from "@/components/ui/button";

interface HeroSlide {
  category: StudioCategory;
  /** The last word of the headline gets its own style. */
  headline: [line: string, start: string, lastWord: string];
  text: string;
  image: string;
  alt: string;
}

const SLIDES: HeroSlide[] = [
  {
    category: "photography",
    headline: ["Find your space.", "Make something", "extraordinary."],
    text: "From photography studios to podcast rooms, discover creative spaces that bring your next big idea to life.",
    image: IMG.photoStudioCyc,
    alt: "A photography studio with a white backdrop wall, softboxes and lighting stands",
  },
  {
    category: "podcast",
    headline: ["Find the quiet.", "Make yourself", "heard."],
    text: "Book a podcast room with the microphones and the silence your next episode needs.",
    image: IMG.sm7bDark,
    alt: "A podcast microphone on a boom arm against a dark background",
  },
  {
    category: "music",
    headline: ["Plug in.", "Play it", "louder."],
    text: "Rehearse, record or mix in a music studio, and book only the hours you need.",
    image: IMG.musicRoomGuitars,
    alt: "A music studio with guitars on the wall and a mixing desk",
  },
];

const QUERY = "(prefers-reduced-motion: reduce)";
const watchMotion = (onChange: () => void) => {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/** The first thing on the home page: one slide each for photography, podcasts and music. */
export function Hero() {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [current, setCurrent] = useState(0);
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  // Until the page knows better, don't move.
  const reducedMotion = useSyncExternalStore(
    watchMotion,
    () => window.matchMedia(QUERY).matches,
    () => true,
  );
  const isPlaying = choice ? choice === "play" : !reducedMotion;

  useEffect(() => {
    if (!swiper || swiper.destroyed) return;
    if (isPlaying) swiper.autoplay.start();
    else swiper.autoplay.stop();
  }, [swiper, isPlaying]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="What you can book"
      className="relative"
      // Nothing should move away from someone using the keyboard.
      onFocus={() => swiper?.autoplay.pause()}
      onBlur={() => swiper?.autoplay.resume()}
    >
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={reducedMotion ? 0 : 500}
        rewind
        autoplay={{
          enabled: false,
          delay: 7000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        onSwiper={setSwiper}
        onInit={(instance) => setCurrent(instance.activeIndex)}
        onSlideChange={(instance) => setCurrent(instance.activeIndex)}
        aria-live={isPlaying ? "off" : "polite"}
        // The extra edge keeps focus outlines from being cut off.
        className="-m-1.5 p-1.5"
      >
        {SLIDES.map((slide, i) => (
          <SwiperSlide
            key={slide.category}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${SLIDES.length}`}
            // Hidden slides can't be reached with the keyboard.
            inert={i !== current}
            className="!h-auto"
          >
            <Slide slide={slide} isFirst={i === 0} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="absolute bottom-4 right-4 z-10 flex items-center rounded-full bg-neutral-50/90 p-1 backdrop-blur">
        <Control label="Previous slide" onClick={() => swiper?.slidePrev()}>
          <ChevronLeft className="size-4" aria-hidden />
        </Control>
        <span className="min-w-9 text-center text-xs font-semibold tabular-nums text-neutral-950">
          {current + 1} / {SLIDES.length}
        </span>
        <Control label="Next slide" onClick={() => swiper?.slideNext()}>
          <ChevronRight className="size-4" aria-hidden />
        </Control>
        <Control
          label={isPlaying ? "Pause slides" : "Play slides"}
          onClick={() => setChoice(isPlaying ? "pause" : "play")}
        >
          {isPlaying ? (
            <Pause className="size-3.5" aria-hidden />
          ) : (
            <Play className="size-3.5" aria-hidden />
          )}
        </Control>
      </div>
    </section>
  );
}

function Slide({ slide, isFirst }: { slide: HeroSlide; isFirst: boolean }) {
  const [line, start, lastWord] = slide.headline;
  // One main heading per page.
  const Title = isFirst ? "h1" : "h2";

  return (
    <div className="grid h-full grid-rows-[1fr_auto] gap-8 lg:grid-cols-[7fr_5fr] lg:grid-rows-1 lg:gap-12">
      <div className="flex max-w-3xl flex-col items-start gap-6">
        <Eyebrow>A creative space marketplace</Eyebrow>
        <Title className="text-display text-[clamp(3.25rem,8vw,6.5rem)] text-neutral-950">
          {line}
          <br />
          {start}{" "}
          <span className="font-editorial font-normal italic tracking-[-0.02em]">{lastWord}</span>
        </Title>
        <p className="max-w-lg text-base leading-relaxed text-neutral-700 sm:text-lg">
          {slide.text}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <Button asChild>
            <Link href="/studios">Explore Studios</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/studios">Host Your Space</Link>
          </Button>
        </div>
      </div>

      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-neutral-200 lg:aspect-auto lg:min-h-[420px]">
        <Image
          src={slide.image}
          alt={slide.alt}
          fill
          priority={isFirst}
          sizes="(min-width: 1024px) 41vw, 92vw"
          className="object-cover"
        />
        <Link
          href={`/studios?category=${slide.category}`}
          className="absolute bottom-4 left-4 hidden rounded-full bg-neutral-50/90 px-4 py-2.5 text-xs font-semibold text-neutral-950 backdrop-blur transition-colors hover:bg-neutral-50 sm:block"
        >
          {CATEGORY_META[slide.category].label}
        </Link>
      </div>
    </div>
  );
}

function Control({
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
      className="flex size-9 items-center justify-center rounded-full text-neutral-950 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-neutral-950"
    >
      {children}
    </button>
  );
}
