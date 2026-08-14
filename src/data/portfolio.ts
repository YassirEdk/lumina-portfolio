import type { Loc } from "@/lib/i18n";

const filmPavillonJ = "/film-pavillon-j.jpg";
const filmNomades = "/film-nomades.jpg";

const rim1 = "/rim-1.jpg";
const rim2 = "/rim-2.jpg";
const rim3 = "/rim-3.jpg";
const rim4 = "/rim-4.jpg";
const rim5 = "/rim-5.jpg";
const rim6 = "/rim-6.jpg";

export const actress = {
  firstName: "RIM",
  lastName: "FETHI",
  fullName: "Rim Fethi",
  age: "23",
  location: { fr: "Maroc", en: "Morocco" } as Loc,
  heroImage: rim5,
  aboutImage: rim1,
  bio: [
    {
      fr: "Actrice marocaine, je collabore régulièrement avec différentes marques, des établissements hôteliers et des enseignes lifestyle.",
      en: "A Moroccan actress, I regularly collaborate with various brands, hospitality venues and lifestyle labels.",
    },
    {
      fr: "À travers des campagnes de communication, du contenu digital et des partenariats créatifs, je prête mon image à des univers qui racontent une histoire.",
      en: "Through communication campaigns, digital content and creative partnerships, I lend my presence to worlds that tell a story.",
    },
  ] as Loc[],
  languages: [
    { fr: "Arabe — natif", en: "Arabic — native" },
    { fr: "Darija — natif", en: "Darija — native" },
    { fr: "Français — courant", en: "French — fluent" },
    { fr: "Anglais — courant", en: "English — fluent" },
  ] as Loc[],
  specialties: [
    { fr: "Campagnes de marque", en: "Brand campaigns" },
    { fr: "Contenu digital", en: "Digital content" },
    { fr: "Lifestyle & hôtellerie", en: "Lifestyle & hospitality" },
    { fr: "Jeu caméra", en: "On-camera acting" },
  ] as Loc[],
  stats: [
    { num: 40, label: { fr: "Campagnes", en: "Campaigns" } as Loc },
    { num: 12, label: { fr: "Marques", en: "Brands" } as Loc },
    { num: 6, label: { fr: "Hôtels", en: "Hotels" } as Loc },
    { num: 5, label: { fr: "Années d'expérience", en: "Years of experience" } as Loc },
  ],
  skills: [
    { fr: "Jeu d'acteur", en: "Acting" },
    { fr: "Mannequinat", en: "Modeling" },
    { fr: "Création de contenu", en: "Content Creation" },
    { fr: "Storytelling de marque", en: "Brand Storytelling" },
    { fr: "Éditorial", en: "Editorial" },
    { fr: "Voix", en: "Voice" },
    { fr: "Performance caméra", en: "Camera Performance" },
    { fr: "Langues", en: "Languages" },
  ] as Loc[],
  contact: {
    email: "hello@rimfethi.com",
    instagram: "@rim.fethi",
    phone: "+212 6 00 00 00 00",
    location: { fr: "Maroc", en: "Morocco" } as Loc,
  },
};

export type Collaboration = {
  id: string;
  image: string;
  brand: string;
  category: Loc;
  handle?: string;
  link?: string;
  video?: string;
};

export const collaborations: Collaboration[] = [
  {
    id: "c1",
    image: rim1,
    brand: "Jaal Riad Resort",
    category: { fr: "Hôtellerie", en: "Hospitality" },
    handle: "@jaalriadresort",
    link: "https://www.instagram.com/p/CuSZJ4_tYR2/",
  },
  {
    id: "c2",
    image: rim2,
    brand: "Agafay Hotel · Agadir",
    category: { fr: "Hôtellerie", en: "Hospitality" },
    handle: "@agafay.hotel",
    link: "https://www.instagram.com/p/CuKRDRut_tw/",
  },
  {
    id: "c3",
    image: rim3,
    brand: "Es Saadi Marrakech Resort",
    category: { fr: "Hôtellerie", en: "Hospitality" },
    handle: "@essaadimarrakech",
    link: "https://www.instagram.com/p/CU8U8IADxUT/",
  },
  {
    id: "c4",
    image: rim6,
    brand: "Zen Suites Hotel",
    category: { fr: "Hôtellerie", en: "Hospitality" },
    handle: "@zensuiteshotel",
    link: "https://www.instagram.com/p/CvFtX4tNovc/",
  },
  {
    id: "c5",
    image: "/reel-crocs.jpg",
    video: "/reel-crocs.mp4",
    brand: "Crocs · Anfaplace",
    category: { fr: "Retail · Reel", en: "Retail · Reel" },
    handle: "@crocs",
    link: "https://www.instagram.com/p/DEDejJui-Wa/",
  },
  {
    id: "c6",
    image: "/reel-villa.jpg",
    video: "/reel-villa.mp4",
    brand: "Villa La Falaise",
    category: { fr: "Hôtellerie · Reel", en: "Hospitality · Reel" },
    handle: "@villalafalaise",
    link: "https://www.instagram.com/p/C02AvwOiDdw/",
  },
  {
    id: "c7",
    image: "/reel-marriott.jpg",
    video: "/reel-marriott.mp4",
    brand: "Marriott",
    category: { fr: "Hôtellerie · Reel", en: "Hospitality · Reel" },
    handle: "@marriotthotels",
    link: "https://www.instagram.com/p/DBBjwBni1WI/",
  },
];

