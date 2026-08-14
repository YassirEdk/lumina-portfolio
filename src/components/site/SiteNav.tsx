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