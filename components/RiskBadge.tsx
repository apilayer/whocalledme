import clsx from "clsx";
import type { Risk } from "@/lib/line-types";

const STYLES: Record<Risk, string> = {
  low: "bg-ok/10 text-ok border-ok/25",
  caution: "bg-warn/10 text-warn border-warn/25",
  high: "bg-danger/10 text-danger border-danger/25",
  unknown: "bg-bg-elev-2 text-fg-muted border-border",
};

const LABELS: Record<Risk, string> = {
  low: "Low risk",
  caution: "Be careful",
  high: "Don't call back",
  unknown: "Unknown",
};

export function RiskBadge({ risk, className }: { risk: Risk; className?: string }) {
  return (
    <span className={clsx("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold", STYLES[risk], className)}>
      {LABELS[risk]}
    </span>
  );
}
