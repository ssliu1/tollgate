import type { Provider } from "../api";
import { useTheme } from "../useTheme";
import LaneSignal from "./LaneSignal";
import { laneSignal, providerState } from "./providerState";

// The state of a provider in a list: its lane signal and one word.
export default function ProviderSignal({ provider }: { provider: Provider }) {
  const { palette } = useTheme();
  return (
    <span className="provider-signal">
      <LaneSignal signal={laneSignal(provider)} size={20} />
      {providerState(provider, palette).label}
    </span>
  );
}
