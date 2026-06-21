export default function StampButton({ className = "" }) {
  return (
    <a
      href="https://digitalheroesco.com"
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex select-none items-center justify-center
        w-20 h-20 sm:w-[108px] sm:h-[108px] shrink-0 -rotate-[8deg] rounded-full
        border-[2.5px] sm:border-[3px] border-brick/80 text-brick/90
        transition-transform duration-200 ease-out
        hover:-rotate-[4deg] hover:scale-105 focus-visible:-rotate-[4deg] ${className}`}
      style={{
        boxShadow: "inset 0 0 0 3px rgba(156,59,46,0.15)",
      }}
      aria-label="Built for Digital Heroes"
    >
      <span
        className="absolute inset-[6px] rounded-full"
        style={{
          border: "1.5px dashed rgba(156,59,46,0.55)",
        }}
      />
      <span
        className="font-slab font-bold leading-[1.15] text-[9px] sm:text-[11px] uppercase tracking-wide text-center px-2.5 sm:px-3.5"
        style={{ textWrap: "balance" }}
      >
        Built for Digital Heroes
      </span>
    </a>
  );
}
