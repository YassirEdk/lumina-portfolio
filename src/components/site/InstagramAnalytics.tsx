import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Instagram, TrendingUp, Eye, Users, Sparkles, ShieldCheck, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { useLang } from "@/lib/i18n";
import { actress } from "@/data/portfolio";
import insights1 from "@/assets/insights-1.jpeg";
import insights2 from "@/assets/insights-2.jpeg";
import insights3 from "@/assets/insights-3.jpeg";
import insights4 from "@/assets/insights-4.jpeg";
import insights5 from "@/assets/insights-5.jpeg";

const proofShots = [insights1, insights2, insights3, insights4, insights5];

const cities = [
  { name: "Marrakech", value: 59.9 },
  { name: "Casablanca", value: 45.2 },
  { name: "Rabat", value: 42.5 },
  { name: "Salé", value: 4.2 },
  { name: "Fès", value: 3.9 },
];

const countries = [
  { name: { en: "Morocco", fr: "Maroc" }, value: 84.8 },
  { name: { en: "France", fr: "France" }, value: 71.3 },
  { name: { en: "Dubai", fr: "Dubai" }, value: 63.9 },
  { name: { en: "Spain", fr: "Espagne" }, value: 50.2 },
  { name: { en: "Thailand", fr: "Thaïlande" }, value: 40.2 },
];

const ages = [
  { label: "13–17", value: 1.2 },
  { label: "18–24", value: 21.0 },
  { label: "25–34", value: 57.8 },
  { label: "35–44", value: 15.3 },
  { label: "45–54", value: 3.0 },
  { label: "55–64", value: 0.9 },
  { label: "65+", value: 0.8 },
];

const hours = [
  { h: "0h", v: 78 },
  { h: "3h", v: 28 },
  { h: "6h", v: 18 },
  { h: "9h", v: 46 },
  { h: "12h", v: 82 },
  { h: "15h", v: 86 },
  { h: "18h", v: 92 },
  { h: "21h", v: 100 },
];

const stats = [
  { icon: Eye, label: "Weekly views", value: "1.6M+", delta: "+18%" },
  { icon: Users, label: "Story reach", value: "70K", delta: "+9%" },
  { icon: TrendingUp, label: "Top post", value: "201K", delta: "peak" },
  { icon: Instagram, label: "Core audience", value: "25–34", suffix: "yrs", delta: "57.8%" },
];

