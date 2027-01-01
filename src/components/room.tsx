"use client";

import { useState } from "react";
import { Lamp } from "@/components/lamp";
import { cn } from "@/lib/utils";

/**
 * A room drawn in lines, with a lamp that can be switched on and off. It fills
 * the nearest `relative` parent.
 *
 * Set `--lamp` (its width) and `--spread` (how far the light reaches to each
 * side at the bottom) in `className`. `cord` is the length of the cable, as in
 * `Lamp`.
 */
export function Room({
  startsLit = false,
  cord,
  className,
  children,
}: {
  startsLit?: boolean;
  cord: number;
  className: string;
  /** The lines of the room, drawn in `currentColor`. */
  children: React.ReactNode;
}) {
  const [isOn, setIsOn] = useState(startsLit);

  return (
    <div
      className={className}
      style={
        {
          "--half": "calc(var(--lamp) / 2)",
          "--top": `calc(var(--lamp) * ${(cord + 37.5) / 46})`,
        } as React.CSSProperties
      }
    >
      <div
        aria-hidden="true"
        className={cn(
          "beam absolute inset-0 bg-beam transition-opacity duration-200",
          startsLit && "light-on",
          !isOn && "opacity-0",
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 transition-colors duration-200",
          isOn ? "text-field" : "text-edge",
        )}
      >
        {children}
      </div>
      <button
        type="button"
        aria-pressed={isOn}
        aria-label="Studio lamp"
        title={isOn ? "Turn the lamp off" : "Turn the lamp on"}
        onClick={() => setIsOn((on) => !on)}
        className="absolute left-1/2 top-0 -translate-x-1/2 cursor-pointer rounded-b-xl"
      >
        <Lamp
          lit={isOn}
          cord={cord}
          className="w-(--lamp)"
          glowClassName={cn("transition-[fill] duration-200", startsLit && "lamp-on")}
        />
      </button>
    </div>
  );
}
