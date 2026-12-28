import { LAMP } from "../tokens";
import type { Signal } from "./providerState";

const ARROW = ["...#...", "...#...", "...#...", "#..#..#", ".#.#.#.", "..###..", "...#..."];
const CROSS = ["#.....#", ".#...#.", "..#.#..", "...#...", "..#.#..", ".#...#.", "#.....#"];
const DARK = Array<string>(7).fill(".......");
const GLYPHS: Record<Signal, string[]> = { go: ARROW, caution: ARROW, stop: CROSS, off: DARK };

// Too small for lamps, so the shape is drawn with lines.
const LINES: Record<Signal, string> = {
  go: "M20 7V32M9 21 20 32 31 21",
  caution: "M20 7V32M9 21 20 32 31 21",
  stop: "M9 9 31 31M31 9 9 31",
  off: "",
};

// A black box of lamps, 7 by 7. It is an <svg>, so it also works inside another drawing with x and y.
export default function LaneSignal({ signal, size, x, y }: { signal: Signal; size: number; x?: number; y?: number }) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 40 40" className="lane-signal" aria-hidden="true">
      <rect
        x="0.75"
        y="0.75"
        width="38.5"
        height="38.5"
        rx="5"
        fill={LAMP.housing}
        stroke="#ffffff"
        strokeWidth="1.5"
      />
      {size < 30 ? (
        <path d={LINES[signal]} fill="none" stroke={LAMP[signal]} strokeWidth="5.5" />
      ) : (
        GLYPHS[signal].flatMap((line, row) =>
          [...line].map((lamp, col) => (
            <circle
              key={`${row}-${col}`}
              cx={5 + col * 5}
              cy={5 + row * 5}
              r={lamp === "#" ? 2.2 : 1.1}
              fill={lamp === "#" ? LAMP[signal] : LAMP.off}
            />
          )),
        )
      )}
    </svg>
  );
}
