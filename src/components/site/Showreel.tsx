import { showreel } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function Showreel() {
  return (
    <section id="showreel" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[100rem] px-6 md:px-12">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 className="font-display text-[clamp(2.5rem,9vw,7rem)] leading-none tracking-[0.06em]">
              SHOWREEL
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow max-w-xs text-right">
              {showreel.runtime} · {showreel.credit}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15} y={40}>
          <button
            type="button"
            aria-label="Play showreel"
            className="group relative block w-full overflow-hidden"
            style={{ boxShadow: "var(--shadow-frame)" }}
          >
            <div className="aspect-[16/9] w-full">
              <img
                src={showreel.still}
                alt="Showreel preview frame"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </div>
            <div className="absolute inset-0 bg-background/35 transition-colors duration-700 group-hover:bg-background/20" />

            <span className="absolute inset-0 flex flex-col items-center justify-center gap-6">
              <span
                className="flex h-24 w-24 items-center justify-center rounded-full border border-champagne/60 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 md:h-32 md:w-32"
                style={{ boxShadow: "0 0 60px -10px var(--champagne)" }}
              >
                <span className="ml-1 block h-0 w-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-champagne" />
              </span>
              <span className="eyebrow text-foreground">Play Showreel</span>
            </span>

            <span className="pointer-events-none absolute inset-4 border border-border/60" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}