import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { actress } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

function Counter({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const total = 48;
    const id = setInterval(() => {
      frame += 1;
      setValue(Math.round(target * Math.min(1, frame / total)));
      if (frame >= total) clearInterval(id);
    }, 22);
    return () => clearInterval(id);
  }, [inView, target]);

  return (
    <span ref={ref} className="font-display text-5xl md:text-6xl">
      {String(value).padStart(2, "0")}
    </span>
  );
}

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-[100rem] px-6 py-28 md:px-12 md:py-40">
      <SectionHeading index="01" kicker="The Actress" title="A face for every silence." />

      <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5 lg:col-start-1" y={40}>
          <figure className="relative">
            <img
              src={actress.aboutImage}
              alt={`${actress.fullName} portrait by a window`}
              width={1008}
              height={1312}
              loading="lazy"
              className="w-full object-cover grayscale-[0.35] transition-all duration-1000 hover:grayscale-0"
              style={{ boxShadow: "var(--shadow-frame)" }}
            />
            <figcaption className="eyebrow mt-4">Casablanca · 2026</figcaption>
          </figure>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          {actress.bio.map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p className="mb-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                {p}
              </p>
            </Reveal>
          ))}

          <div className="mt-12 grid grid-cols-2 gap-x-10 gap-y-8 border-t border-border pt-10 sm:grid-cols-2">
            <Reveal>
              <h3 className="eyebrow mb-3">Age / Base</h3>
              <p className="font-display text-2xl">
                {actress.age} · {actress.location}
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h3 className="eyebrow mb-3">Specialties</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {actress.specialties.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.12}>
              <h3 className="eyebrow mb-3">Languages</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {actress.languages.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.18}>
              <h3 className="eyebrow mb-3">Disciplines</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>Cinema</li>
                <li>Theatre</li>
                <li>Television</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="mt-24 grid grid-cols-2 gap-y-12 border-t border-border pt-12 md:grid-cols-4">
        {actress.stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-3"
          >
            <span className="eyebrow text-champagne">0{i + 1} —</span>
            <Counter target={s.num} />
            <span className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              {s.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}