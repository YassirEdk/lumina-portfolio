import { AnimatePresence, motion } from "motion/react";
import { Instagram } from "lucide-react";
import { useEffect, useState } from "react";
import { actress } from "@/data/portfolio";
import { useLang } from "@/lib/i18n";

export function SiteNav({ start = true }: { start?: boolean }) {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const links = [
    { key: "nav.home", href: "#home" },
    { key: "nav.about", href: "#about" },
    { key: "nav.collaborations", href: "#collaborations" },
    { key: "nav.roles", href: "#roles" },
    { key: "nav.gallery", href: "#gallery" },
    { key: "nav.award", href: "#showreel" },
    { key: "nav.contact", href: "#contact" },
  ] as const;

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

  const LangSwitch = ({ className = "" }: { className?: string }) => (
    <div
      className={`flex items-center gap-1 text-[0.65rem] uppercase tracking-[0.3em] ${className}`}
    >
      <button
        type="button"
        onClick={() => setLang("fr")}
        aria-pressed={lang === "fr"}
        className={`px-1 transition-colors duration-500 ${
          lang === "fr" ? "text-champagne" : "text-muted-foreground hover:text-foreground"
        }`}
      >
        FR
      </button>
      <span className="text-muted-foreground/50">/</span>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`px-1 transition-colors duration-500 ${
          lang === "en" ? "text-champagne" : "text-muted-foreground hover:text-foreground"
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-sm"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[100rem] items-center justify-between px-6 py-5 md:px-12">
        <a
          href="#home"
          onClick={scrollTo("#home")}
          className={`logo-shine relative font-display text-lg tracking-[0.28em] uppercase transition-opacity duration-700 ${start ? "opacity-100" : "opacity-0"}`}
          aria-label={actress.fullName}
        >
          {actress.firstName} {actress.lastName}
          <span className="text-champagne">.</span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={scrollTo(l.href)}
                className="nav-link text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground transition-colors duration-500 hover:text-foreground"
              >
                {t(l.key)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <LangSwitch className="hidden md:flex" />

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
            className="overflow-hidden border-t border-border bg-background/98 md:hidden"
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
                    {t(l.key)}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mx-6 mb-6 flex items-center justify-between border-t border-border/60 pt-6">
              <LangSwitch />
              <a
                href={`https://instagram.com/${actress.contact.instagram.replace("@", "")}`}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-champagne"
              >
                <Instagram size={14} strokeWidth={1.4} />
                {actress.contact.instagram}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
