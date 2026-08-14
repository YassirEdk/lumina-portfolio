import { collaborations, actress } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

export function Collaborations() {
  return (
    <section
      id="collaborations"
      className="relative mx-auto max-w-[100rem] px-6 py-28 md:px-12 md:py-40"
    >
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          index="02"
          kicker="Brands · Hotels · Lifestyle"
          title="Collaborations"
        />
        <Reveal delay={0.1}>
          <a
            href={`https://instagram.com/${actress.contact.instagram.replace("@", "")}`}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/70 transition-colors hover:text-champagne"
          >
            <span className="h-px w-10 bg-white/30 transition-all duration-500 group-hover:w-16 group-hover:bg-champagne" />
            {actress.contact.instagram}
          </a>
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-white/60 md:text-base">
          Une sélection de campagnes, contenus digitaux et partenariats — pensée comme un feed
          éditorial. Chaque image raconte un univers de marque.
        </p>
      </Reveal>

      <div className="mt-16 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3">
        {collaborations.map((c, i) => (
          <Reveal key={c.id} delay={(i % 3) * 0.06}>
            <a
              href={
                c.link ??
                `https://instagram.com/${(c.handle ?? actress.contact.instagram).replace("@", "")}`
              }
              target="_blank"
              rel="noreferrer"
              className="group relative block aspect-square overflow-hidden bg-charcoal"
            >
              <img
                src={c.image}
                alt={c.brand}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
              />
              {/* Desktop hover overlay */}
              <div className="pointer-events-none absolute inset-0 hidden bg-black/0 transition-colors duration-500 md:block md:group-hover:bg-black/55" />
              <div className="pointer-events-none absolute inset-0 hidden flex-col items-center justify-center gap-2 p-6 text-center opacity-0 transition-opacity duration-500 md:flex md:group-hover:opacity-100">
                <span className="text-[0.6rem] uppercase tracking-[0.35em] text-champagne">
                  {c.category}
                </span>
                <span className="font-display text-lg leading-tight text-white md:text-2xl">
                  {c.brand}
                </span>
                <span className="mt-2 h-px w-8 bg-champagne/70" />
                <span className="text-[0.65rem] uppercase tracking-[0.3em] text-white/80">
                  {c.handle ?? "View on Instagram"}
                </span>
              </div>

              {/* Always-visible caption (mainly for mobile — fades out on desktop hover) */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-gradient-to-t from-black/85 via-black/55 to-transparent p-3 pt-10 transition-opacity duration-500 md:pt-14 md:group-hover:opacity-0">
                <span className="text-[0.55rem] uppercase tracking-[0.3em] text-champagne">
                  {c.category}
                </span>
                <span className="font-display text-sm leading-tight text-white sm:text-base">
                  {c.brand}
                </span>
                {c.handle && (
                  <span className="text-[0.55rem] uppercase tracking-[0.25em] text-white/70">
                    {c.handle}
                  </span>
                )}
              </div>

              <div className="pointer-events-none absolute left-3 top-3 text-[0.55rem] uppercase tracking-[0.3em] text-white/70 mix-blend-difference">
                {String(i + 1).padStart(2, "0")}
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
