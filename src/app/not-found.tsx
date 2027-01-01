import Link from "next/link";
import { Logo } from "@/components/logo";
import { Room } from "@/components/room";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="dark-section relative min-h-dvh overflow-hidden">
      <Room cord={18} className="[--lamp:clamp(150px,26svh,260px)] [--spread:max(39vw,220px)]">
        {/* On phones, only the walls and floor, kept clear of the words */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="size-full md:hidden"
        >
          <path
            vectorEffect="non-scaling-stroke"
            d="M0 11 5 15V92L0 97M100 11 95 15V92L100 97M5 15H95M5 92H95"
          />
        </svg>
        {/* The walls and floor, a light on its stand, and a stool */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="hidden size-full md:block"
        >
          <path d="M0 60 300 190V690L0 860M1440 60 1140 190V690L1440 860M300 190H1140M300 690H1140" />
          <path d="M190 560l-44 230M190 560l44 230M190 560v205M162 470h56l20 90h-96Z" />
          <path d="M1200 640h96M1212 640l-14 140M1284 640l14 140M1206 712h84" />
        </svg>
      </Room>
      <Link
        href="/"
        aria-label="StudioSpace — home"
        className="absolute left-5 top-3.5 rounded-xs py-2.5 sm:left-8 xl:left-16"
      >
        <Logo className="max-sm:text-[19px]" />
      </Link>
      <div className="pointer-events-none relative flex flex-col items-center gap-5 px-6 pb-16 pt-[max(25rem,48svh)] text-center">
        <h1 className="type-page">Nobody&rsquo;s in this room.</h1>
        <p className="max-w-[440px] text-lg leading-relaxed text-body">
          We couldn&rsquo;t find that page. It may have moved, or it never existed. The studios are
          all still here.
        </p>
        <div className="pointer-events-auto mt-3 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/">Return to Home</Link>
          </Button>
          <Button asChild variant="secondary" className="bg-night">
            <Link href="/studios">Explore Studios</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
