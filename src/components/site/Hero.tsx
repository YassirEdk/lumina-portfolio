import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { actress } from "@/data/portfolio";
import { useLang } from "@/lib/i18n";

export function Hero({ start }: { start: boolean }) {
  const { t, pick } = useLang();
  const [lite, setLite] = useState(true);

  useEffect(() => {
    const smallScreen = window.matchMedia("(max-width: 768px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cores = navigator.hardwareConcurrency ?? 4;
    setLite(smallScreen || reduced || cores <= 4);
  }, []);

  const { scrollY } = useScroll();
  // parallax off on low-end
  const imageY = useTransform(scrollY, [0, 800], lite ? [0, 0] : [0, 90]);
  const textY = useTransform(scrollY, [0, 800], lite ? [0, 0] : [0, -40]);

  const ease = [0.16, 1, 0.3, 1] as const;
  const anim = start ? "shown" : "hidden";

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-14 pt-28"
    >
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 -z-10"
        initial={{ opacity: 0 }}
        animate={start ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.2, ease }}
      >
        <img
          src={actress.heroImage}
          alt={`${actress.fullName}, actress, cinematic portrait`}
          fetchPriority="high"
          decoding="async"
          className={`h-full w-full object-cover object-[50%_30%] ${
            start ? "hero-img-zoom" : ""
          }`}
          style={{
            filter: "contrast(1.13) brightness(0.95)",
          }}
        />
        {/* combined vignette + scrim in a single layer */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,9,8,0.6)_0%,rgba(10,9,8,0.05)_35%,rgba(10,9,8,0.5)_65%,rgba(10,9,8,1)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,9,8,0.72)_0%,rgba(10,9,8,0.12)_45%,transparent_100%)]" />
        <div className="absolute inset-0 bg-black/35" />
      </motion.div>

      <motion.div
        style={{ y: textY }}
        className="relative mx-auto w-full max-w-[100rem] px-6 md:px-12"
      >
        <motion.p
          className="eyebrow mb-6"
          variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
          initial="hidden"
          animate={anim}
          transition={{ duration: 0.9, delay: 0.15, ease }}
        >
          {t("hero.whisper")}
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
                transition={{ duration: 1.0, delay: 0.25 + i * 0.1, ease }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          className="mt-8 flex flex-col gap-6 border-t border-border pt-6 md:flex-row md:items-end md:justify-between"
          variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
          initial="hidden"
          animate={anim}
          transition={{ duration: 0.9, delay: 0.55, ease }}
        >
          <p className="eyebrow text-champagne">{t("hero.tagline")}</p>
          <div className="flex items-center gap-8">
            <span className="eyebrow">{pick(actress.location)}</span>
            <a
              href="#showreel"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("showreel")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="nav-link text-[0.7rem] uppercase tracking-[0.3em] text-foreground"
            >
              {t("hero.watch")}
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
