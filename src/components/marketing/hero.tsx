import Image from "next/image";
import { Lamp } from "@/components/lamp";
import { SearchBar } from "@/components/marketing/search-bar";
import { Sticker } from "@/components/marketing/sticker";
import { IMG } from "@/lib/photos";

const ROOMS = [IMG.rehearsalRoom, IMG.whiteDaylight, IMG.neonCorridor, IMG.glassCorridor, IMG.loungeSofa];

/** The first thing on the home page: the lamp from the logo, with the search in its light. */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-room [--half:calc(var(--lamp)/2)] [--lamp:min(clamp(140px,25svh,230px),42vw)] [--spread:max(46vw,240px)] [--top:calc(var(--lamp)*0.945)]"
    >
      <div aria-hidden="true" className="light-on beam absolute inset-0 bg-beam" />
      <Lamp
        lit
        cord={6}
        className="absolute left-1/2 top-0 w-(--lamp) -translate-x-1/2"
        glowClassName="lamp-on"
      />
      <Sticker
        name="camera"
        className="left-[5%] top-10 w-18 -rotate-10 sm:left-[9%] sm:top-20 sm:w-30 lg:left-[11%] lg:top-28 lg:w-40"
      />

      <div className="container-page relative flex flex-col items-center gap-6 pt-[calc(var(--lamp)*1.283+2.5rem)] text-center">
        <h1 id="hero-heading" className="type-hero text-ink">
          Find your space.
          <br />
          Make something extraordinary.
        </h1>
        <p className="max-w-[520px] text-base leading-relaxed text-body sm:text-lg">
          From photography studios to podcast rooms, discover creative spaces that bring your next
          big idea to life.
        </p>
        <div className="mt-4 w-full max-w-[1040px] text-left">
          <SearchBar />
        </div>
      </div>

      <div className="relative grid grid-cols-3 gap-3 px-3 pb-3 pt-12 sm:pt-16 lg:grid-cols-5">
        {ROOMS.map((src, i) => (
          <div
            key={src}
            className={`relative h-36 overflow-hidden rounded-md bg-quiet sm:h-56 lg:h-70 ${i > 2 ? "hidden lg:block" : ""}`}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 1024px) 20vw, 33vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
