import { ROOMS } from "@/components/account/studio-drawing";

/**
 * One set-up for each kind of studio, from left to right. Phones show two, tablets
 * three. `x` and `width` are where each one is in its own drawing, so that the gaps
 * between them are even and they are all drawn at the same size.
 */
const SETUPS = [
  { id: "podcast", x: 89, width: 245, show: "hidden lg:block" },
  { id: "photography", x: 64, width: 288, show: "" },
  { id: "music", x: 91, width: 244, show: "" },
  { id: "film", x: 60, width: 234, show: "hidden sm:block" },
  { id: "art", x: 107, width: 228, show: "hidden lg:block" },
];

/**
 * The floor of a wide room, with every kind of studio set up on it. The lines
 * fade when the lamp of the `group/room` around it is switched off.
 */
export function StudioFloor() {
  return (
    <div
      aria-hidden="true"
      className="relative text-field transition-colors duration-200 group-has-[[aria-pressed=false]]/room:text-edge"
    >
      {/* The corners of the room, and where the back wall meets the floor */}
      <div className="absolute inset-x-[3.5vw] bottom-[17%] h-[200vh] border-x-2 border-b-2 border-current" />
      <FloorEdge className="left-0" />
      <FloorEdge className="right-0 -scale-x-100" />
      <div className="container-page relative flex items-end gap-x-[2%] pb-3">
        {SETUPS.map(({ id, x, width, show }) => (
          <svg
            key={id}
            viewBox={`${x} 112 ${width} 250`}
            style={{ flex: `${width} 1 0%` }}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`h-auto min-w-0 ${show}`}
          >
            {ROOMS[id]}
          </svg>
        ))}
      </div>
    </div>
  );
}

/** Where a side wall meets the floor. */
function FloorEdge({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={`absolute bottom-0 h-[17%] w-[3.5vw] ${className}`}
    >
      <path vectorEffect="non-scaling-stroke" d="M0 100 100 0" />
    </svg>
  );
}
