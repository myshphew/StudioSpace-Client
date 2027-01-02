import { Lamp } from "@/components/lamp";
import { cn } from "@/lib/utils";

/**
 * A lit room with the things you find in that kind of studio. Only for looks,
 * so screen readers skip it. `category` is undefined until it is known, and the
 * room stays empty until then. Types without their own drawing get a chair and
 * a vase, so new ones in the database work too.
 */
export function StudioDrawing({
  category,
  className,
}: {
  category: string | undefined;
  className?: string;
}) {
  const things = category === undefined ? null : (ROOMS[category] ?? <ChairRoom />);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative min-h-96 overflow-hidden text-field [--half:46px] [--spread:176px] [--top:91px]",
        className,
      )}
    >
      <div className="beam light-on absolute inset-0 bg-lit" />
      <svg
        viewBox="0 0 400 384"
        width="400"
        height="384"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute bottom-0 left-1/2 max-w-none -translate-x-1/2 overflow-visible"
      >
        {/* The walls go on above the drawing, for when the box is taller. */}
        <path d="M0 384 46 306V-400M400 384 354 306V-400M46 306H354" />
        {things}
      </svg>
      <Lamp
        lit
        cord={8}
        className="absolute left-1/2 top-0 w-[92px] -translate-x-1/2"
        glowClassName="lamp-on"
      />
    </div>
  );
}

/** By the id of the category in the database. The About page shows them all side by side. */
export const ROOMS: Record<string, React.ReactNode> = {
  podcast: <PodcastRoom />,
  photography: <PhotographyRoom />,
  film: <FilmRoom />,
  music: <MusicRoom />,
  art: <ArtRoom />,
};

/** A director's chair, and a stool with a vase. */
function ChairRoom() {
  return (
    <>
      <g transform="translate(9 0)">
        <DirectorsChair />
      </g>
      <VaseOnStool />
    </>
  );
}

/** A microphone on a desk arm and headphones on the table, with a stool beside it. */
function PodcastRoom() {
  return (
    <>
      <path d="M112 279 100 346M244 279l12 67" />
      <rect x="92" y="270" width="172" height="9" rx="2" className="fill-lit" />
      <path d="M118 256 104 192M127 256 113 190M113 179l73-19M115 188l73-19M194 171v11" />
      <g className="fill-lit">
        <rect x="114" y="256" width="17" height="14" rx="2" />
        <circle cx="108" cy="186" r="7" />
        <circle cx="194" cy="164" r="7" />
        <rect x="176" y="182" width="36" height="66" rx="18" />
      </g>
      <path d="M176 212h36M184 221h20M184 229h20M187 237h14" />
      <path d="M226 256a15 15 0 0 1 30 0" />
      <g className="fill-lit">
        <rect x="221" y="252" width="10" height="18" rx="4" />
        <rect x="251" y="252" width="10" height="18" rx="4" />
      </g>
      <path d="M280 292h50M286 292l-7 60M324 292l7 60M283 324h44" />
    </>
  );
}

/** A camera, pointed at a paper backdrop with the vase in front of it. */
function PhotographyRoom() {
  return (
    <>
      <path d="M190 152v192M340 152v192M182 344h14M334 344h14" />
      <path
        d="M210 152v148c0 22-4 40-10 56h130c-6-16-10-34-10-56V152Z"
        className="fill-lit"
      />
      <path d="M186 152h158" strokeWidth="7" />
      <g transform="translate(265 338) scale(.82) translate(-302 -346)" strokeWidth="2.44">
        <VaseOnStool />
      </g>
      <g transform="translate(60 152) scale(.62)" strokeWidth="3.2">
        <path d="M22 26h20l8-16h34l8 16h20a8 8 0 0 1 8 8v46a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8V34a8 8 0 0 1 8-8ZM120 42l26-8v46l-26-8M30 42h16" />
        <path d="M52 88h30v14H52ZM60 102 18 312M67 102v196M74 102l42 210" />
      </g>
    </>
  );
}

