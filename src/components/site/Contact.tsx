import { actress } from "@/data/portfolio";
import { Reveal } from "./Reveal";

const details = [
  { label: "Email", value: actress.contact.email, href: `mailto:${actress.contact.email}` },
  {
    label: "Instagram",
    value: actress.contact.instagram,
    href: `https://instagram.com/${actress.contact.instagram.replace("@", "")}`,
  },
  { label: "Phone", value: actress.contact.phone, href: `tel:${actress.contact.phone.replace(/\s/g, "")}` },
  { label: "Location", value: actress.contact.location },
];

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-40">
      <div className="mx-auto max-w-[100rem] px-6 md:px-12">
        <Reveal>
          <p className="eyebrow mb-8 text-champagne">06 — Contact</p>
        </Reveal>

        <h2 className="font-display leading-[0.88] tracking-[-0.01em]">
          {["LET'S CREATE", "A STORY."].map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <Reveal delay={i * 0.1} y={90}>
                <span className="block text-[clamp(2.6rem,11vw,9rem)]">{line}</span>
              </Reveal>
            </span>
          ))}
        </h2>

        <div className="mt-20 grid gap-12 border-t border-border pt-12 lg:grid-cols-12">
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7">
            {details.map((d, i) => (
              <Reveal key={d.label} delay={i * 0.06}>
                <h3 className="eyebrow mb-3">{d.label}</h3>
                {d.href ? (
                  <a
                    href={d.href}
                    className="nav-link font-display text-xl md:text-2xl"
                    target={d.label === "Instagram" ? "_blank" : undefined}
                    rel={d.label === "Instagram" ? "noreferrer" : undefined}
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
              href={`mailto:${actress.contact.email}`}
              className="group relative inline-flex items-center gap-5 overflow-hidden border border-champagne/60 px-10 py-6 text-[0.7rem] uppercase tracking-[0.36em] text-champagne transition-colors duration-700 hover:text-primary-foreground"
            >
              <span className="absolute inset-0 -translate-y-full bg-champagne transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
              <span className="relative">Get In Touch</span>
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
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[100rem] flex-col items-start justify-between gap-4 px-6 py-10 md:flex-row md:items-center md:px-12">
        <p className="eyebrow">© {actress.fullName}</p>
        <p className="eyebrow">Actress / Performer</p>
      </div>
    </footer>
  );
}