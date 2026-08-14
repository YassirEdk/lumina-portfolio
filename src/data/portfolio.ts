import heroPortrait from "@/assets/hero-portrait.jpg";
import aboutPortrait from "@/assets/about-portrait.jpg";
import role1 from "@/assets/role-1.jpg";
import role2 from "@/assets/role-2.jpg";
import role3 from "@/assets/role-3.jpg";
import role4 from "@/assets/role-4.jpg";
import showreelStill from "@/assets/showreel.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import bts1 from "@/assets/bts-1.jpg";
import bts2 from "@/assets/bts-2.jpg";
import bts3 from "@/assets/bts-3.jpg";

export const actress = {
  firstName: "LINA",
  lastName: "EL AMRANI",
  fullName: "Lina El Amrani",
  tagline: "Actress · Performer · Storyteller",
  whisper: "Every story deserves a face.",
  age: "23",
  location: "Casablanca / Paris",
  heroImage: heroPortrait,
  aboutImage: aboutPortrait,
  bio: [
    "Lina works from instinct. Trained in physical theatre before the camera ever found her, she builds characters from breath, silence and the small gestures most people miss.",
    "From black-box stages in Casablanca to film sets in Paris, she is drawn to women who carry something unspoken.",
  ],
  languages: ["Arabic — native", "French — fluent", "English — fluent", "Darija — native"],
  specialties: ["Drama", "Physical theatre", "Improvisation", "Camera intimacy"],
  stats: [
    { num: 1, label: "Feature Film" },
    { num: 4, label: "Short Films" },
    { num: 3, label: "Theatre Productions" },
    { num: 8, label: "Years Performing" },
  ],
  skills: [
    "Acting",
    "Theatre",
    "Improvisation",
    "Dance",
    "Voice",
    "Camera Performance",
    "Modeling",
    "Languages",
  ],
  contact: {
    email: "hello@linaelamrani.com",
    instagram: "@lina.elamrani",
    phone: "+212 6 12 34 56 78",
    location: "Casablanca, Morocco",
  },
};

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
    id: "nour",
    character: "Nour",
    production: "The Longest Night",
    year: "2025",
    type: "Feature Film",
    description: "A nurse who walks the same corridor every night, waiting for someone who never arrives.",
    image: role1,
    span: "tall",
  },
  {
    id: "amina",
    character: "Amina",
    production: "Antigone, Reprise",
    year: "2024",
    type: "Theatre",
    description: "Ninety minutes alone on stage, one spotlight, no exit.",
    image: role2,
    span: "wide",
  },
  {
    id: "salma",
    character: "Salma",
    production: "Rue Sans Nom",
    year: "2024",
    type: "Short Film",
    description: "A girl crossing a city at night, deciding whether to go home.",
    image: role3,
    span: "tall",
  },
  {
    id: "the-witness",
    character: "The Witness",
    production: "Sable",
    year: "2023",
    type: "Short Film",
    description: "A wordless role told entirely through hands, dust and light.",
    image: role4,
    span: "wide",
  },
];

export const showreel = {
  still: showreelStill,
  runtime: "02:14",
  credit: "Directed by A. Bennani · Cinematography by M. Ferrand",
};

export const gallery = [
  { src: gallery1, alt: "Lina El Amrani in a black silk dress under studio shadow", ratio: "portrait" },
  { src: gallery2, alt: "Black and white beauty close-up of Lina El Amrani", ratio: "landscape" },
  { src: gallery3, alt: "Lina El Amrani standing in an empty theatre aisle", ratio: "portrait" },
  { src: gallery4, alt: "Lina El Amrani behind a sheer curtain", ratio: "portrait" },
  { src: gallery5, alt: "Editorial portrait of Lina El Amrani in low golden light", ratio: "landscape" },
];

export const behindTheScenes = [
  { src: bts1, alt: "On set between takes", caption: "Between takes — Rue Sans Nom" },
  { src: bts2, alt: "In the makeup chair", caption: "Call time 05:40" },
  { src: bts3, alt: "Reading the script in a rehearsal room", caption: "Rehearsal room, Casablanca" },
];