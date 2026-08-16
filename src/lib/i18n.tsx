import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "fr" | "en";
export type Loc<T = string> = { fr: T; en: T };

const isLoc = <T,>(v: unknown): v is Loc<T> =>
  typeof v === "object" && v !== null && "fr" in v && "en" in v;

export function pick<T>(lang: Lang, v: Loc<T> | T): T {
  return isLoc<T>(v) ? v[lang] : v;
}

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: keyof typeof dict) => string;
  pick: <T>(v: Loc<T> | T) => T;
};

const dict = {
  // Nav
  "nav.home": { fr: "Accueil", en: "Home" },
  "nav.about": { fr: "À propos", en: "About" },
  "nav.analytics": { fr: "Statistiques", en: "Statistics" },
  "nav.collaborations": { fr: "Collaborations", en: "Collaborations" },
  "nav.roles": { fr: "Rôles", en: "Roles" },
  "nav.gallery": { fr: "Galerie", en: "Gallery" },
  "nav.award": { fr: "Prix", en: "Award" },
  "nav.contact": { fr: "Contact", en: "Contact" },

  // Hero
  "hero.tagline": {
    fr: "Actrice · Performer · Créatrice",
    en: "Actress · Performer · Storyteller",
  },
  "hero.whisper": { fr: "Chaque histoire mérite un visage.", en: "Every story deserves a face." },
  "hero.watch": { fr: "Voir le prix", en: "Watch the award" },

  // Loading
  "load.eyebrow": { fr: "Un portfolio en mouvement", en: "A Portfolio In Motion" },
  "load.sub": { fr: "Actrice · Performer", en: "Actress · Performer" },

  // About
  "about.index": { fr: "01", en: "01" },
  "about.kicker": { fr: "L'actrice", en: "The Actress" },
  "about.title": { fr: "Un visage, plusieurs univers.", en: "One face, many worlds." },
  "about.figcaption": { fr: "Maroc · 2026", en: "Morocco · 2026" },
  "about.age": { fr: "Âge / Base", en: "Age / Base" },
  "about.specialties": { fr: "Spécialités", en: "Specialties" },
  "about.languages": { fr: "Langues", en: "Languages" },
  "about.disciplines": { fr: "Univers", en: "Fields" },
  "about.disc.1": { fr: "Marques & Lifestyle", en: "Brands & Lifestyle" },
  "about.disc.2": { fr: "Hôtellerie", en: "Hospitality" },
  "about.disc.3": { fr: "Cinéma & Contenu digital", en: "Cinema & Digital Content" },

  // Collaborations
  "collab.index": { fr: "02", en: "02" },
  "collab.kicker": {
    fr: "Marques · Hôtels · Lifestyle",
    en: "Brands · Hotels · Lifestyle",
  },
  "collab.title": { fr: "Collaborations", en: "Collaborations" },
  "collab.description": {
    fr: "Une sélection de campagnes, contenus digitaux et partenariats — pensée comme un feed éditorial. Chaque image raconte un univers de marque.",
    en: "A curated selection of campaigns, digital content and partnerships — arranged like an editorial feed. Every image tells a brand story.",
  },
  "collab.reel": { fr: "Reel", en: "Reel" },
  "collab.openReel": { fr: "Ouvrir le reel", en: "Open reel" },
  "collab.openPost": { fr: "Ouvrir le post", en: "Open post" },

  // Roles
  "roles.index": { fr: "03", en: "03" },
  "roles.kicker": { fr: "Cinéma & Théâtre", en: "Cinema & Theatre" },
  "roles.title": { fr: "Rôles", en: "Roles" },
  "roles.view": { fr: "Voir le rôle", en: "View Role" },

  // Award (showreel)
  "award.index": { fr: "05", en: "05" },
  "award.kicker": { fr: "Prix · Récompense", en: "Prize · Recognition" },
  "award.title": { fr: "Prix interprétation féminine", en: "Best Actress Award" },
  "award.play": { fr: "Voir le prix", en: "Play Award" },
  "award.replay": { fr: "Rejouer", en: "Replay" },

  // Gallery
  "gallery.index": { fr: "04", en: "04" },
  "gallery.kicker": { fr: "Portraits", en: "Portraits" },
  "gallery.title": { fr: "Galerie", en: "Gallery" },
  "gallery.close": { fr: "Cliquer n'importe où pour fermer", en: "Click anywhere to close" },

  // Music Touch
  "music.eyebrow": { fr: "06 — Son", en: "06 — Sound" },
  "music.title": { fr: "Touche musicale", en: "Music Touch" },
  "music.play": { fr: "Lire", en: "Play" },

  // Skills
  "skills.index": { fr: "07", en: "07" },
  "skills.kicker": { fr: "Ce qu'elle apporte", en: "What she brings" },
  "skills.title": { fr: "Compétences", en: "Skills" },

  // Contact
  "contact.index": { fr: "08", en: "08" },
  "contact.kicker": { fr: "Prochain chapitre", en: "Next chapter" },
  "contact.title": { fr: "Créons une histoire.", en: "Let's create a story." },
  "contact.email": { fr: "Email", en: "Email" },
  "contact.instagram": { fr: "Instagram", en: "Instagram" },
  "contact.phone": { fr: "Téléphone", en: "Phone" },
  "contact.location": { fr: "Localisation", en: "Location" },
  "contact.cta": { fr: "Prendre contact", en: "Get in touch" },

  // Footer
  "footer.role": { fr: "ACTRICE / PERFORMER", en: "ACTRESS / PERFORMER" },
} as const;

const Ctx = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem("lang")) as Lang | null;
    if (saved === "fr" || saved === "en") setLangState(saved);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };

  const value: Ctx = {
    lang,
    setLang,
    t: (key) => dict[key][lang],
    pick: <T,>(v: Loc<T> | T) => pick(lang, v),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
