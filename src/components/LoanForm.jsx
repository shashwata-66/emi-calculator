function Field({ label, suffix, value, onChange, min, max, step, id }) {
  return (
    <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-3 py-3 border-b border-rule/70">
      <label htmlFor={id} className="font-sans text-sm text-ink-light tracking-wide">
        {label}
      </label>
      <div className="flex items-baseline gap-1 font-mono">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          value={value}
          min={min}
          step={step}
          onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))}
          className="w-28 bg-transparent text-right text-lg font-medium text-ink
            border-0 border-b border-dashed border-rule focus:outline-none
            focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-2
            tabular-nums"
        />
        <span className="text-sm text-ink-faint">{suffix}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="col-span-2 accent-brass h-1 mt-1"
        aria-label={`${label} slider`}
      />
    </div>
  );
}

export default function LoanForm({ principal, setPrincipal, rate, setRate, years, setYears, extra, setExtra }) {
  return (
    <div className="bg-paper border border-rule rounded-sm p-6 sm:p-7">
      <div className="flex items-center justify-between mb-1">
        <h2 className="font-slab text-lg font-semibold text-ink">Loan particulars</h2>
        <span className="font-mono text-[11px] text-ink-faint uppercase tracking-widest">
          Entry slip
        </span>
      </div>
      <p className="text-sm text-ink-faint mb-2">Fill in the figures below — every result updates instantly.</p>

      <Field
        id="principal"
        label="Loan amount"
        suffix="₹"
        value={principal}
        onChange={setPrincipal}
        min={10000}
        max={10000000}
        step={5000}
      />
      <Field
        id="rate"
        label="Interest rate (per annum)"
        suffix="%"
        value={rate}
        onChange={setRate}
        min={1}
        max={30}
        step={0.05}
      />
      <Field
        id="years"
        label="Loan tenure"
        suffix="years"
        value={years}
        onChange={setYears}
        min={0.5}
        max={30}
        step={0.5}
      />
      <Field
        id="extra"
        label="Extra payment, every month"
        suffix="₹"
        value={extra}
        onChange={setExtra}
        min={0}
        max={Math.max(50000, Math.round(principal / 10))}
        step={500}
      />
      <p className="text-xs text-ink-faint mt-3 leading-relaxed">
        "Extra payment" is optional — money paid on top of your EMI, applied straight to principal.
        Set it to ₹0 to see the plain loan, or raise it to see how much faster you'd be debt-free.
      </p>
    </div>
  );
}
