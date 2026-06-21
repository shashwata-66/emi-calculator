import { useState } from "react";
import { formatINR, formatINRPrecise } from "../lib/emiMath";

const PAGE_SIZE = 12;

export default function AmortizationTable({ schedule, hasExtra }) {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(schedule.length / PAGE_SIZE);
  const rows = schedule.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  return (
    <div className="bg-paper border border-rule rounded-sm p-6 sm:p-7">
      <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
        <h2 className="font-slab text-lg font-semibold text-ink">Amortization schedule</h2>
        <span className="font-mono text-[11px] text-ink-faint uppercase tracking-widest">
          {hasExtra ? "with prepayment" : "baseline"} · {schedule.length} entries
        </span>
      </div>
      <p className="text-sm text-ink-faint mb-4">
        Every payment, month by month — how much goes to interest, how much to principal, and what's left.
      </p>

      <div className="overflow-x-auto -mx-2 px-2">
        <table className="w-full text-sm font-mono tabular-nums border-collapse min-w-[560px]">
          <thead>
            <tr className="text-left border-b-2 border-ink/70 text-xs uppercase tracking-wide text-ink-light font-sans">
              <th className="py-2 pr-3 font-medium">Month</th>
              <th className="py-2 pr-3 font-medium text-right">Interest</th>
              <th className="py-2 pr-3 font-medium text-right">Principal</th>
              {hasExtra && <th className="py-2 pr-3 font-medium text-right">Extra</th>}
              <th className="py-2 pr-3 font-medium text-right">Paid</th>
              <th className="py-2 pl-3 font-medium text-right">Balance</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.month}
                className={i % 2 === 0 ? "bg-ledger/50" : "bg-transparent"}
              >
                <td className="py-2 pr-3 text-ink-light">{row.month}</td>
                <td className="py-2 pr-3 text-right" style={{ color: "#A6752C" }}>
                  {formatINRPrecise(row.interest)}
                </td>
                <td className="py-2 pr-3 text-right text-ink">{formatINRPrecise(row.principalPaid)}</td>
                {hasExtra && (
                  <td className="py-2 pr-3 text-right" style={{ color: row.extra > 0 ? "#9C3B2E" : "#6B7694" }}>
                    {row.extra > 0 ? formatINRPrecise(row.extra) : "—"}
                  </td>
                )}
                <td className="py-2 pr-3 text-right text-ink-light">{formatINRPrecise(row.totalPaid)}</td>
                <td className="py-2 pl-3 text-right font-medium text-ink">{formatINR(row.balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-rule">
        <button
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          disabled={page === 0}
          className="font-sans text-sm px-3 py-1.5 border border-rule rounded-sm text-ink-light
            disabled:opacity-30 disabled:cursor-not-allowed hover:border-ink hover:text-ink transition-colors"
        >
          ← Earlier
        </button>
        <span className="font-mono text-xs text-ink-faint">
          Page {page + 1} of {totalPages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
          disabled={page >= totalPages - 1}
          className="font-sans text-sm px-3 py-1.5 border border-rule rounded-sm text-ink-light
            disabled:opacity-30 disabled:cursor-not-allowed hover:border-ink hover:text-ink transition-colors"
        >
          Later →
        </button>
      </div>
    </div>
  );
}
