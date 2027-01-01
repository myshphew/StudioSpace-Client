import { cn } from "@/lib/utils";

/**
 * The lamp from the logo. Lit means a studio is free or a booking is confirmed.
 * Unlit means waiting, empty or not found. Screen readers skip it, so always
 * say the same thing in words next to it.
 *
 * Set the width with a class such as `w-5`. `cord` is the length of the cable
 * above the lamp, on a scale where the lamp is 46 wide.
 */
export function Lamp({
  lit = false,
  cord = 2,
  className,
  glowClassName,
}: {
  lit?: boolean;
  cord?: number;
  className?: string;
  glowClassName?: string;
}) {
  return (
    <svg
      viewBox={`0 ${-cord} 46 ${53 + cord}`}
      className={cn("block h-auto shrink-0 text-ink", className)}
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d={`M0 37.5A23 23 0 0 1 21 14.59V${-cord}H25V14.59A23 23 0 0 1 46 37.5Z`}
      />
      <path
        className={cn(lit ? "fill-brand-orange" : "fill-edge", glowClassName)}
        d="M11.5 41.5H34.5A11.5 11.5 0 0 1 11.5 41.5Z"
      />
    </svg>
  );
}
