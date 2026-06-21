import { formatINR } from "../lib/emiMath";

export default function ResultsSummary({ emi, totalInterest, totalPayment, principal, monthsTaken }) {
  const interestShare = totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0;

  return (
    <div className="bg-ink text-paper rounded-sm p-6 sm:p-7 relative overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-slab text-lg font-semibold">Your monthly EMI</h2>
        <span className="font-mono text-[11px] text-paper/50 uppercase tracking-widest">
          Passbook entry
        </span>
      </div>

      <div className="font-mono text-4xl sm:text-5xl font-bold tabular-nums mb-1">
        {formatINR(emi)}
        <span className="text-base font-normal text-paper/60 ml-2">/ month</span>
      </div>
      <p className="text-sm text-paper/60 mb-5">
        for {monthsTaken} month{monthsTaken !== 1 ? "s" : ""} ({(monthsTaken / 12).toFixed(1)} years)
      </p>

      <div className="border-t border-paper/20 pt-1">
        <div className="flex items-baseline justify-between border-b border-dotted border-paper/25 py-2.5">
          <span className="font-sans text-sm text-paper/70">Principal borrowed</span>
          <span className="font-mono tabular-nums text-base font-medium">{formatINR(principal)}</span>
        </div>
        <div className="flex items-baseline justify-between border-b border-dotted border-paper/25 py-2.5">
          <span className="font-sans text-sm text-paper/70">Total interest payable</span>
          <span className="font-mono tabular-nums text-base font-medium" style={{ color: "#C99A4E" }}>
            {formatINR(totalInterest)}
          </span>
        </div>
        <div className="flex items-baseline justify-between py-2.5">
          <span className="font-sans text-sm text-paper/70">Total amount payable</span>
          <span className="font-mono tabular-nums text-lg font-semibold">{formatINR(totalPayment)}</span>
        </div>
      </div>

      <p className="text-xs text-paper/50 mt-3 leading-relaxed">
        Of every ₹100 you pay back, ₹{interestShare.toFixed(0)} goes to the bank as interest —
        only ₹{(100 - interestShare).toFixed(0)} actually reduces what you borrowed.
      </p>
    </div>
  );
}
