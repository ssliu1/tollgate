import type { CSSProperties } from "react";
import type { Topology, TopologyProvider } from "../api";
import { LAMP } from "../tokens";
import { useTheme } from "../useTheme";
import LaneSignal from "./LaneSignal";
import { laneSignal, probeText, providerState } from "./providerState";

// The drawing is a toll plaza seen from above: one road in, the gate, and one lane to each provider.
const W = 1000;
const ROW_H = 100;
const ROAD = 34;
const GATE = { x: 330, width: 210, height: 118 };
const LANE_START = 672; // from here a lane is straight
const LANE_END = 752;

// Cars drive at one speed, so the gap between them shows the rate: at 60 units a second, one request per second means
// 60 units from car to car. The gap changes in steps, otherwise the cars would jump with every new number.
const CAR = 9;
const SPEED = 60;
function carGap(rps: number): number {
  const step = [3, 2, 1, 0.5].find((s) => rps >= s) ?? 0.25;
  return SPEED / step;
}

function Cars({ d, rps }: { d: string; rps: number }) {
  if (rps === 0) return null;
  const gap = carGap(rps);
  return (
    <path
      d={d}
      className="cars"
      fill="none"
      stroke="#ffffff"
      strokeWidth={6}
      strokeDasharray={`${CAR} ${gap - CAR}`}
      style={{ "--gap": gap, animationDuration: `${gap / SPEED}s` } as CSSProperties}
    />
  );
}

// The striped arm across a closed lane.
function Barrier({ x, y }: { x: number; y: number }) {
  const arm = { x1: x, x2: x, y1: y - ROAD / 2 - 6, y2: y + ROAD / 2 + 6 };
  return (
    <g strokeWidth={8}>
      <line {...arm} stroke="#ffffff" />
      <line {...arm} stroke={LAMP.stop} strokeDasharray="8 8" />
    </g>
  );
}

const errorShare = (p: TopologyProvider) =>
  p.requests_60s > 0 ? Math.round((p.errors_60s / p.requests_60s) * 100) : 0;

// Clients on the left, the gate in the middle, providers and the cache on the right.
export default function TopologyGraph({ data }: { data: Topology }) {
  const { palette } = useTheme();
  const { gateway, cache, providers } = data;
  const showCache = cache.requests_60s > 0;
  const rows = providers.length + (showCache ? 1 : 0);
  const height = Math.max(rows * ROW_H, GATE.height + 20);
  const middle = height / 2;
  const rowY = (row: number) => (height - rows * ROW_H) / 2 + ROW_H / 2 + row * ROW_H;
  const gateEnd = GATE.x + GATE.width;
  const bend = (gateEnd + LANE_START) / 2;
  const laneTo = (y: number) =>
    `M${gateEnd - 30},${middle} H${gateEnd} C${bend},${middle} ${bend},${y} ${LANE_START},${y} H${LANE_END}`;
  const roadIn = `M0,${middle} H${GATE.x + 30}`;
  const upstreamErrors = gateway.requests_60s > 0 ? (gateway.errors_60s / gateway.requests_60s) * 100 : 0;
  const plate = [
    `${gateway.requests_60s} requests in 60 s`,
    `${upstreamErrors.toFixed(1)}% upstream errors`,
    ...(gateway.client_errors_60s > 0
      ? [`${gateway.client_errors_60s} client ${gateway.client_errors_60s === 1 ? "error" : "errors"} (4xx)`]
      : []),
  ];
  const plateY = GATE.height / 2 - (plate.length * 19) / 2 + 6; // baseline of the title, so the text sits in the middle

  const lanes = [
    ...providers.map((p) => ({
      key: String(p.id),
      name: p.name,
      rps: p.rps_5s,
      signal: laneSignal(p),
      state: providerState(p, palette).label,
      facts: `${errorShare(p)}% errors, probe ${probeText(p)}`,
      unit: "requests/s",
    })),
    ...(showCache
      ? [
          {
            key: "cache",
            name: "Response cache",
            rps: cache.rps_5s,
            signal: "go" as const,
            state: "",
            facts: `${cache.requests_60s} hits in 60 s`,
            unit: "hits/s",
          },
        ]
      : []),
  ];

  return (
    <svg
      viewBox={`0 0 ${W} ${height}`}
      className="topology"
      role="img"
      aria-label="Traffic from clients through the gateway to the providers"
    >
      {/* All roads first and then all cars, so that a road never covers the cars of another. */}
      <path d={roadIn} fill="none" stroke={palette.edge} strokeWidth={ROAD + 3} />
      {lanes.map((l, i) => (
        <path key={l.key} d={laneTo(rowY(i))} fill="none" stroke={palette.edge} strokeWidth={ROAD + 3} />
      ))}
      <path d={roadIn} fill="none" stroke={palette.road} strokeWidth={ROAD} />
      {lanes.map((l, i) => (
        <path key={l.key} d={laneTo(rowY(i))} fill="none" stroke={palette.road} strokeWidth={ROAD} />
      ))}
      <Cars d={roadIn} rps={gateway.rps_5s} />
      {lanes.map((l, i) => (
        <Cars key={l.key} d={laneTo(rowY(i))} rps={l.signal === "stop" ? 0 : l.rps} />
      ))}

      <g className="num" fontSize={14}>
        <text x={2} y={middle - 58} fill={palette.text} fontSize={17} fontWeight={700}>
          Clients
        </text>
        <text x={2} y={middle - 35} fill={palette.textMuted}>
          {gateway.rps_5s.toFixed(1)} requests/s
        </text>

        <g transform={`translate(${GATE.x},${middle - GATE.height / 2})`} fill="#ffffff">
          <rect width={GATE.width} height={GATE.height} rx={12} fill={palette.sign} />
          <rect
            x={4}
            y={4}
            width={GATE.width - 8}
            height={GATE.height - 8}
            rx={9}
            fill="none"
            stroke="#ffffff"
            strokeWidth={2}
          />
          <text x={20} y={plateY} fontSize={21} fontWeight={800}>
            TollGate
          </text>
          {plate.map((line, i) => (
            <text key={line} x={20} y={plateY + 23 + i * 19}>
              {line}
            </text>
          ))}
        </g>

        {lanes.map((l, i) => {
          const y = rowY(i);
          return (
            <g key={l.key}>
              {l.signal === "stop" && <Barrier x={LANE_START + 8} y={y} />}
              <LaneSignal signal={l.signal} size={48} x={LANE_END - 4} y={y - 24} />
              <text x={LANE_END + 58} y={y - 12} fill={palette.text} fontSize={17} fontWeight={700}>
                {l.name}
                {l.state && l.state !== "Healthy" && (
                  <tspan dx={8} fontSize={14} fill={l.signal === "stop" ? palette.err : palette.warn}>
                    {l.state}
                  </tspan>
                )}
              </text>
              <text x={LANE_END + 58} y={y + 8} fill={palette.textMuted}>
                {`${l.rps.toFixed(1)} ${l.unit}`}
              </text>
              <text x={LANE_END + 58} y={y + 26} fill={palette.textMuted}>
                {l.facts}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
