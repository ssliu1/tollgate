import { useTopology } from "./useTopology";
import LaneSignal from "./LaneSignal";
import { laneSignal, probeText, providerState } from "./providerState";
import { useTheme } from "../useTheme";

// The road at the top of the Overview: one lane per provider, right now, whatever range is selected below.
export default function Lanes() {
  const { palette } = useTheme();
  const { data, isError } = useTopology();
  if (!data?.providers.length) {
    return (
      <div className="lanes lanes-empty">
        {isError ? "Could not load the providers" : data ? "No providers yet" : "Loading…"}
      </div>
    );
  }
  return (
    <ul className="lanes" aria-label="Providers">
      {data.providers.map((p) => (
        <li key={p.id} className="lane">
          <LaneSignal signal={laneSignal(p)} size={54} />
          <div>
            <b>{p.name}</b>
            <div className="lane-state">{providerState(p, palette).label}</div>
            <div className="lane-facts num">
              {p.rps_5s.toFixed(1)} requests/s, probe {probeText(p)}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
