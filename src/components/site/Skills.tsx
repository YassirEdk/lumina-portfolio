import { motion } from "motion/react";
import { actress } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function Skills() {
  return (
    <section className="relative mx-auto max-w-[100rem] px-6 py-28 md:px-12 md:py-36">
      <Reveal>
        <p className="eyebrow mb-12 text-champagne">05 — Craft</p>
      </Reveal>

      <ul className="border-t border-border">
        {actress.skills.map((skill, i) => (
          <li key={skill} className="group border-b border-border">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.9, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-baseline justify-between gap-6 py-6 transition-colors duration-500 md:py-8"
            >
              <span className="font-display text-[clamp(1.75rem,5vw,3.5rem)] leading-none tracking-wide transition-transform duration-700 group-hover:translate-x-3">
                {skill}
              </span>
              <span className="eyebrow transition-colors duration-500 group-hover:text-champagne">
                {String(i + 1).padStart(2, "0")}
              </span>
            </motion.div>
          </li>
        ))}
      </ul>
    </section>
  );
}