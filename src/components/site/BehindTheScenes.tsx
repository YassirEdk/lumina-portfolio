import { behindTheScenes } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function BehindTheScenes() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-charcoal/40 py-24 md:py-32">
      <div className="mx-auto max-w-[100rem] px-6 md:px-12">
        <Reveal>
          <p className="eyebrow mb-4 text-champagne">04 — Off Camera</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mb-12 font-display text-[clamp(2rem,6vw,4.5rem)] leading-none">
            Behind The Scenes
          </h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {behindTheScenes.map((shot, i) => (
            <Reveal key={shot.src} delay={i * 0.08}>
              <figure className="group">
                <div className="overflow-hidden">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    width={1200}
                    height={900}
                    className="aspect-[4/3] w-full object-cover grayscale-[0.5] transition-all duration-[1200ms] group-hover:scale-[1.04] group-hover:grayscale-0"
                  />
                </div>
                <figcaption className="eyebrow mt-4">{shot.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}