export type Role = {
  id: string;
  character: Loc;
  production: string;
  year: string;
  type: Loc;
  description: Loc;
  image: string;
  span: "tall" | "wide";
};

export const roles: Role[] = [
  {
    id: "femmes-pavillon-j",
    character: { fr: "Rim", en: "Rim" },
    production: "Les Femmes du Pavillon J",
    year: "2019",
    type: {
      fr: "Long-métrage · Mohamed Nadif",
      en: "Feature Film · Mohamed Nadif",
    },
    description: {
      fr: "Rôle récompensé du Prix de la Meilleure Actrice au 37ᵉ Festival Vues d'Afrique (Montréal).",
      en: "Best Actress Award winner at the 37th Vues d'Afrique Festival (Montreal).",
    },
    image: filmPavillonJ,
    span: "tall",
  },
  {
    id: "nomades",
    character: { fr: "Rôle principal", en: "Lead Role" },
    production: "Nomades",
    year: "2018",
    type: {
      fr: "Long-métrage · Olivier Coussemacq",
      en: "Feature Film · Olivier Coussemacq",
    },
    description: {
      fr: "Drame marocain — un des premiers grands rôles cinéma de Rim Fethi, salué par la critique.",
      en: "Moroccan drama — one of Rim Fethi's earliest major film roles, praised by critics.",
    },
    image: filmNomades,
    span: "wide",
  },
];

export const showreel = {
  still: "/showreel-poster.jpg",
  video: "/showreel.mp4",
  runtime: "00:44",
  title: { fr: "Un rêve se réalise.", en: "A dream comes true." } as Loc,
  credit: {
    fr: "Prix de la Meilleure Actrice pour Les Femmes du Pavillon J — également récompensé du Prix du Meilleur Long-métrage.",
    en: "Best Actress Award for Les Femmes du Pavillon J — which also received the Best Feature Film Award.",
  } as Loc,
};

export const gallery = [
  {
    src: rim4,
    alt: { fr: "Rim Fethi — portrait éditorial N&B", en: "Rim Fethi — B&W editorial portrait" },
    ratio: "portrait",
  },
  {
    src: "/gallery-1.jpg",
    alt: { fr: "Rim Fethi — portrait miroir", en: "Rim Fethi — mirror portrait" },
    ratio: "portrait",
  },
  {
    src: "/gallery-2.jpg",
    alt: { fr: "Rim Fethi — portrait beauté", en: "Rim Fethi — beauty portrait" },
    ratio: "portrait",
  },
  {
    src: "/gallery-3.jpg",
    alt: { fr: "Rim Fethi — portrait N&B salon", en: "Rim Fethi — B&W lounge portrait" },
    ratio: "portrait",
  },
  {
    src: "/gallery-4.jpg",
    alt: { fr: "Rim Fethi — lifestyle cacatoès", en: "Rim Fethi — cockatoo lifestyle" },
    ratio: "portrait",
  },
  {
    src: "/gallery-5.jpg",
    alt: { fr: "Rim Fethi — Casa De Chicas", en: "Rim Fethi — Casa De Chicas" },
    ratio: "portrait",
  },
] as { src: string; alt: Loc; ratio: string }[];

export const musicTouch = [
  {
    video: "/music-2.mp4",
    poster: "/music-2.jpg",
    caption: {
      fr: "« Chansons lentes, lumière tamisée. »",
      en: "“Slow songs, low light.”",
    } as Loc,
  },
  {
    video: "/music-1.mp4",
    poster: "/music-1.jpg",
    caption: {
      fr: "« Un salon. Assez fort. »",
      en: "“Living room, loud enough.”",
    } as Loc,
  },
];
