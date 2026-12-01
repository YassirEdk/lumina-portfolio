import { useEffect, useRef, useState } from "react";
import {
  ExternalLink,
  Play,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  Eye,
} from "lucide-react";

function fmt(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  return String(n);
}
import { collaborations, actress, type Collaboration } from "@/data/portfolio";
import { useLang } from "@/lib/i18n";
import { Reveal, SectionHeading } from "./Reveal";

function Tile({ c, index }: { c: Collaboration; index: number }) {
  const { t, pick } = useLang();
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mobilePlaying, setMobilePlaying] = useState(false);
  const hasVideo = Boolean(c.video);
  // Tiles with linkDisabled keep their link in the data but do not redirect.
  const link = c.linkDisabled ? undefined : c.link;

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
      href={link}
      target={link ? "_blank" : undefined}
      rel={link ? "noreferrer" : undefined}
      onMouseEnter={hasVideo ? enter : undefined}
      onMouseLeave={hasVideo ? leave : undefined}
      className={`group relative block aspect-square overflow-hidden bg-charcoal ${
        link ? "" : "cursor-default"
      }`}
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
        {link && (
          <span className="hidden items-center gap-1 rounded-full border border-champagne/60 bg-black/60 px-2 py-[3px] text-[0.55rem] uppercase tracking-[0.24em] text-champagne backdrop-blur-sm opacity-100 transition-opacity duration-500 sm:flex md:opacity-0 md:group-hover:opacity-100">
            <ExternalLink size={9} strokeWidth={2} /> {c.video ? t("collab.openReel") : t("collab.openPost")}
          </span>
        )}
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

      {/* Instagram-style bottom card — always visible */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col gap-2 bg-gradient-to-t from-black/95 via-black/70 to-transparent p-2.5 pt-8 transition-opacity duration-500 sm:gap-3 sm:p-3 sm:pt-12 md:pt-16 md:group-hover:opacity-0">
        <div className="flex flex-col gap-0.5 sm:gap-1">
          <span className="font-display text-sm leading-tight text-white sm:text-xl">
            {c.brand}
          </span>
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="text-[0.55rem] uppercase tracking-[0.25em] text-champagne sm:text-[0.65rem] sm:tracking-[0.3em]">
              {pick(c.category)}
            </span>
            {c.handle && (
              <span className="hidden text-[0.72rem] text-white/80 sm:inline">{c.handle}</span>
            )}
          </div>
        </div>
        {typeof c.likes === "number" && (
          <div className="flex flex-col gap-1 border-t border-white/10 pt-1.5 sm:gap-1.5 sm:pt-2">
            <div className="hidden items-center justify-between sm:flex">
              <div className="flex items-center gap-3.5">
                <Heart
                  size={22}
                  strokeWidth={2}
                  className="fill-[#ff3040] text-[#ff3040] drop-shadow-[0_2px_6px_rgba(255,48,64,0.6)]"
                />
                <MessageCircle size={22} strokeWidth={2} className="text-white" />
                <Send size={21} strokeWidth={2} className="-rotate-12 text-white" />
              </div>
              <Bookmark size={22} strokeWidth={2} className="text-white" />
            </div>
            <div className="flex items-baseline gap-1.5 text-white sm:gap-2">
              <Heart
                size={12}
                strokeWidth={0}
                className="fill-[#ff3040] drop-shadow-[0_1px_3px_rgba(255,48,64,0.6)] sm:hidden"
              />
              <span className="text-xs font-bold tabular-nums sm:text-lg">
                {fmt(c.likes)}
              </span>
              <span className="text-[0.7rem] font-semibold text-white/90 sm:text-sm">likes</span>
              {typeof c.comments === "number" && c.comments > 0 && (
                <span className="flex items-baseline gap-1 text-white/85 sm:gap-1.5">
                  <span className="text-white/50">·</span>
                  <MessageCircle
                    size={11}
                    strokeWidth={2.2}
                    className="translate-y-[1px] text-white/85 sm:hidden"
                  />
                  <span className="text-xs font-bold tabular-nums text-white sm:text-lg">
                    {fmt(c.comments)}
                  </span>
                  <span className="text-[0.7rem] font-semibold text-white/90 sm:text-sm">
                    comments
                  </span>
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {typeof c.views === "number" ? (
        <div className="pointer-events-none absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/65 px-2.5 py-1 text-sm font-bold tabular-nums text-white shadow-[0_4px_14px_rgba(0,0,0,0.4)] backdrop-blur-md">
          <Eye size={14} strokeWidth={2.4} className="text-white" />
          {fmt(c.views)}
        </div>
      ) : (
        <div className="pointer-events-none absolute left-3 top-3 text-[0.55rem] uppercase tracking-[0.3em] text-white/70 mix-blend-difference">
          {String(index + 1).padStart(2, "0")}
        </div>
      )}
    </a>
  );
}

export function Collaborations() {
  const { t } = useLang();
  return (
    <section
      id="collaborations"
      className="relative mx-auto max-w-[100rem] px-4 py-16 sm:px-6 sm:py-28 md:px-12 md:py-40"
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

      <div className="mt-10 grid grid-cols-2 gap-2 sm:mt-16 sm:gap-3 md:grid-cols-3">
        {collaborations.map((c, i) => (
          <Reveal key={c.id} delay={(i % 3) * 0.06}>
            <Tile c={c} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
