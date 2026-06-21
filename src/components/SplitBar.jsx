import { formatINR } from "../lib/emiMath";

export default function SplitBar({ principal, totalInterest }) {
  const total = principal + totalInterest;
  const pPct = total > 0 ? (principal / total) * 100 : 0;
  const iPct = 100 - pPct;

  return (
    <div className="bg-paper border border-rule rounded-sm p-6 sm:p-7">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-slab text-lg font-semibold text-ink">Where the money goes</h2>
        <span className="font-mono text-[11px] text-ink-faint uppercase tracking-widest">
          Principal vs. interest
        </span>
      </div>

      <div className="h-10 w-full rounded-sm overflow-hidden flex border border-ink/10">
        <div
          className="h-full bg-ink flex items-center justify-center transition-all duration-500"
          style={{ width: `${pPct}%` }}
        >
          {pPct > 18 && (
            <span className="font-mono text-paper text-xs font-medium tabular-nums">
              {pPct.toFixed(0)}%
            </span>
          )}
        </div>
        <div
          className="h-full flex items-center justify-center transition-all duration-500"
          style={{ width: `${iPct}%`, backgroundColor: "#A6752C" }}
        >
          {iPct > 12 && (
            <span className="font-mono text-paper text-xs font-medium tabular-nums">
              {iPct.toFixed(0)}%
            </span>
          )}
        </div>
      </div>

      <div className="flex justify-between mt-4 text-sm">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-ink shrink-0" />
          <span className="text-ink-light">Principal — {formatINR(principal)}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: "#A6752C" }} />
          <span className="text-ink-light">Interest — {formatINR(totalInterest)}</span>
        </div>
      </div>
    </div>
  );
}
