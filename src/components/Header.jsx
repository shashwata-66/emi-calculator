import StampButton from "./StampButton";

export default function Header() {
  return (
    <header className="bg-ledger-lines bg-paper border-b-2 border-ink/80">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 sm:py-10 flex flex-wrap items-start justify-between gap-5 sm:gap-6">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-brick uppercase mb-2">
            No. 001 · Ledger Series
          </p>
          <h1 className="font-slab text-3xl sm:text-4xl font-bold text-ink leading-tight">
            EMI &amp; Loan Calculator
          </h1>
          <p className="text-ink-light text-sm sm:text-base mt-2 max-w-md">
            Work out your real monthly payment, see exactly where the money goes,
            and find out how much a little extra repayment is actually worth.
          </p>
        </div>
        <StampButton className="mt-1" />
      </div>
    </header>
  );
}
