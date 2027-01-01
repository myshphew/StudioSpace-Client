import Link from "next/link";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="dark-section flex min-h-dvh flex-col items-center justify-center bg-neutral-950 px-6 py-16 text-center text-brand-canvas">
      <Logo dark className="text-3xl" />
      <EmptyStudio />
      <p className="eyebrow mt-8 !text-neutral-400">Error 404</p>
      <h1 className="mt-4 max-w-xl font-display text-5xl font-bold leading-[1.02] tracking-[-0.05em] sm:text-7xl">
        Page not found.
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-400">
        The lights are off here. The page has moved, or it never existed. The studios are all still
        open.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <Button asChild>
          <Link href="/">Return to Home</Link>
        </Button>
        <Button asChild variant="onDark">
          <Link href="/studios">Explore Studios</Link>
        </Button>
      </div>
    </div>
  );
}

/** An empty studio, with the lamp from the logo switched off. */
function EmptyStudio() {
  return (
    <svg
      viewBox="0 0 480 250"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-10 w-full max-w-md text-neutral-500"
      aria-hidden
    >
      {/* The room */}
      <path
        d="M96 24v142h288V24M96 166l-64 62M384 166l64 62"
        className="text-neutral-700"
        stroke="currentColor"
      />
      {/* The backdrop, rolling out over the floor */}
      <path d="M244 44h112M252 44v118q0 26-16 46h124q-12-20-12-46V44" />
      <path d="M240 40v8M360 40v8" />
      {/* The lamp */}
      <g transform="translate(125 0)" className="text-brand-canvas" stroke="currentColor">
        <path d="M37.3 0v44" />
        <path d="M0 104.85a37.32 37.32 0 0 1 34.08-37.18V44h6.49v23.67a37.32 37.32 0 0 1 34.07 37.18Z" />
        <path d="M18.66 111.34h37.32a18.66 18.66 0 0 1-37.32 0Z" />
      </g>
      {/* A stool */}
      <path d="M138 176h48M144 176l-8 48M180 176l8 48M141 200h42" />
      {/* A light on a stand, also off */}
      <path d="M400 92h40l10 34h-60ZM420 126v84M420 210l-20 18M420 210l20 18" />
    </svg>
  );
}