function WaveBackdrop() {
  const reduce = useReducedMotion();
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-24 h-[280px] overflow-hidden md:top-32"
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%)",
      }}
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.14]"
        viewBox="0 0 1200 400"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="wave-grad" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#e879f9" stopOpacity="0" />
            <stop offset="50%" stopColor="#e879f9" stopOpacity="1" />
            <stop offset="100%" stopColor="#f0abfc" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="wave-line" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#fce7f3" stopOpacity="0" />
            <stop offset="50%" stopColor="#f5d0fe" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#fce7f3" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1, 2].map((i) => (
          <motion.path
            key={i}
            d="M0,200 C200,120 400,280 600,200 C800,120 1000,280 1200,200 L1200,400 L0,400 Z"
            fill="url(#wave-grad)"
            initial={{ x: 0 }}
            animate={reduce ? {} : { x: [-40, 40, -40] }}
            transition={{
              duration: 9 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.6,
            }}
            style={{ opacity: 0.35 - i * 0.08, transform: `translateY(${i * 18}px)` }}
          />
        ))}
        <motion.path
          d="M0,200 C200,120 400,280 600,200 C800,120 1000,280 1200,200"
          stroke="url(#wave-line)"
          strokeWidth="1.2"
          fill="none"
          initial={{ x: 0 }}
          animate={reduce ? {} : { x: [-30, 30, -30] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}

function Bar({
  value,
  max = 100,
  delay = 0,
  leader = false,
}: {
  value: number;
  max?: number;
  delay?: number;
  leader?: boolean;
}) {
  const pct = Math.max(2, (value / max) * 100);
  return (
    <div
      className={`relative w-full overflow-hidden rounded-full bg-white/[0.06] ${
        leader ? "h-[8px]" : "h-[6px]"
      }`}
    >
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${pct}%` }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 1.6, delay, ease: [0.16, 1, 0.3, 1] }}
        className={`relative h-full rounded-full bg-gradient-to-r ${
          leader
            ? "from-fuchsia-400 via-pink-300 to-fuchsia-200 shadow-[0_0_14px_rgba(232,121,249,0.55)]"
            : "from-fuchsia-500 via-pink-400 to-fuchsia-300"
        }`}
      >
        <motion.span
          className="absolute inset-y-0 right-0 w-10 rounded-full bg-white/40 blur-md"
          animate={{ opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay }}
        />
      </motion.div>
    </div>
  );
}

function HoursWave() {
  const reduce = useReducedMotion();
  const peakIdx = hours.reduce(
    (best, cur, i, arr) => (cur.v > (arr[best]?.v ?? 0) ? i : best),
    0,
  );
  return (
    <div className="relative flex min-h-[11rem] flex-1 items-stretch justify-between gap-1 sm:min-h-[13rem] sm:gap-3">
      {hours.map((h, i) => {
        const isPeak = i === peakIdx;
        return (
          <div
            key={h.h}
            className="flex flex-1 flex-col items-center justify-end gap-2"
          >
            <div className="relative flex w-full flex-1 items-end justify-center">
              {isPeak && (
                <motion.span
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ delay: 0.9, duration: 0.8 }}
                  className="absolute -top-1 z-10 rounded-full border border-fuchsia-300/60 bg-black/70 px-2 py-[2px] text-[0.55rem] uppercase tracking-[0.25em] text-fuchsia-200 backdrop-blur-sm"
                >
                  peak
                </motion.span>
              )}
              <motion.div
                initial={{ scaleY: 0, opacity: 0 }}
                whileInView={{ scaleY: h.v / 100, opacity: 1 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: 1.2,
                  delay: 0.05 * i,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformOrigin: "bottom", height: "100%" }}
                className={`relative w-full min-w-[10px] max-w-[42px] rounded-t-md bg-gradient-to-t ${
                  isPeak
                    ? "from-fuchsia-500 via-fuchsia-300 to-white shadow-[0_-6px_24px_rgba(232,121,249,0.5)]"
                    : "from-fuchsia-600/80 via-fuchsia-400 to-pink-200"
                }`}
              >
                <motion.span
                  aria-hidden
                  className="absolute inset-x-0 -top-1 mx-auto h-2 rounded-full bg-white/70 blur-[6px]"
                  animate={
                    reduce ? {} : { opacity: [0.15, 0.55, 0.15], scaleX: [0.6, 1, 0.6] }
                  }
                  transition={{
                    duration: 2.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.2 * i,
                  }}
                />
              </motion.div>
            </div>
            <span
              className={`text-[0.6rem] uppercase tracking-[0.2em] sm:text-[0.72rem] sm:tracking-[0.25em] ${
                isPeak ? "text-fuchsia-200" : "text-white/85"
              }`}
            >
              {h.h}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function Panel({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`group/panel relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.03] via-white/[0.015] to-transparent p-5 backdrop-blur-sm transition-colors duration-500 hover:border-fuchsia-400/25 sm:p-6 md:p-8 ${className}`}
    >
      {/* corner accents */}
      <span className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-champagne/30" />
      <span className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-champagne/30" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-champagne/30" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-champagne/30" />

      {/* hover glow */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/panel:opacity-100 bg-[radial-gradient(circle_at_50%_0%,rgba(232,121,249,0.12),transparent_70%)]" />

      <div className="relative mb-5 flex items-center gap-3 sm:mb-6">
        <span className="h-px w-6 bg-champagne/70" />
        <span className="text-[0.65rem] uppercase tracking-[0.3em] text-champagne sm:text-[0.72rem] sm:tracking-[0.35em]">
          {title}
        </span>
      </div>
      <div className="relative flex flex-1 flex-col">{children}</div>
    </div>
  );
}

export function InstagramAnalytics() {
  const { lang } = useLang();
  const [geoTab, setGeoTab] = useState<"countries" | "cities">("cities");
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight")
        setLightbox((i) => (i === null ? null : (i + 1) % proofShots.length));
      if (e.key === "ArrowLeft")
        setLightbox((i) =>
          i === null ? null : (i - 1 + proofShots.length) % proofShots.length,
        );
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [lightbox]);
  const T = {
    en: {
      index: "LIVE",
      kicker: "Statistics",
      title: "The signal, in numbers.",
      description:
        "Live audience snapshot from Instagram — where the reach lands, who's watching, and when they show up.",
      cities: "Top locations",
      countries: "Countries",
      citiesTab: "Cities",
      ages: "Age range",
      hours: "When followers are active",
      note: "Rolling 7-day window · Instagram insights",
      leader: "top",
      proofKicker: "Proof",
      proofTitle: "Straight from Instagram Insights.",
      proofDescription:
        "Raw screenshots pulled from the Instagram Insights dashboard — tap any card to view full-size.",
      proofBadge: "Verified source",
      proofTap: "Tap to enlarge",
    },
    fr: {
      index: "LIVE",
      kicker: "Statistiques",
      title: "Le signal, en chiffres.",
      description:
        "Instantané d'audience Instagram — où la portée atterrit, qui regarde, et à quelle heure.",
      cities: "Lieux principaux",
      countries: "Pays",
      citiesTab: "Villes",
      ages: "Tranche d'âge",
      hours: "Heures d'activité",
      note: "Fenêtre glissante 7 jours · Statistiques Instagram",
      leader: "top",
      proofKicker: "Preuve",
      proofTitle: "Directement depuis Instagram.",
      proofDescription:
        "Captures brutes du tableau de bord Instagram Insights — touchez une vignette pour l'agrandir.",
      proofBadge: "Source vérifiée",
      proofTap: "Toucher pour agrandir",
    },
  }[lang === "fr" ? "fr" : "en"];

  const igHandle = actress.contact.instagram.replace("@", "");
  const geoList =
    geoTab === "countries"
      ? countries.map((c) => ({ name: c.name[lang === "fr" ? "fr" : "en"], value: c.value }))
      : cities;
  const geoMax = geoTab === "countries" ? 90 : 65;
  const topGeoIdx = geoList.reduce(
    (b, c, i, a) => (c.value > (a[b]?.value ?? 0) ? i : b),
    0,
  );
  const topAgeIdx = ages.reduce(
    (b, a, i, arr) => (a.value > (arr[b]?.value ?? 0) ? i : b),
    0,
  );

  return (
    <section
      id="analytics"
      className="relative mx-auto max-w-[100rem] px-4 py-14 sm:px-6 sm:py-20 md:px-12 md:py-24"
    >
      <WaveBackdrop />

      <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
        <SectionHeading index={T.index} kicker={T.kicker} title={T.title} />
        <Reveal delay={0.1}>
          <a
            href={`https://instagram.com/${igHandle}`}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.3em] text-white/70 transition-colors hover:text-fuchsia-300 sm:text-xs"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-fuchsia-400/70" />
              <span className="relative m-auto h-2 w-2 rounded-full bg-fuchsia-400" />
            </span>
            <span className="h-px w-10 bg-white/30 transition-all duration-500 group-hover:w-16 group-hover:bg-fuchsia-400" />
            {actress.contact.instagram}
          </a>
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <p className="relative mt-6 max-w-2xl text-sm leading-relaxed text-white/60 sm:mt-8 md:text-base">
          {T.description}
        </p>
      </Reveal>

      {/* KPI tiles */}
      <div className="relative mt-10 grid grid-cols-2 gap-2.5 sm:mt-14 sm:gap-3 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={0.05 * i}>
            <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.03] via-white/[0.015] to-transparent p-4 transition-colors duration-500 hover:border-fuchsia-400/30 sm:p-5 md:p-6">
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_50%_0%,rgba(232,121,249,0.15),transparent_70%)]" />
              <div className="relative flex items-center justify-between gap-2">
                <s.icon size={16} className="shrink-0 text-fuchsia-300/80" strokeWidth={1.5} />
                <span className="flex items-center gap-1.5 sm:gap-2">
                  {s.delta && (
                    <span className="rounded-full border border-fuchsia-400/25 bg-fuchsia-400/[0.06] px-1.5 py-[2px] text-[0.5rem] uppercase tracking-[0.2em] text-fuchsia-200 sm:px-2 sm:text-[0.55rem] sm:tracking-[0.25em]">
                      {s.delta}
                    </span>
                  )}
                  <motion.span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-400"
                    animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.4, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  />
                </span>
              </div>
              <div className="relative mt-5 flex items-baseline gap-1.5 font-display leading-none text-white sm:mt-6 sm:gap-2">
                <span className="text-3xl tabular-nums sm:text-4xl md:text-5xl">{s.value}</span>
                {s.suffix && (
                  <span className="text-[0.65rem] uppercase tracking-[0.25em] text-white/70 sm:text-[0.72rem] sm:tracking-[0.3em]">
                    {s.suffix}
                  </span>
                )}
              </div>
              <div className="relative mt-2.5 text-[0.65rem] uppercase tracking-[0.25em] text-champagne sm:mt-3 sm:text-[0.72rem] sm:tracking-[0.3em]">
                {s.label}
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-fuchsia-400/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>
          </Reveal>
        ))}
      </div>

      {/* Panels */}
      <div className="relative mt-3 grid gap-2.5 sm:gap-3 lg:grid-cols-3">
        <Reveal className="h-full lg:col-span-1">
          <Panel title={T.cities}>
            <div className="mb-5 flex items-center gap-1 self-start rounded-full border border-white/10 bg-black/40 p-0.5">
              {(["cities", "countries"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setGeoTab(tab)}
                  className={`pointer-events-auto rounded-full px-3 py-1 text-[0.65rem] uppercase tracking-[0.25em] transition-colors ${
                    geoTab === tab
                      ? "bg-white/90 text-black"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {tab === "countries" ? T.countries : T.citiesTab}
                </button>
              ))}
            </div>
            <ul className="flex flex-1 flex-col justify-between gap-5">
              {geoList.map((c, i) => {
                const top = i === topGeoIdx;
                return (
                  <li key={c.name} className="flex flex-col gap-2">
                    <div className="flex items-baseline justify-between">
                      <span className="flex items-center gap-2">
                        <span
                          className={`text-[0.95rem] ${
                            top ? "text-white" : "text-white/90"
                          }`}
                        >
                          {c.name}
                        </span>
                        {top && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-fuchsia-400/30 bg-fuchsia-400/[0.06] px-1.5 py-[1px] text-[0.5rem] uppercase tracking-[0.25em] text-fuchsia-200">
                            <Sparkles size={7} strokeWidth={2} />
                            {T.leader}
                          </span>
                        )}
                      </span>
                      <span className="font-display text-lg tabular-nums text-champagne">
                        {c.value.toFixed(1)}%
                      </span>
                    </div>
                    <Bar value={c.value} max={geoMax} delay={0.08 * i} leader={top} />
                  </li>
                );
              })}
            </ul>
          </Panel>
        </Reveal>

        <Reveal className="h-full lg:col-span-1" delay={0.08}>
          <Panel title={T.ages}>
            <ul className="flex flex-1 flex-col justify-between gap-4">
              {ages.map((a, i) => {
                const top = i === topAgeIdx;
                return (
                  <li key={a.label} className="flex flex-col gap-2">
                    <div className="flex items-baseline justify-between">
                      <span className="flex items-center gap-2">
                        <span
                          className={`text-[0.95rem] ${
                            top ? "text-white" : "text-white/90"
                          }`}
                        >
                          {a.label}
                        </span>
                        {top && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-fuchsia-400/30 bg-fuchsia-400/[0.06] px-1.5 py-[1px] text-[0.5rem] uppercase tracking-[0.25em] text-fuchsia-200">
                            <Sparkles size={7} strokeWidth={2} />
                            {T.leader}
                          </span>
                        )}
                      </span>
                      <span className="font-display text-lg tabular-nums text-champagne">
                        {a.value.toFixed(1)}%
                      </span>
                    </div>
                    <Bar value={a.value} max={60} delay={0.08 * i} leader={top} />
                  </li>
                );
              })}
            </ul>
          </Panel>
        </Reveal>

        <Reveal className="h-full lg:col-span-1" delay={0.16}>
          <Panel title={T.hours}>
            <HoursWave />
            <div className="mt-6 text-[0.6rem] uppercase tracking-[0.3em] text-white/40">
              {T.note}
            </div>
          </Panel>
        </Reveal>
      </div>

      {/* Proof gallery — raw Instagram Insights screenshots */}
      <div className="relative mt-20 sm:mt-24">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-3">
              <span className="flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.35em] text-champagne">
                <span className="h-px w-6 bg-champagne/70" />
                {T.proofKicker}
              </span>
              <h3 className="max-w-xl font-display text-2xl leading-tight text-white sm:text-3xl md:text-4xl">
                {T.proofTitle}
              </h3>
              <p className="max-w-xl text-sm leading-relaxed text-white/60">
                {T.proofDescription}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-fuchsia-400/25 bg-fuchsia-400/[0.06] px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.3em] text-fuchsia-200 sm:self-auto">
              <ShieldCheck size={12} strokeWidth={2} />
              {T.proofBadge}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {proofShots.map((src, i) => (
              <li key={src}>
                <button
                  type="button"
                  onClick={() => setLightbox(i)}
                  className="group relative flex aspect-[9/19.5] w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black transition-all duration-500 hover:border-fuchsia-400/40 hover:shadow-[0_20px_60px_-20px_rgba(232,121,249,0.45)] sm:aspect-[9/16]"
                >
                  <img
                    src={src}
                    alt={`Instagram Insights ${i + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] sm:object-contain"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 opacity-80 transition-opacity duration-500 group-hover:opacity-40" />
                  <span className="pointer-events-none absolute left-2 top-2 flex items-center gap-1 rounded-full border border-white/20 bg-black/60 px-1.5 py-[2px] text-[0.5rem] uppercase tracking-[0.25em] text-white/80 backdrop-blur-sm">
                    <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className="hidden sm:inline">· ig</span>
                  </span>
                  <span className="pointer-events-none absolute inset-x-2 bottom-2 text-center text-[0.55rem] uppercase tracking-[0.25em] text-white/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    {T.proofTap}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {lightbox !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md sm:p-8"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/60 p-2 text-white/80 transition-colors hover:border-fuchsia-400/50 hover:text-fuchsia-200 sm:right-6 sm:top-6"
              aria-label="Close"
            >
              <X size={18} strokeWidth={2} />
            </button>
            <div
              className="relative flex w-full items-center justify-center gap-2 sm:gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() =>
                  setLightbox(
                    (i) => (i === null ? null : (i - 1 + proofShots.length) % proofShots.length),
                  )
                }
                className="absolute left-2 bottom-4 z-10 shrink-0 rounded-full border border-white/20 bg-black/60 p-2 text-white/80 backdrop-blur-sm transition-colors hover:border-fuchsia-400/50 hover:text-fuchsia-200 sm:static sm:p-3"
                aria-label="Previous"
              >
                <ChevronLeft size={22} strokeWidth={2} />
              </button>
              <motion.img
                key={lightbox}
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                src={proofShots[lightbox]}
                alt={`Instagram Insights ${lightbox + 1}`}
                className="max-h-[85vh] max-w-full rounded-2xl border border-white/10 object-contain shadow-[0_30px_80px_-20px_rgba(232,121,249,0.35)] sm:flex-1"
              />
              <button
                type="button"
                onClick={() =>
                  setLightbox((i) => (i === null ? null : (i + 1) % proofShots.length))
                }
                className="absolute right-2 bottom-4 z-10 shrink-0 rounded-full border border-white/20 bg-black/60 p-2 text-white/80 backdrop-blur-sm transition-colors hover:border-fuchsia-400/50 hover:text-fuchsia-200 sm:static sm:p-3"
                aria-label="Next"
              >
                <ChevronRight size={22} strokeWidth={2} />
              </button>
            </div>
            <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/70 px-3 py-1 text-[0.6rem] uppercase tracking-[0.3em] text-white/70">
              {lightbox + 1} / {proofShots.length}
            </div>
          </motion.div>,
          document.body,
        )}
    </section>
  );
}
