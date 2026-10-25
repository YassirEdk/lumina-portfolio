export function DevLogo({ className = "" }: { className?: string }) {
  return (
    <a
      href="https://eddakhouche-prtfl.vercel.app/"
      target="_blank"
      rel="noreferrer"
      aria-label="Developed by Eddakhouche"
      className={`group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[3px] bg-[#1b2433] px-2.5 py-1 font-sans text-[0.7rem] font-bold leading-none tracking-[0.06em] text-white shadow-sm ring-1 ring-white/5 transition-all duration-300 hover:bg-[#222d40] hover:ring-[#38bdf8]/40 ${className}`}
    >
      <span className="text-[#38bdf8] transition-transform duration-300 group-hover:-translate-x-0.5">
        &lt;
      </span>
      <span>EDDAKHOUCHE</span>
      <span className="text-[#38bdf8] transition-transform duration-300 group-hover:translate-x-0.5">
        /&gt;
      </span>
    </a>
  );
}
