/* What stands in the room at each time of the day. Large solid shapes in five
   colours, with no outlines, no small details and no words. */

const INK = "#111111";
const PAPER = "#f7f4ee";
const ORANGE = "#ff6b35";
const HONEY = "#f5b546";
const CLAY = "#a8431c";

/** A plant on a stool in front of a paper backdrop, and a camera on a tripod. */
export function PhotoShoot() {
  return (
    <>
      <path d="M655 236h260v454l70 138H618l37-138z" fill={ORANGE} />
      <rect x="632" y="214" width="306" height="26" rx="6" fill={INK} />
      <path d="M735 640h104l18 142h-22l-14-112h-68l-14 112h-22z" fill={INK} />
      <rect x="722" y="624" width="130" height="22" rx="8" fill={INK} />
      <path d="M752 542h70l-10 82h-50z" fill={PAPER} />
      <path
        d="M787 545c-60-20-84-70-70-126 44 18 66 64 70 126zM787 545c-8-70 4-124 40-156 28 48 12 114-40 156zM787 545c20-44 50-66 96-66-8 44-44 70-96 66z"
        fill={INK}
      />
      <path
        d="M1142 520h16l78 302h-15l-70-262 5 270h-13l-4-270-60 262h-15z"
        fill={INK}
      />
      <rect x="1086" y="432" width="132" height="94" rx="16" fill={PAPER} />
      <rect x="1126" y="412" width="56" height="28" rx="8" fill={INK} />
      <rect x="1046" y="450" width="52" height="58" rx="8" fill={INK} />
      <circle cx="1154" cy="479" r="26" fill={HONEY} />
      <circle cx="1154" cy="479" r="12" fill={CLAY} />
    </>
  );
}

/** A painting on an easel, a second one on the floor, and two pots of paint. */
export function Painting() {
  return (
    <>
      <path d="M700 300h16l-52 538h-20zM900 300h-16l58 538h20zM792 250h18v580h-18z" fill={CLAY} />
      <rect x="644" y="622" width="314" height="24" rx="5" fill={CLAY} />
      <rect x="662" y="262" width="278" height="360" rx="6" fill={PAPER} />
      <path d="M676 372a236 236 0 0 1 236 236H676z" fill={HONEY} />
      <path d="M676 442a166 166 0 0 1 166 166H676z" fill={ORANGE} />
      <path d="M676 516a92 92 0 0 1 92 92h-92z" fill={CLAY} />
      <circle cx="868" cy="340" r="30" fill={INK} />
      <g transform="rotate(7 1230 640)">
        <rect x="1130" y="500" width="196" height="246" rx="6" fill={PAPER} />
        <path d="M1144 732V620a84 84 0 0 1 168 0v112z" fill={ORANGE} />
        <path d="M1186 732v-96a42 42 0 0 1 84 0v96z" fill={INK} />
      </g>
      <ellipse cx="1060" cy="838" rx="96" ry="18" fill={HONEY} />
      <rect x="1010" y="742" width="78" height="88" rx="6" fill={INK} />
      <rect x="1010" y="742" width="78" height="26" rx="6" fill={ORANGE} />
      <rect x="1100" y="766" width="66" height="74" rx="6" fill={PAPER} />
      <rect x="1100" y="766" width="66" height="22" rx="6" fill={CLAY} />
    </>
  );
}

/** Two armchairs at a table with two microphones and a cup. */
export function Podcast() {
  return (
    <>
      <path d="M640 540a64 64 0 0 1 128 0v118h44a34 34 0 0 1 34 34v76H640z" fill={CLAY} />
      <path d="M656 766h22v58h-22zM806 766h22v58h-22z" fill={INK} />
      <path d="M1352 540a64 64 0 0 0-128 0v118h-44a34 34 0 0 0-34 34v76h206z" fill={INK} />
      <path d="M1166 766h22v58h-22zM1316 766h22v58h-22z" fill={CLAY} />
      <path d="M982 664h28l14 168h62v18H906v-18h62z" fill={INK} />
      <rect x="826" y="644" width="340" height="30" rx="15" fill={PAPER} />
      <Microphone x={893} />
      <Microphone x={1099} />
      <path d="M966 596h58v32a18 18 0 0 1-18 18h-22a18 18 0 0 1-18-18z" fill={ORANGE} />
    </>
  );
}

function Microphone({ x }: { x: number }) {
  return (
    <>
      <rect x={x - 7} y="560" width="14" height="76" fill={INK} />
      <rect x={x - 29} y="630" width="58" height="16" rx="8" fill={INK} />
      <rect x={x - 27} y="470" width="54" height="104" rx="27" fill={INK} />
      <rect x={x - 27} y="520" width="54" height="16" fill={ORANGE} />
    </>
  );
}

/** A drum kit, and a guitar leaning on an amplifier. */
export function Band() {
  return (
    <>
      <path d="M664 470h12v330h-12zM1006 440h12v360h-12z" fill={PAPER} />
      <ellipse cx="670" cy="470" rx="84" ry="14" fill={HONEY} />
      <ellipse cx="1012" cy="440" rx="92" ry="14" fill={HONEY} />
      <rect x="716" y="520" width="118" height="92" rx="12" fill={ORANGE} />
      <rect x="716" y="520" width="118" height="18" rx="9" fill={PAPER} />
      <rect x="850" y="520" width="118" height="92" rx="12" fill={ORANGE} />
      <rect x="850" y="520" width="118" height="18" rx="9" fill={PAPER} />
      <circle cx="842" cy="712" r="118" fill={PAPER} />
      <circle cx="842" cy="712" r="101" fill={ORANGE} />
      <circle cx="842" cy="712" r="71" fill={HONEY} />
      <circle cx="842" cy="712" r="40" fill={CLAY} />
      <rect x="1086" y="618" width="244" height="212" rx="16" fill={INK} />
      <rect x="1104" y="636" width="208" height="30" rx="6" fill={HONEY} />
      <circle cx="1208" cy="748" r="66" fill={PAPER} />
      <circle cx="1208" cy="748" r="42" fill={CLAY} />
      <circle cx="1208" cy="748" r="16" fill={INK} />
      <g transform="rotate(12 1110 760)">
        <rect x="1066" y="430" width="24" height="260" fill={ORANGE} />
        <rect x="1058" y="392" width="40" height="56" rx="8" fill={HONEY} />
        <path
          d="M1078 640c40 0 58 24 52 54-4 20 14 30 20 60 8 46-28 82-72 82s-80-36-72-82c6-30 24-40 20-60-6-30 12-54 52-54z"
          fill={HONEY}
        />
        <circle cx="1078" cy="720" r="24" fill={INK} />
        <rect x="1046" y="780" width="64" height="14" rx="5" fill={INK} />
      </g>
    </>
  );
}
