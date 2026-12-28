// How much of its cap a task has spent. The gate stands at the cap; it is down when the cap has stopped the task.
// Without a cap there is no gate, so there is nothing to draw.
export default function CapMeter({ spent, cap, stopped }: { spent: number; cap: number; stopped: boolean }) {
  if (cap === 0) return null;
  const share = Math.min(100, (spent / cap) * 100);
  return (
    <span className="cap-meter" data-stopped={stopped} title={`${Math.round(share)}% of the cap`}>
      <span className="cap-road">
        <span className="cap-fill" style={{ width: `${share}%` }} />
      </span>
      <span className="cap-gate" />
    </span>
  );
}
