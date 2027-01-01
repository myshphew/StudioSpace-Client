import { useId } from "react";

/** The same room at different times of the day. */
export type RoomLight = "empty" | "morning" | "noon" | "afternoon" | "night";

type Colours = {
  wall: string;
  floor: string;
  sky: string;
  /** The sun, or the moon at night */
  sun: string;
  /** How far the sun is from the middle of the window */
  sunAt: string;
  /** How far the light on the floor leans to one side */
  lean: string;
  /** How strong the light on the floor is */
  light: number;
  /** Words and buttons on top of the room */
  pen: string;
};

const LIGHT: Record<RoomLight, Colours> = {
  empty: {
    wall: "var(--color-empty-wall)",
    floor: "var(--color-empty-floor)",
    sky: "var(--color-empty-sky)",
    sun: "var(--color-empty-sun)",
    sunAt: "-150px, 150px",
    lean: "0deg",
    light: 0.25,
    pen: "var(--color-ink)",
  },
  morning: {
    wall: "#f8dcc2",
    floor: "#dc9f68",
    sky: "#ffd58a",
    sun: "#ff6b35",
    sunAt: "-84px, 70px",
    lean: "34deg",
    light: 0.55,
    pen: "#111111",
  },
  noon: {
    wall: "#fbdf9c",
    floor: "#e3a95f",
    sky: "#fff9ea",
    sun: "#f5b546",
    sunAt: "0px, -96px",
    lean: "0deg",
    light: 0.75,
    pen: "#111111",
  },
  afternoon: {
    wall: "#f5b546",
    floor: "#c4662f",
    sky: "#ff8f5c",
    sun: "#ffe2a6",
    sunAt: "84px, 70px",
    lean: "-34deg",
    light: 0.35,
    pen: "#111111",
  },
  night: {
    wall: "#4b1f11",
    floor: "#7c3415",
    sky: "#111111",
    sun: "#f7f4ee",
    sunAt: "-62px, -78px",
    lean: "0deg",
    light: 0,
    pen: "#f7f4ee",
  },
};

/** Put this on the box around a `Room`. It sets the colours for everything inside. */
export function roomColours(light: RoomLight) {
  const c = LIGHT[light];
  return {
    "--wall": c.wall,
    "--floor": c.floor,
    "--sky": c.sky,
    "--sun": c.sun,
    "--sun-at": c.sunAt,
    "--lean": c.lean,
    "--light": c.light,
    "--pen": c.pen,
  } as React.CSSProperties;
}

const FADE = "transition-[background-color,fill,height] duration-900 motion-reduce:transition-none";
const MOVE = "transition-[transform,fill,opacity] duration-900 ease-emphasized motion-reduce:transition-none";

/**
 * A room with a big window. The sun and its light on the floor follow `roomColours`,
 * and `children` are the things standing in the room. Only for looks, so screen
 * readers skip it.
 *
 * The box around it sets `--room`, the height of the drawing, and can set
 * `--lift`, the space that is kept free below it.
 */
export function Room({ children }: { children?: React.ReactNode }) {
  const arch = useId();

  return (
    <div aria-hidden="true" className={`absolute inset-0 overflow-clip bg-(--wall) ${FADE}`}>
      <div
        className={`absolute inset-x-0 bottom-0 h-[calc(var(--room)*2/7+var(--lift,0px))] bg-(--floor) ${FADE}`}
      />
      <svg
        viewBox="600 60 800 840"
        className="absolute bottom-(--lift,0px) left-1/2 h-(--room) w-auto -translate-x-1/2 overflow-visible transition-[height] duration-900 motion-reduce:transition-none beside:left-auto beside:right-[max(3cqw,calc((100cqw-1440px)/2))] beside:translate-x-0"
      >
        <clipPath id={arch}>
          <path d="M960 470V270a150 150 0 0 1 300 0v200z" />
        </clipPath>
        <path d="M940 482V270a170 170 0 0 1 340 0v212z" className={`fill-(--color-empty-frame) ${FADE}`} />
        <g clipPath={`url(#${arch})`}>
          <rect x="960" y="110" width="300" height="370" className={`fill-(--sky) ${FADE}`} />
          <circle
            cx="1110"
            cy="300"
            r="62"
            className={`fill-(--sun) ${MOVE}`}
            style={{ transform: "translate(var(--sun-at))" }}
          />
        </g>
        <path
          d="M1103 110h14v366h-14zM960 292h300v14H960zM922 470h376a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H922a4 4 0 0 1-4-4v-16a4 4 0 0 1 4-4z"
          className={`fill-(--color-empty-frame) ${FADE}`}
        />
        <path
          d="M985 672h108v72H972zM1127 672h108l13 72h-121zM969 760h124v92H952zM1127 760h124l17 92h-141z"
          fill="#fff6df"
          className={`origin-top [transform-box:fill-box] ${MOVE}`}
          style={{ transform: "skewX(var(--lean))", opacity: "var(--light)" }}
        />
        {children}
      </svg>
    </div>
  );
}
