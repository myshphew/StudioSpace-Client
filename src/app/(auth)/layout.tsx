import Link from "next/link";
import { Logo } from "@/components/logo";
import { Room } from "@/components/room";
import { ThemeButton } from "@/components/theme-button";

/** The room from the 404 page with the lamp on, set up for a shoot. The form is the backdrop. */
export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-room">
      <Room
        startsLit
        cord={10}
        className="[--lamp:clamp(92px,12svh,140px)] [--spread:max(42vw,260px)]"
      >
        <RoomLines />
      </Room>

      <header className="pointer-events-none relative flex items-start justify-between px-5 pt-5 sm:px-8 xl:px-16">
        <Link
          href="/"
          aria-label="StudioSpace — home"
          className="pointer-events-auto -mt-0.5 rounded-xs py-2.5"
        >
          <Logo className="max-sm:text-[19px]" />
        </Link>
        <ThemeButton className="pointer-events-auto -mr-2.5" />
      </header>

      <main
        id="main"
        className="relative mx-auto mb-10 mt-[calc(clamp(92px,12svh,140px)*1.37-2.25rem)] w-[calc(100%-2rem)] max-w-[480px]"
      >
        <BackdropStand />
        <div className="relative rounded-b-lg border border-t-0 border-line bg-surface px-5 pb-6 pt-9 shadow-card sm:px-10 sm:pb-7">
          {children}
        </div>
      </main>
    </div>
  );
}

const LINES = { fill: "none", stroke: "currentColor", strokeWidth: 2 } as const;

/** The walls and floor, which stretch with the page, a camera and a stool. */
function RoomLines() {
  return (
    <>
      <svg {...LINES} viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full">
        <path
          vectorEffect="non-scaling-stroke"
          d="M0 6 16 14V83L0 98M100 6 84 14V83L100 98M16 14H84M16 83H84"
        />
      </svg>
      <svg
        {...LINES}
        viewBox="0 0 160 320"
        className="absolute bottom-[7%] left-[8vw] hidden w-[140px] lg:block"
      >
        <path d="M22 26h20l8-16h34l8 16h20a8 8 0 0 1 8 8v46a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8V34a8 8 0 0 1 8-8ZM120 42l26-8v46l-26-8M30 42h16" />
        <path d="M52 88h30v14H52ZM60 102 18 312M67 102v196M74 102l42 210" />
      </svg>
      <svg
        {...LINES}
        viewBox="0 0 108 148"
        className="absolute bottom-[9%] right-[9vw] hidden w-[108px] lg:block"
      >
        <path d="M6 4h96M18 4 4 144M90 4l14 140M11 76h86" />
      </svg>
    </>
  );
}

/** What holds the backdrop up: the roll of paper, and a stand on each side. */
function BackdropStand() {
  return (
    <div aria-hidden="true">
      <div className="hidden text-field sm:block">
        <StandLeg className="-left-[54px]" />
        <StandLeg className="-right-[54px]" />
      </div>
      <div className="absolute -inset-x-2 top-0 z-10 h-3.5 -translate-y-1/2 rounded-full bg-ink sm:-inset-x-10" />
    </div>
  );
}

function StandLeg({ className }: { className: string }) {
  return (
    <div className={`absolute -bottom-9 top-0 flex w-[60px] flex-col items-center ${className}`}>
      <span className="w-0.5 flex-1 bg-current" />
      <svg {...LINES} viewBox="0 0 60 76" className="w-full">
        <path d="M30 0v62M30 0 4 74M30 0l26 74" />
      </svg>
    </div>
  );
}
