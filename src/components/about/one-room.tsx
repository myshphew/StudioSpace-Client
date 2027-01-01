"use client";

import { useEffect, useRef, useState } from "react";
import { Room, roomColours, type RoomLight } from "@/components/about/room-drawing";
import { Band, Painting, PhotoShoot, Podcast } from "@/components/about/room-things";
import { cn } from "@/lib/utils";

const DAY: { time: string; light: RoomLight; line: string; things: React.ReactNode }[] = [
  {
    time: "8 AM",
    light: "morning",
    line: "A photographer borrows the morning light.",
    things: <PhotoShoot />,
  },
  {
    time: "12 PM",
    light: "noon",
    line: "A painter takes over the floor.",
    things: <Painting />,
  },
  {
    time: "4 PM",
    light: "afternoon",
    line: "Two friends record their first episode.",
    things: <Podcast />,
  },
  { time: "8 PM", light: "night", line: "A band turns it up.", things: <Band /> },
];

/** Each part of the scroll belongs to one time. The first one is the empty room. */
const PARTS = DAY.length + 1;

/**
 * One room through a whole day. The room stays in view while the page scrolls past,
 * and every part of the scroll brings the next guest. The times at the bottom do the same.
 * On very low screens nothing stays in view, so there only the times change the room.
 */
export function OneRoom({ title, intro }: { title: string; intro: string }) {
  const [now, setNow] = useState(0);
  const parts = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Watches which part is at the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting);
        if (entry) setNow(parts.current.indexOf(entry.target as HTMLDivElement));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const part of parts.current) if (part) observer.observe(part);
    return () => observer.disconnect();
  }, []);

  function goTo(part: number) {
    setNow(part);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    parts.current[part]?.scrollIntoView({ behavior: still ? "auto" : "smooth" });
  }

  return (
    <section aria-labelledby="about-heading" className="relative h-[440svh] low:h-auto">
      <div
        style={roomColours(now ? DAY[now - 1].light : "empty")}
        className={cn(
          "@container sticky top-[68px] h-[calc(100svh-68px)] overflow-clip text-(--pen) transition-colors duration-300 lg:top-20 lg:h-[calc(100svh-80px)]",
          "low:static low:h-[640px] beside:low:h-[440px]",
        )}
      >
        <div
          className={cn(
            "absolute inset-0 [--lift:56px] beside:[--lift:0px]",
            // The empty room makes space for the longer words, where those are above it.
            now ? "[--room:min(50svh,100cqw,100svh-310px)]" : "[--room:min(50svh,100cqw,100svh-390px)]",
            "low:[--room:min(270px,100cqw)]",
            "beside:[--room:min(90svh-72px,58cqw,900px)] beside:low:[--room:min(340px,46cqw)]",
          )}
        >
          <Room>
            {DAY.map(({ time, things }, i) => (
              <g
                key={time}
                className={cn(
                  "transition-[opacity,transform] duration-500 ease-emphasized motion-reduce:transition-none",
                  now === i + 1 ? "delay-200" : "translate-y-6 opacity-0",
                )}
              >
                {things}
              </g>
            ))}
          </Room>
        </div>

        <div className="container-page relative h-full">
          <div className="relative top-[clamp(28px,7svh,72px)] beside:top-[clamp(40px,13svh,140px)] beside:w-[min(41cqw,600px)]">
            <Words shown={now === 0}>
              <h1
                id="about-heading"
                className="type-page text-[clamp(2rem,min(11cqw,6.4svh),4rem)] lg:text-[clamp(2.5rem,4.6vw,4rem)]"
              >
                {title}
              </h1>
              <p className="mt-4 max-w-[460px] leading-relaxed sm:text-lg lg:mt-5">{intro}</p>
            </Words>
            {DAY.map(({ time, line }, i) => (
              <Words key={time} shown={now === i + 1}>
                <p className="whitespace-nowrap font-display text-[clamp(4rem,min(21cqw,16svh),6.5rem)] font-bold leading-[0.86] tracking-[-0.06em] beside:text-[clamp(4.5rem,min(10.5cqw,20svh),10.5rem)]">
                  {time}
                </p>
                <p className="mt-4 max-w-[470px] text-balance font-display text-[clamp(1.5rem,2.7cqw,2.5rem)] font-bold leading-[1.1] tracking-[-0.035em] lg:mt-5">
                  {line}
                </p>
              </Words>
            ))}
          </div>

          <div
            role="group"
            aria-label="Times of day"
            className="absolute inset-x-5 bottom-1.5 flex justify-between [--color-ink:var(--pen)] md:inset-x-8 beside:right-auto beside:bottom-[8svh] beside:gap-7 xl:left-16"
          >
            {DAY.map(({ time }, i) => (
              <button
                key={time}
                type="button"
                aria-pressed={now === i + 1}
                onClick={() => goTo(i + 1)}
                className={cn(
                  "relative min-h-11 min-w-11 text-left font-semibold",
                  now === i + 1 && "line-mark",
                )}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 low:hidden">
        {Array.from({ length: PARTS }, (_, i) => (
          <div
            key={i}
            ref={(el) => {
              parts.current[i] = el;
            }}
            className="h-1/5 scroll-mt-[30svh]"
          />
        ))}
      </div>
    </section>
  );
}

/** All the words lie on top of each other. Screen readers can read them in order. */
function Words({ shown, children }: { shown: boolean; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "absolute inset-x-0 top-0 transition-opacity duration-300 motion-reduce:transition-none",
        shown ? "delay-150" : "pointer-events-none opacity-0",
      )}
    >
      {children}
    </div>
  );
}
