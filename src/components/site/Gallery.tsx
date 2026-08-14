import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { gallery } from "@/data/portfolio";
import { useLang } from "@/lib/i18n";
import { Reveal, SectionHeading } from "./Reveal";

const spans = [
  "md:col-span-5",
  "md:col-span-7",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-6",
  "md:col-span-6",
];

export function Gallery() {
  const { t, pick } = useLang();
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="gallery" className="relative mx-auto max-w-[100rem] px-6 py-28 md:px-12 md:py-40">
      <SectionHeading index={t("gallery.index")} kicker={t("gallery.kicker")} title={t("gallery.title")} />

      <div className="mt-16 grid auto-rows-auto gap-5 md:grid-cols-12 md:gap-6">
        {gallery.map((img, i) => (
          <Reveal key={`${img.src}-${i}`} delay={(i % 3) * 0.07} className={spans[i % spans.length]}>
            <button
              type="button"
              onClick={() => setActive(i)}
              className="group relative block w-full overflow-hidden"
              aria-label={`Open image ${i + 1}`}
            >
              <div className={img.ratio === "portrait" ? "aspect-[3/4]" : "aspect-[16/10]"}>
                <img
                  src={img.src}
                  alt={pick(img.alt)}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                />
              </div>
              <div className="absolute inset-0 bg-background/0 transition-colors duration-700 group-hover:bg-background/45" />
              <div className="absolute inset-0 flex items-end justify-between p-5 opacity-0 transition-all duration-700 group-hover:opacity-100">
                <span className="eyebrow text-champagne">
                  {String(i + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
                </span>
                <span className="translate-y-2 text-[0.65rem] uppercase tracking-[0.3em] transition-transform duration-700 group-hover:translate-y-0">
                  View
                </span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[95] flex items-center justify-center bg-background/95 p-6 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
          >
            <motion.img
              key={active}
              src={gallery[active].src}
              alt={pick(gallery[active].alt)}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-[85vh] max-w-full object-contain"
            />
            <span className="eyebrow absolute bottom-8 left-1/2 -translate-x-1/2">
              {t("gallery.close")}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}