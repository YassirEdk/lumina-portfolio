const filmPavillonJ = "/film-pavillon-j.jpg";
const filmNomades = "/film-nomades.jpg";
import showreelStill from "@/assets/showreel.jpg";
import bts1 from "@/assets/bts-1.jpg";
import bts2 from "@/assets/bts-2.jpg";
import bts3 from "@/assets/bts-3.jpg";

const rim1 = "/rim-1.png";
const rim2 = "/rim-2.png";
const rim3 = "/rim-3.jfif";
const rim4 = "/rim-4.jpg";
const rim5 = "/rim-5.jpg";
const rim6 = "/rim-6.jpg";

export const actress = {
  firstName: "RIM",
  lastName: "FETHI",
  fullName: "Rim Fethi",
  tagline: "Actrice · Créatrice de contenu · Collaborations",
  whisper: "Chaque histoire mérite un visage.",
  age: "23",
  location: "Maroc",
  heroImage: "/hero.jfif",
  aboutImage: rim1,
  bio: [
    "Actrice marocaine, je collabore régulièrement avec différentes marques, des établissements hôteliers et des enseignes lifestyle.",
    "À travers des campagnes de communication, du contenu digital et des partenariats créatifs, je prête mon image à des univers qui racontent une histoire.",
  ],
  languages: ["Arabe — natif", "Darija — natif", "Français — courant", "Anglais — courant"],
  specialties: ["Campagnes de marque", "Contenu digital", "Lifestyle & hôtellerie", "Jeu caméra"],
  stats: [
    { num: 40, label: "Campagnes" },
    { num: 12, label: "Marques" },
    { num: 6, label: "Hôtels" },
    { num: 5, label: "Années d'expérience" },
  ],
  skills: [
    "Acting",
    "Modeling",
    "Content Creation",
    "Brand Storytelling",
    "Editorial",
    "Voice",
    "Camera Performance",
    "Languages",
  ],
  contact: {
    email: "hello@rimfethi.com",
    instagram: "@rim.fethi",
    phone: "+212 6 00 00 00 00",
    location: "Maroc",
  },
};

export type Collaboration = {
  id: string;
  image: string;
  brand: string;
  category: string;
  handle?: string;
  link?: string;
};

export const collaborations: Collaboration[] = [
  {
    id: "c1",
    image: rim1,
    brand: "Jaal Riad Resort",
    category: "Hôtellerie",
    handle: "@jaalriadresort",
    link: "https://www.instagram.com/p/CuSZJ4_tYR2/",
  },
  {
    id: "c2",
    image: rim2,
    brand: "Agafay Hotel · Agadir",
    category: "Hôtellerie",
    handle: "@agafay.hotel",
    link: "https://www.instagram.com/p/CuKRDRut_tw/",
  },
  {
    id: "c3",
    image: rim3,
    brand: "Es Saadi Marrakech Resort",
    category: "Hôtellerie",
    handle: "@essaadimarrakech",
    link: "https://www.instagram.com/p/CU8U8IADxUT/",
  },
  {
    id: "c4",
    image: rim6,
    brand: "Zen Suites Hotel",
    category: "Hôtellerie",
    handle: "@zensuiteshotel",
    link: "https://www.instagram.com/p/CvFtX4tNovc/",
  },
];

export type Role = {
  id: string;
  character: string;
  production: string;
  year: string;
  type: string;
  description: string;
  image: string;
  span: "tall" | "wide";
};

export const roles: Role[] = [
  {
    id: "femmes-pavillon-j",
    character: "Rim",
    production: "Les Femmes du Pavillon J",
    year: "2019",
    type: "Long-métrage · Mohamed Nadif",
    description:
      "Rôle récompensé du Prix de la Meilleure Actrice au 37ᵉ Festival Vues d'Afrique (Montréal).",
    image: filmPavillonJ,
    span: "tall",
  },
  {
    id: "nomades",
    character: "Rôle principal",
    production: "Nomades",
    year: "2018",
    type: "Long-métrage · Olivier Coussemacq",
    description:
      "Drame marocain — un des premiers grands rôles cinéma de Rim Fethi, salué par la critique.",
    image: filmNomades,
    span: "wide",
  },
];

export const showreel = {
  still: showreelStill,
  runtime: "01:30",
  credit: "Aperçu des campagnes et collaborations récentes.",
};

export const gallery = [
  { src: rim1, alt: "Rim Fethi — poolside lifestyle", ratio: "portrait" },
  { src: rim3, alt: "Rim Fethi — série éditoriale", ratio: "landscape" },
  { src: rim2, alt: "Rim Fethi — desert escape", ratio: "portrait" },
  { src: rim4, alt: "Rim Fethi — campagne signature", ratio: "portrait" },
  { src: rim5, alt: "Rim Fethi — golden hour", ratio: "landscape" },
];

export const behindTheScenes = [
  { src: bts1, alt: "Sur un tournage", caption: "En tournage" },
  { src: bts2, alt: "Séance maquillage", caption: "Séance maquillage" },
  { src: bts3, alt: "Repérage lumière", caption: "Repérage lumière" },
];
