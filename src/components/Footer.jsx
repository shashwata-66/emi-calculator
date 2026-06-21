export default function Footer() {
  return (
    <footer className="border-t-2 border-ink/80 bg-paper mt-12">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint mb-1">
            Prepared &amp; signed by
          </p>
          <p className="font-slab text-lg font-semibold text-ink">Shashwata Barman</p>
          <a
            href="mailto:shashwatabarman9@gmail.com"
            className="font-mono text-sm text-ink-light hover:text-brick underline decoration-rule underline-offset-2 transition-colors"
          >
            shashwatabarman9@gmail.com
          </a>
        </div>
        <p className="text-xs text-ink-faint max-w-xs sm:text-right leading-relaxed">
          Built as a trial task for Digital Heroes — a free, working EMI &amp; loan
          calculator with amortization schedule and prepayment simulation.
        </p>
      </div>
    </footer>
  );
}