/** A film light on its stand, and the chair with a clapperboard on it. */
function FilmRoom() {
  return (
    <>
      <path d="M92 206v134M92 262 64 350M92 262l28 88M92 206c-18 0-22-10-20-24" />
      <g transform="rotate(18 90 180)">
        <path d="m108 162 22-16v68l-22-16Z" className="fill-lit" />
        <rect x="64" y="160" width="44" height="40" rx="5" className="fill-lit" />
        <path d="M73 170v20M81 170v20M89 170v20" />
        <circle cx="98" cy="180" r="3" />
      </g>
      <g transform="translate(44 0)">
        <DirectorsChair />
      </g>
      <g className="fill-lit">
        <rect x="201" y="217" width="54" height="34" rx="2" />
        <g transform="rotate(-11 202 216)">
          <rect x="201" y="206" width="54" height="10" rx="1" />
          <path d="m215 206-6 10M229 206l-6 10M243 206l-6 10" />
        </g>
      </g>
      <path d="M209 228h38M209 238h24" />
    </>
  );
}

/** A guitar on its stand, plugged into an amplifier. */
function MusicRoom() {
  return (
    <>
      <path d="M214 332c-18 24-38 26-56 12M112 318l-14 34M152 318l14 34" />
      <g className="fill-lit">
        <path d="M126 238c-24-4-28 22-19 34 5 7 4 12-2 18-21 14-15 48 27 48s48-34 27-48c-6-6-7-11-2-18 9-12 5-38-19-34Z" />
        <path d="m127 146-5-24h20l-5 24Z" />
        <rect x="127" y="146" width="10" height="124" />
        <circle cx="132" cy="281" r="11" />
      </g>
      <path d="M119 314h26M127 166h10M127 184h10M127 202h10M127 220h10M118 129h4M119 138h5M142 129h4M140 138h5M132 292v22" />
      <g className="fill-lit">
        <path d="M250 246v-10h46v10" />
        <rect x="214" y="246" width="118" height="100" rx="6" />
        <circle cx="273" cy="308" r="28" />
        <circle cx="273" cy="308" r="9" />
        <circle cx="230" cy="259" r="4" />
        <circle cx="245" cy="259" r="4" />
        <circle cx="260" cy="259" r="4" />
      </g>
      <path d="M214 272h118M304 259h16" />
    </>
  );
}

/** An easel with a painting of the vase that stands beside it. */
function ArtRoom() {
  return (
    <>
      <path d="M172 276v56M146 276l-26 74M198 276l26 74M160 166l8-24h8l8 24" />
      <rect x="116" y="164" width="112" height="106" rx="2" className="fill-lit" />
      <path d="M110 273h124" strokeWidth="7" />
      <g transform="translate(172 218) scale(.8) translate(-304 -223)" strokeWidth="2.5">
        <Vase />
      </g>
      <VaseOnStool />
    </>
  );
}

function DirectorsChair() {
  return (
    <>
      <path d="M136 168v84M232 168v84" />
      <rect x="130" y="162" width="108" height="38" rx="4" className="fill-lit" />
      <path d="m140 258 88 82M228 258l-88 82M130 340h26M212 340h26" />
      <path d="M132 250h104l-4 12q-48 8-96 0Z" className="fill-lit" />
      <path d="M122 222h28M218 222h28" strokeWidth="6" />
    </>
  );
}

function VaseOnStool() {
  return (
    <>
      <path d="M276 274h52M283 274l-8 72M321 274l8 72M279 312h46" />
      <Vase />
    </>
  );
}

function Vase() {
  return (
    <>
      <path
        d="M294 274c-10-10-8-24 2-29v-7h12v7c10 5 12 19 2 29Z"
        className="fill-lit"
      />
      <path d="M300 238c-1-16-6-28-14-38M302 238c0-20 1-34 2-50M305 238c1-12 6-22 15-28M301 222c-7 0-11-3-13-8M303 214c7 0 10-4 11-10" />
      <g className="fill-lit">
        <circle cx="284" cy="194" r="7" />
        <circle cx="304" cy="180" r="8" />
        <circle cx="325" cy="206" r="6" />
      </g>
    </>
  );
}
