import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { actress } from "@/data/portfolio";

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      onDone();
    }, 1700);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="film-grain fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.p
            className="eyebrow mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            A Portfolio In Motion
          </motion.p>
          <div className="overflow-hidden">
            <motion.h1
              className="font-display text-[clamp(2rem,8vw,5rem)] leading-none tracking-[0.14em]"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            >
              {actress.firstName} {actress.lastName}
            </motion.h1>
          </div>
          <motion.p
            className="eyebrow mt-6 text-champagne"
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            animate={{ opacity: 1, letterSpacing: "0.5em" }}
            transition={{ duration: 1.2, delay: 0.5 }}
          >
            Actress · Performer
          </motion.p>
          <motion.span
            className="mt-10 h-px bg-champagne/60"
            initial={{ width: 0 }}
            animate={{ width: 160 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}