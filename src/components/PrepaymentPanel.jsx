import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { formatINR, monthsToYearsMonths } from "../lib/emiMath";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-paper border border-ink/20 rounded-sm px-3 py-2 shadow-sm font-mono text-xs">
      <div className="text-ink-faint mb-1">Month {label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} style={{ color: p.color }} className="tabular-nums">
          {p.name}: {formatINR(p.value)}
        </div>
      ))}
    </div>
  );
}

export default function PrepaymentPanel({ baseline, withExtra, extra, setExtra, maxExtra }) {
  const monthsSaved = baseline.monthsTaken - withExtra.monthsTaken;
  const interestSaved = baseline.totalInterest - withExtra.totalInterest;

  // Build chart data by sampling every few months for a lighter render
  const step = Math.max(1, Math.floor(baseline.schedule.length / 60));
  const chartData = baseline.schedule
    .filter((row) => row.month % step === 0 || row.month === 1)
    .map((row) => {
      const matched = withExtra.schedule.find((r) => r.month === row.month);
      return {
        month: row.month,
        baseline: Math.round(row.balance),
        withExtra: matched ? Math.round(matched.balance) : 0,
      };
    });

  const hasExtra = extra > 0;

  return (
    <div className="bg-paper border border-rule rounded-sm p-6 sm:p-7">
      <div className="flex items-center justify-between mb-1">
        <h2 className="font-slab text-lg font-semibold text-ink">Prepayment simulator</h2>
        <span className="font-mono text-[11px] text-ink-faint uppercase tracking-widest">
          What-if
        </span>
      </div>
      <p className="text-sm text-ink-faint mb-5">
        See what paying extra toward principal, every month, actually buys you.
      </p>

      <div className="flex items-center gap-4 mb-6">
        <label htmlFor="extra-slider" className="font-sans text-sm text-ink-light shrink-0">
          Extra per month
        </label>
        <input
          id="extra-slider"
          type="range"
          min={0}
          max={maxExtra}
          step={500}
          value={extra}
          onChange={(e) => setExtra(Number(e.target.value))}
          className="flex-1 accent-brass h-1"
        />
        <span className="font-mono text-sm font-medium text-ink tabular-nums w-24 text-right">
          {formatINR(extra)}
        </span>
      </div>

      {hasExtra ? (
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="border border-rule rounded-sm p-4 bg-ledger/40">
            <div className="font-mono text-2xl font-bold text-ink tabular-nums">
              {monthsToYearsMonths(monthsSaved)}
            </div>
            <div className="text-xs text-ink-faint mt-1">shorter payoff time</div>
          </div>
          <div className="border border-rule rounded-sm p-4 bg-ledger/40">
            <div className="font-mono text-2xl font-bold tabular-nums" style={{ color: "#9C3B2E" }}>
              {formatINR(interestSaved)}
            </div>
            <div className="text-xs text-ink-faint mt-1">less interest paid</div>
          </div>
        </div>
      ) : (
        <div className="border border-dashed border-rule rounded-sm p-4 mb-6 text-sm text-ink-faint">
          Move the slider above to see how an extra monthly payment changes your payoff time and total interest.
        </div>
      )}

      <div className="h-64 -ml-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="baselineFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1C2541" stopOpacity={0.18} />
                <stop offset="100%" stopColor="#1C2541" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="extraFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A6752C" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#A6752C" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#C9C2A8" strokeOpacity={0.4} vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: "#6B7694", fontFamily: "IBM Plex Mono" }}
              tickLine={false}
              axisLine={{ stroke: "#C9C2A8" }}
              label={{ value: "Month", position: "insideBottom", offset: -2, fontSize: 11, fill: "#6B7694" }}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#6B7694", fontFamily: "IBM Plex Mono" }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`}
              width={42}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="baseline"
              name="Without prepayment"
              stroke="#1C2541"
              strokeWidth={2}
              fill="url(#baselineFill)"
            />
            {hasExtra && (
              <Area
                type="monotone"
                dataKey="withExtra"
                name="With prepayment"
                stroke="#A6752C"
                strokeWidth={2}
                fill="url(#extraFill)"
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex gap-5 mt-2 justify-center text-xs text-ink-faint">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-0.5 bg-ink inline-block" /> Without prepayment
        </span>
        {hasExtra && (
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 inline-block" style={{ backgroundColor: "#A6752C" }} /> With prepayment
          </span>
        )}
      </div>
    </div>
  );
}
