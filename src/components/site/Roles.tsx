import { roles } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

export function Roles() {
  return (
    <section id="roles" className="relative mx-auto max-w-[100rem] px-6 py-28 md:px-12 md:py-40">
      <SectionHeading index="02" kicker="Selected Work" title="Roles" />

      <div className="mt-16 grid gap-6 md:grid-cols-12 md:gap-8">
        {roles.map((role, i) => (
          <Reveal
            key={role.id}
            delay={(i % 2) * 0.08}
            className={role.span === "tall" ? "md:col-span-5" : "md:col-span-7"}
          >
            <article className="group relative overflow-hidden bg-charcoal">
              <div className={role.span === "tall" ? "aspect-[4/5]" : "aspect-[16/11]"}>
                <img
                  src={role.image}
                  alt={`${role.character} in ${role.production}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/25 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-100" />

              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 md:p-8">
                <span className="eyebrow flex items-center gap-3">
                  {role.type}
                  <span className="h-px w-8 bg-champagne/70" />
                  {role.year}
                </span>
                <h3 className="font-display text-3xl leading-none transition-transform duration-700 group-hover:-translate-y-1 md:text-5xl">
                  {role.character}
                </h3>
                <p className="text-xs uppercase tracking-[0.24em] text-champagne">
                  {role.production}
                </p>
                <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-700 group-hover:max-h-32 group-hover:opacity-100">
                  <p className="max-w-md pt-3 text-sm leading-relaxed text-muted-foreground">
                    {role.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-3 border border-border px-5 py-2 text-[0.65rem] uppercase tracking-[0.3em] transition-colors duration-500 group-hover:border-champagne group-hover:text-champagne">
                    View Role
                  </span>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}