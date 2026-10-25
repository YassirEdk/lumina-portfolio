export function DevLogo({ className = "" }: { className?: string }) {
  return (
    <a
      href="https://eddakhouche-prtfl.vercel.app/"
      target="_blank"
      rel="noreferrer"
      aria-label="Developed by Eddakhouche"
      className={`group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-sans text-[0.7rem] font-bold leading-none tracking-[0.06em] text-white transition-colors duration-300 hover:text-[#38bdf8] ${className}`}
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
