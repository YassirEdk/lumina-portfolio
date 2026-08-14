import { motion, useScroll, useTransform } from "motion/react";
import { actress } from "@/data/portfolio";

export function Hero({ start }: { start: boolean }) {
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 800], [0, 120]);
  const textY = useTransform(scrollY, [0, 800], [0, -60]);

  const ease = [0.16, 1, 0.3, 1] as const;
  const anim = start ? "shown" : "hidden";

  return (
    <section id="home" className="relative flex min-h-[100svh] items-end overflow-hidden pb-14 pt-28">
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 -z-10"
        initial={{ opacity: 0, scale: 1.16 }}
        animate={start ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 2.6, ease }}
      >
        <img
          src={actress.heroImage}
          alt={`${actress.fullName}, actress, cinematic portrait`}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[50%_30%]"
          style={{
            imageRendering: "auto",
            filter: "contrast(1.12) brightness(1.02)",
            willChange: "transform",
          }}
        />
        {/* subtle top-to-bottom vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/55 via-transparent to-background/70" />
        {/* left-side scrim for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-background/10 to-transparent" />
        {/* deep bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background via-background/40 to-transparent" />
        {/* top navbar scrim */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background/70 to-transparent" />
        {/* warm cinematic colour cast on shadow side */}
        <div className="absolute inset-0 mix-blend-overlay bg-[radial-gradient(120%_80%_at_15%_65%,rgba(231,215,177,0.14),transparent_60%)]" />
        {/* global dark filter to soften the image */}
        <div className="absolute inset-0 bg-black/35" />
      </motion.div>

      <motion.div
        style={{ y: textY }}
        className="relative mx-auto w-full max-w-[100rem] px-6 md:px-12"
      >
        <motion.p
          className="eyebrow mb-6"
          variants={{ hidden: { opacity: 0, y: 14 }, shown: { opacity: 1, y: 0 } }}
          initial="hidden"
          animate={anim}
          transition={{ duration: 1.2, delay: 0.5, ease }}
        >
          {actress.whisper}
        </motion.p>

        <h1
          className="font-display leading-[0.86] tracking-[-0.02em]"
          style={{ textShadow: "0 4px 40px rgba(0,0,0,0.55)" }}
        >
          {[actress.firstName, actress.lastName].map((word, i) => (
            <span key={word} className="block overflow-hidden">
              <motion.span
                className="block text-[clamp(3.4rem,15vw,12rem)]"
                variants={{ hidden: { y: "108%" }, shown: { y: 0 } }}
                initial="hidden"
                animate={anim}
                transition={{ duration: 1.5, delay: 0.7 + i * 0.14, ease }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          className="mt-8 flex flex-col gap-6 border-t border-border pt-6 md:flex-row md:items-end md:justify-between"
          variants={{ hidden: { opacity: 0, y: 20 }, shown: { opacity: 1, y: 0 } }}
          initial="hidden"
          animate={anim}
          transition={{ duration: 1.4, delay: 1.15, ease }}
        >
          <p className="eyebrow text-champagne">Actress · Performer · Storyteller</p>
          <div className="flex items-center gap-8">
            <span className="eyebrow">{actress.location}</span>
            <a
              href="#showreel"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("showreel")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="nav-link text-[0.7rem] uppercase tracking-[0.3em] text-foreground"
            >
              Watch showreel
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}