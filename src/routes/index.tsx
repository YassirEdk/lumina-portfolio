import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { actress } from "@/data/portfolio";
import { useLang } from "@/lib/i18n";
import { CinemaBackground } from "@/components/site/CinemaBackground";
import { CustomCursor } from "@/components/site/CustomCursor";
import { LoadingScreen } from "@/components/site/LoadingScreen";
import { SiteNav } from "@/components/site/SiteNav";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Collaborations } from "@/components/site/Collaborations";
import { InstagramAnalytics } from "@/components/site/InstagramAnalytics";
import { Roles } from "@/components/site/Roles";
import { Showreel } from "@/components/site/Showreel";
import { Gallery } from "@/components/site/Gallery";
import { BehindTheScenes } from "@/components/site/BehindTheScenes";
import { Skills } from "@/components/site/Skills";
import { Contact } from "@/components/site/Contact";
import { DevLogo } from "@/components/site/DevLogo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${actress.fullName} — Actress · Performer` },
      {
        name: "description",
        content: `${actress.fullName} — actress, performer and storyteller. Selected roles, showreel and editorial portfolio.`,
      },
      { property: "og:title", content: `${actress.fullName} — Actress` },
      { property: "og:description", content: actress.whisper },
    ],
    links: [
      { rel: "preload", as: "image", href: actress.heroImage, fetchpriority: "high" },
    ],
  }),
  component: Index,
});

function Index() {
  const { t, lang } = useLang();
  const [ready, setReady] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0a0908] text-[#f2ede4] antialiased">
      <CinemaBackground />
      <CustomCursor />
      <LoadingScreen onDone={() => setReady(true)} />
      <SiteNav start={ready} />
      <main className="relative z-10">
        <Hero start={ready} />
        <About />
        <InstagramAnalytics />
        <Collaborations />
        <Roles />
        <Showreel />
        <Gallery />
        <BehindTheScenes />
        <Skills />
        <Contact />
      </main>
      <footer className="relative z-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-3 border-t border-white/10 px-6 py-10 text-center text-xs tracking-[0.35em] text-white/40 sm:px-10">
        <span>
          © {new Date().getFullYear()} {actress.fullName.toUpperCase()} · {t("footer.role")}
        </span>
        <span aria-hidden="true">·</span>
        <span className="inline-flex items-center gap-3 whitespace-nowrap uppercase">
          {lang === "fr" ? "Développé par" : "Developed by"}
          <DevLogo />
        </span>
      </footer>
    </div>
  );
}
