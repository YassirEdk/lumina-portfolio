import { AnimatePresence, motion } from "motion/react";
import { Instagram } from "lucide-react";
import { useEffect, useState } from "react";
import { actress } from "@/data/portfolio";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Collaborations", href: "#collaborations" },
  { label: "Roles", href: "#roles" },
  { label: "Gallery", href: "#gallery" },
  { label: "Showreel", href: "#showreel" },
  { label: "Contact", href: "#contact" },
];

export function SiteNav({ start = true }: { start?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (hash: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const id = hash.replace("#", "");
    const el = id === "home" ? document.body : document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled
          ? "border-b border-border bg-background/60 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[100rem] items-center justify-between px-6 py-5 md:px-12">
        <a
          href="#home"
          onClick={scrollTo("#home")}
          className="group relative font-display text-lg tracking-[0.28em] uppercase"
          aria-label={actress.fullName}
        >
          <span className="flex items-baseline gap-[0.35em]">
            {[actress.firstName, actress.lastName].map((word, wi) => (
              <span key={word} className="flex">
                {word.split("").map((ch, i) => (
                  <motion.span
                    key={`${wi}-${i}`}
                    className="inline-block transition-colors duration-500 group-hover:text-champagne"
                    initial={{ y: "110%", opacity: 0 }}
                    animate={start ? { y: 0, opacity: 1 } : { y: "110%", opacity: 0 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.2 + (wi * word.length + i) * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ y: -3 }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            ))}
            <motion.span
              className="text-champagne"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={start ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
              transition={{ duration: 0.6, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
            >
              .
            </motion.span>
          </span>
          <motion.span
            aria-hidden
            className="absolute -bottom-1 left-0 block h-px bg-champagne"
            initial={{ width: 0 }}
            animate={start ? { width: "100%" } : { width: 0 }}
            transition={{ duration: 1.4, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          />
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={scrollTo(l.href)}
                className="nav-link text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground transition-colors duration-500 hover:text-foreground"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a
            href={`https://instagram.com/${actress.contact.instagram.replace("@", "")}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`Instagram · ${actress.contact.instagram}`}
            className="group flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-500 hover:border-champagne hover:text-champagne"
          >
            <Instagram
              size={15}
              strokeWidth={1.4}
              className="transition-transform duration-500 group-hover:scale-110"
            />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-8 w-8 flex-col items-end justify-center gap-[6px] md:hidden"
          >
            <span
              className={`h-px bg-foreground transition-all duration-500 ${open ? "w-6 translate-y-[3px] rotate-45" : "w-6"}`}
            />
            <span
              className={`h-px bg-foreground transition-all duration-500 ${open ? "w-6 -translate-y-[4px] -rotate-45" : "w-4"}`}
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col px-6 py-6">
              {links.map((l, i) => (
                <li key={l.href} className="border-b border-border/60 last:border-0">
                  <a
                    href={l.href}
                    onClick={(e) => {
                      scrollTo(l.href)(e);
                      setOpen(false);
                    }}
                    className="flex items-baseline gap-4 py-4 font-display text-2xl tracking-wide"
                  >
                    <span className="eyebrow text-champagne">0{i + 1}</span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={`https://instagram.com/${actress.contact.instagram.replace("@", "")}`}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="mx-6 mb-6 flex items-center justify-center gap-3 border border-border py-3 text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:border-champagne hover:text-champagne"
            >
              <Instagram size={14} strokeWidth={1.4} />
              {actress.contact.instagram}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}