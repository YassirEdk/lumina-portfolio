import { actress } from "@/data/portfolio";
import { useLang } from "@/lib/i18n";
import { Reveal } from "./Reveal";

export function Contact() {
  const { t, pick } = useLang();

  const gmailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(actress.contact.email)}`;

  const details = [
    {
      key: "email",
      label: t("contact.email"),
      value: actress.contact.email,
      href: gmailCompose,
    },
    {
      key: "instagram",
      label: t("contact.instagram"),
      value: actress.contact.instagram,
      href: `https://instagram.com/${actress.contact.instagram.replace("@", "")}`,
    },
    {
      key: "phone",
      label: t("contact.phone"),
      value: actress.contact.phone,
      href: `https://wa.me/${actress.contact.phone.replace(/[^\d]/g, "")}`,
    },
    {
      key: "location",
      label: t("contact.location"),
      value: pick(actress.contact.location),
    },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-40">
      <div className="mx-auto max-w-[100rem] px-6 md:px-12">
        <Reveal>
          <p className="eyebrow mb-8 text-champagne">
            {t("contact.index")} — {t("contact.kicker")}
          </p>
        </Reveal>

        <h2 className="font-display leading-[0.88] tracking-[-0.01em]">
          <span className="block overflow-hidden">
            <Reveal y={90}>
              <span className="block text-[clamp(2.6rem,11vw,9rem)]">
                {t("contact.title").toUpperCase()}
              </span>
            </Reveal>
          </span>
        </h2>

        <div className="mt-20 grid gap-12 border-t border-border pt-12 lg:grid-cols-12">
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7">
            {details.map((d, i) => (
              <Reveal key={d.key} delay={i * 0.06}>
                <h3 className="eyebrow mb-3 text-champagne/90">{d.label}</h3>
                {d.href ? (
                  <a
                    href={d.href}
                    className="nav-link font-display text-xl md:text-2xl"
                    target={d.key !== "location" ? "_blank" : undefined}
                    rel={d.key !== "location" ? "noreferrer" : undefined}
                  >
                    {d.value}
                  </a>
                ) : (
                  <p className="font-display text-xl md:text-2xl">{d.value}</p>
                )}
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="lg:col-span-5 lg:justify-self-end">
            <a
              href={gmailCompose}
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-5 overflow-hidden border border-champagne/60 px-10 py-6 text-[0.7rem] uppercase tracking-[0.36em] text-champagne transition-colors duration-700 hover:text-primary-foreground"
            >
              <span className="absolute inset-0 -translate-y-full bg-champagne transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
              <span className="relative">{t("contact.cta")}</span>
              <span className="relative transition-transform duration-700 group-hover:translate-x-2">
                →
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const { t } = useLang();
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[100rem] flex-col items-start justify-between gap-4 px-6 py-10 md:flex-row md:items-center md:px-12">
        <p className="eyebrow">© {actress.fullName}</p>
        <p className="eyebrow">{t("footer.role")}</p>
        <p className="eyebrow flex items-center gap-2">
          <span className="text-muted-foreground">Developed by</span>
          <a
            href="https://eddakhouche-prtfl.vercel.app/"
            target="_blank"
            rel="noreferrer"
            aria-label="Developed by Eddakhouche"
            className="group inline-flex items-center gap-1 rounded-md border border-champagne/40 bg-background/40 px-2.5 py-1 font-mono text-champagne transition-all duration-500 hover:border-champagne hover:bg-champagne/10"
          >
            <span className="text-champagne/70 transition-colors group-hover:text-champagne">&lt;</span>
            <span>EDDAKHOUCHE</span>
            <span className="text-champagne/70 transition-colors group-hover:text-champagne">/&gt;</span>
          </a>
        </p>
      </div>
    </footer>
  );
}
