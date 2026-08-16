import { motion } from "motion/react";
import type { ReactNode } from "react";



export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  index,
  title,
  kicker,
}: {
  index: string;
  title: string;
  kicker?: string;
}) {
  return (
    <div className="flex flex-col gap-5">
      <Reveal>
        <span className="eyebrow flex items-center gap-3 sm:gap-4">
          <span className="relative flex h-1.5 w-1.5">
            <motion.span
              className="absolute inset-0 rounded-full bg-champagne/60"
              animate={{ scale: [1, 1.9, 1], opacity: [0.7, 0, 0.7] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="relative m-auto h-1.5 w-1.5 rounded-full bg-champagne" />
          </span>
          <span className="text-champagne">{index}</span>
          <span className="h-px w-8 bg-gradient-to-r from-champagne/70 via-champagne/30 to-transparent sm:w-12" />
          {kicker && <span className="text-muted-foreground">{kicker}</span>}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <div className="relative inline-block">
          <h2 className="font-display text-[clamp(2.25rem,7vw,5.5rem)] leading-[0.95] tracking-tight bg-gradient-to-b from-foreground via-foreground to-foreground/75 bg-clip-text text-transparent">
            {title}
          </h2>
          <motion.span
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-12% 0px" }}
            transition={{ duration: 1.4, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "left" }}
            className="mt-3 block h-px w-24 bg-gradient-to-r from-champagne via-champagne/60 to-transparent sm:w-32"
          />
        </div>
      </Reveal>
    </div>
  );
}