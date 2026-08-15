import { motion, useReducedMotion } from "motion/react";
import { Instagram, TrendingUp, Eye, Users, Sparkles } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { useLang } from "@/lib/i18n";
import { actress } from "@/data/portfolio";

const cities = [
  { name: "Marrakech", value: 59.9 },
  { name: "Casablanca", value: 45.2 },
  { name: "Rabat", value: 42.5 },
  { name: "Salé", value: 4.2 },
  { name: "Fès", value: 3.9 },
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
    <div className="relative flex min-h-[13rem] flex-1 items-stretch justify-between gap-1.5 sm:gap-3">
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
              className={`text-[0.72rem] uppercase tracking-[0.25em] ${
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
      className={`group/panel relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.03] via-white/[0.015] to-transparent p-6 backdrop-blur-sm transition-colors duration-500 hover:border-fuchsia-400/25 md:p-8 ${className}`}
    >
      {/* corner accents */}
      <span className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-champagne/30" />
      <span className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-champagne/30" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-champagne/30" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-champagne/30" />

      {/* hover glow */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/panel:opacity-100 bg-[radial-gradient(circle_at_50%_0%,rgba(232,121,249,0.12),transparent_70%)]" />

      <div className="relative mb-6 flex items-center gap-3">
        <span className="h-px w-6 bg-champagne/70" />
        <span className="text-[0.72rem] uppercase tracking-[0.35em] text-champagne">
          {title}
        </span>
      </div>
      <div className="relative flex flex-1 flex-col">{children}</div>
    </div>
  );
}

export function InstagramAnalytics() {
  const { lang } = useLang();
  const T = {
    en: {
      index: "LIVE",
      kicker: "Reach & audience",
      title: "The signal, in numbers.",
      description:
        "Live audience snapshot from Instagram — where the reach lands, who's watching, and when they show up.",
      cities: "Top cities",
      ages: "Age range",
      hours: "When followers are active",
      note: "Rolling 7-day window · Instagram insights",
      leader: "top",
    },
    fr: {
      index: "LIVE",
      kicker: "Portée & audience",
      title: "Le signal, en chiffres.",
      description:
        "Instantané d'audience Instagram — où la portée atterrit, qui regarde, et à quelle heure.",
      cities: "Villes principales",
      ages: "Tranche d'âge",
      hours: "Heures d'activité",
      note: "Fenêtre glissante 7 jours · Statistiques Instagram",
      leader: "top",
    },
  }[lang === "fr" ? "fr" : "en"];

  const igHandle = actress.contact.instagram.replace("@", "");
  const topCityIdx = cities.reduce(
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
      className="relative mx-auto max-w-[100rem] px-6 py-20 md:px-12 md:py-24"
    >
      <WaveBackdrop />

      <div className="relative flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <SectionHeading index={T.index} kicker={T.kicker} title={T.title} />
        <Reveal delay={0.1}>
          <a
            href={`https://instagram.com/${igHandle}`}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/70 transition-colors hover:text-fuchsia-300"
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
        <p className="relative mt-8 max-w-2xl text-sm leading-relaxed text-white/60 md:text-base">
          {T.description}
        </p>
      </Reveal>

      {/* KPI tiles */}
      <div className="relative mt-14 grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={0.05 * i}>
            <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.03] via-white/[0.015] to-transparent p-5 transition-colors duration-500 hover:border-fuchsia-400/30 md:p-6">
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_50%_0%,rgba(232,121,249,0.15),transparent_70%)]" />
              <div className="relative flex items-center justify-between">
                <s.icon size={16} className="text-fuchsia-300/80" strokeWidth={1.5} />
                <span className="flex items-center gap-2">
                  {s.delta && (
                    <span className="rounded-full border border-fuchsia-400/25 bg-fuchsia-400/[0.06] px-2 py-[2px] text-[0.55rem] uppercase tracking-[0.25em] text-fuchsia-200">
                      {s.delta}
                    </span>
                  )}
                  <motion.span
                    className="h-1.5 w-1.5 rounded-full bg-fuchsia-400"
                    animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.4, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  />
                </span>
              </div>
              <div className="relative mt-6 flex items-baseline gap-2 font-display leading-none text-white">
                <span className="text-4xl tabular-nums md:text-5xl">{s.value}</span>
                {s.suffix && (
                  <span className="text-[0.72rem] uppercase tracking-[0.3em] text-white/70">
                    {s.suffix}
                  </span>
                )}
              </div>
              <div className="relative mt-3 text-[0.72rem] uppercase tracking-[0.3em] text-champagne">
                {s.label}
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-fuchsia-400/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>
          </Reveal>
        ))}
      </div>

      {/* Panels */}
      <div className="relative mt-3 grid gap-3 lg:grid-cols-3">
        <Reveal className="h-full lg:col-span-1">
          <Panel title={T.cities}>
            <ul className="flex flex-1 flex-col justify-between gap-5">
              {cities.map((c, i) => {
                const top = i === topCityIdx;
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
                    <Bar value={c.value} max={65} delay={0.08 * i} leader={top} />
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
    </section>
  );
}
