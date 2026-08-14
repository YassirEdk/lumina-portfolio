import { useEffect, useRef, useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import { collaborations, actress, type Collaboration } from "@/data/portfolio";
import { useLang } from "@/lib/i18n";
import { Reveal, SectionHeading } from "./Reveal";

function Tile({ c, index }: { c: Collaboration; index: number }) {
  const { t, pick } = useLang();
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mobilePlaying, setMobilePlaying] = useState(false);
  const hasVideo = Boolean(c.video);

  // Mobile: autoplay reels when in viewport (muted, loop, playsInline)
  useEffect(() => {
    if (!hasVideo) return;
    const el = anchorRef.current;
    const v = videoRef.current;
    if (!el || !v) return;
    const isTouch = window.matchMedia("(hover: none)").matches;
    if (!isTouch) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
          v.play().catch(() => {});
          setMobilePlaying(true);
        } else {
          v.pause();
          setMobilePlaying(false);
        }
      },
      { threshold: [0, 0.5, 1] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasVideo]);

  const enter = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
  };
  const leave = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
  };

  return (
    <a
      ref={anchorRef}
      href={
        c.link ??
        `https://instagram.com/${(c.handle ?? actress.contact.instagram).replace("@", "")}`
      }
      target="_blank"
      rel="noreferrer"
      onMouseEnter={hasVideo ? enter : undefined}
      onMouseLeave={hasVideo ? leave : undefined}
      className="group relative block aspect-square overflow-hidden bg-charcoal"
    >
      <img
        src={c.image}
        alt={c.brand}
        loading="lazy"
        className={`h-full w-full object-cover transition-all duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08] ${
          hasVideo ? `md:group-hover:opacity-0 ${mobilePlaying ? "opacity-0" : ""}` : ""
        }`}
      />

      {hasVideo && (
        <video
          ref={videoRef}
          src={c.video}
          poster={c.image}
          muted
          loop
          playsInline
          preload="metadata"
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500 md:group-hover:opacity-100 ${
            mobilePlaying ? "opacity-100" : "opacity-0 md:opacity-0"
          }`}
        />
      )}

      {/* Top-right badges */}
      <div className="pointer-events-none absolute right-3 top-3 z-10 flex flex-col items-end gap-2">
        {hasVideo && (
          <span className="tile-badge-pulse flex items-center gap-1 rounded-full border border-white/40 bg-black/50 px-2 py-[3px] text-[0.55rem] uppercase tracking-[0.24em] text-white/90 backdrop-blur-sm">
            <Play size={9} strokeWidth={2} className="fill-white" /> {t("collab.reel")}
          </span>
        )}
        <span className="flex items-center gap-1 rounded-full border border-champagne/60 bg-black/60 px-2 py-[3px] text-[0.55rem] uppercase tracking-[0.24em] text-champagne backdrop-blur-sm opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100">
          <ExternalLink size={9} strokeWidth={2} /> {c.video ? t("collab.openReel") : t("collab.openPost")}
        </span>
      </div>

      {/* Desktop hover overlay */}
      <div className="pointer-events-none absolute inset-0 hidden bg-black/0 transition-colors duration-500 md:block md:group-hover:bg-black/45" />
      <div className="pointer-events-none absolute inset-0 hidden flex-col items-center justify-center gap-2 p-6 text-center opacity-0 transition-opacity duration-500 md:flex md:group-hover:opacity-100">
        <span className="text-[0.6rem] uppercase tracking-[0.35em] text-champagne">
          {pick(c.category)}
        </span>
        <span className="font-display text-lg leading-tight text-white md:text-2xl">
          {c.brand}
        </span>
        <span className="mt-2 h-px w-8 bg-champagne/70" />
        <span className="text-[0.65rem] uppercase tracking-[0.3em] text-white/80">
          {c.handle ?? "View on Instagram"}
        </span>
      </div>

      {/* Always-visible caption (mainly for mobile — fades out on desktop hover) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-gradient-to-t from-black/85 via-black/55 to-transparent p-3 pt-10 transition-opacity duration-500 md:pt-14 md:group-hover:opacity-0">
        <span className="text-[0.55rem] uppercase tracking-[0.3em] text-champagne">
          {pick(c.category)}
        </span>
        <span className="font-display text-sm leading-tight text-white sm:text-base">
          {c.brand}
        </span>
        {c.handle && (
          <span className="text-[0.55rem] uppercase tracking-[0.25em] text-white/70">
            {c.handle}
          </span>
        )}
      </div>

      <div className="pointer-events-none absolute left-3 top-3 text-[0.55rem] uppercase tracking-[0.3em] text-white/70 mix-blend-difference">
        {String(index + 1).padStart(2, "0")}
      </div>
    </a>
  );
}

export function Collaborations() {
  const { t } = useLang();
  return (
    <section
      id="collaborations"
      className="relative mx-auto max-w-[100rem] px-6 py-28 md:px-12 md:py-40"
    >
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          index={t("collab.index")}
          kicker={t("collab.kicker")}
          title={t("collab.title")}
        />
        <Reveal delay={0.1}>
          <a
            href={`https://instagram.com/${actress.contact.instagram.replace("@", "")}`}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/70 transition-colors hover:text-champagne"
          >
            <span className="h-px w-10 bg-white/30 transition-all duration-500 group-hover:w-16 group-hover:bg-champagne" />
            {actress.contact.instagram}
          </a>
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-white/60 md:text-base">
          {t("collab.description")}
        </p>
      </Reveal>

      <div className="mt-16 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3">
        {collaborations.map((c, i) => (
          <Reveal key={c.id} delay={(i % 3) * 0.06}>
            <Tile c={c} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
