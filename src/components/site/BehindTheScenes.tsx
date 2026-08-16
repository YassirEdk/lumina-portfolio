import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { musicTouch } from "@/data/portfolio";
import { useLang } from "@/lib/i18n";
import { Reveal } from "./Reveal";

function fmt(t: number) {
  if (!isFinite(t) || t < 0) return "0:00";
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function BehindTheScenes() {
  const { t, pick } = useLang();
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const clip = musicTouch[index];
  const total = musicTouch.length;

  // Pause + reset whenever the active clip changes.
  useEffect(() => {
    setStarted(false);
    setPlaying(false);
    setTime(0);
    setDuration(0);
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  }, [index]);

  const start = () => {
    setStarted(true);
    setPlaying(true);
    requestAnimationFrame(() => videoRef.current?.play());
  };
  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };
  const goto = (i: number) => setIndex((i + total) % total);
  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v || !duration) return;
    const t = (Number(e.target.value) / 100) * duration;
    v.currentTime = t;
    setTime(t);
  };
  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };
  const fullscreen = () => {
    const el = wrapRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen?.();
  };
  const progress = duration > 0 && isFinite(duration) ? (time / duration) * 100 : 0;

  return (
    <section id="music" className="relative overflow-hidden border-y border-border bg-charcoal/40 py-24 md:py-32">
      <div className="mx-auto max-w-[100rem] px-6 md:px-12">
        <Reveal>
          <p className="eyebrow mb-4 text-champagne">{t("music.eyebrow")}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mb-12 font-display text-[clamp(2rem,6vw,4.5rem)] leading-none">
            {t("music.title")}
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative mx-auto w-full max-w-md">
            {/* Side arrows — outside the frame on desktop, on top on mobile */}
            <button
              type="button"
              onClick={() => goto(index - 1)}
              aria-label="Previous track"
              className="group/nav absolute left-2 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white backdrop-blur-sm transition-all duration-500 hover:border-champagne hover:bg-black/70 hover:text-champagne md:-left-16 md:h-12 md:w-12 md:border-border md:bg-transparent md:text-muted-foreground md:backdrop-blur-none"
            >
              <ChevronLeft
                size={18}
                strokeWidth={1.6}
                className="transition-transform duration-500 group-hover/nav:-translate-x-[2px]"
              />
            </button>
            <button
              type="button"
              onClick={() => goto(index + 1)}
              aria-label="Next track"
              className="group/nav absolute right-2 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/50 text-white backdrop-blur-sm transition-all duration-500 hover:border-champagne hover:bg-black/70 hover:text-champagne md:-right-16 md:h-12 md:w-12 md:border-border md:bg-transparent md:text-muted-foreground md:backdrop-blur-none"
            >
              <ChevronRight
                size={18}
                strokeWidth={1.6}
                className="transition-transform duration-500 group-hover/nav:translate-x-[2px]"
              />
            </button>

            {/* Track counter (top-left over the frame) */}
            <div className="pointer-events-none absolute left-4 top-4 z-30 flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.35em] text-white/70">
              <span className="font-display text-lg leading-none text-champagne">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="h-px w-6 bg-white/30" />
              <span>{String(total).padStart(2, "0")}</span>
            </div>

            {/* Playing pulse indicator */}
            {playing && (
              <div className="pointer-events-none absolute left-1/2 top-4 z-30 flex -translate-x-1/2 items-center gap-1">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="music-bar h-3 w-[3px] rounded-full bg-champagne"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            )}

            <div
              ref={wrapRef}
              className={`group relative aspect-[9/16] w-full overflow-hidden rounded-[2rem] bg-black transition-shadow duration-700 ${
                playing ? "shadow-[0_0_60px_-10px_rgba(231,215,177,0.4)]" : ""
              }`}
              style={{ boxShadow: playing ? undefined : "var(--shadow-frame)" }}
            >
              <AnimatePresence mode="wait">
                <motion.video
                  key={clip.video}
                  ref={videoRef}
                  src={clip.video}
                  poster={clip.poster}
                  playsInline
                  preload="metadata"
                  className="absolute inset-0 h-full w-full object-cover"
                  onClick={started ? toggle : undefined}
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                  onDurationChange={(e) => setDuration(e.currentTarget.duration)}
                  onTimeUpdate={(e) => {
                    setTime(e.currentTarget.currentTime);
                    const d = e.currentTarget.duration;
                    if (isFinite(d) && d > 0) setDuration(d);
                  }}
                  onEnded={() => {
                    setPlaying(false);
                    setStarted(false);
                    if (videoRef.current) videoRef.current.currentTime = 0;
                  }}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
              </AnimatePresence>

              {!started && (
                <button
                  type="button"
                  onClick={start}
                  aria-label="Play music"
                  className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-gradient-to-b from-background/30 via-background/50 to-background/70 transition-colors duration-500 hover:from-background/15 hover:to-background/55"
                >
                  <span
                    className="flex h-16 w-16 items-center justify-center rounded-full border border-champagne/60 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110 md:h-20 md:w-20"
                    style={{ boxShadow: "0 0 40px -8px var(--champagne)" }}
                  >
                    <Play
                      size={22}
                      strokeWidth={1.4}
                      className="ml-[2px] fill-champagne text-champagne"
                    />
                  </span>
                  <span className="eyebrow text-white/85">{t("music.play")}</span>
                </button>
              )}

              {started && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col gap-2 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-4 pt-14 opacity-90 transition-opacity duration-500 group-hover:opacity-100">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={0.1}
                    value={progress}
                    onChange={seek}
                    aria-label="Seek"
                    className="showreel-scrub pointer-events-auto h-1 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-champagne"
                    style={{
                      background: `linear-gradient(to right, var(--champagne) ${progress}%, rgba(255,255,255,0.18) ${progress}%)`,
                    }}
                  />
                  <div className="pointer-events-auto flex items-center justify-between gap-3 text-[0.65rem] uppercase tracking-[0.24em] text-white/85">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={toggle}
                        aria-label={playing ? "Pause" : "Play"}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-champagne hover:text-champagne"
                      >
                        {playing ? <Pause size={13} /> : <Play size={13} className="ml-[1px]" />}
                      </button>
                      <span className="tabular-nums text-white/75">
                        {fmt(time)} <span className="text-white/40">/ {fmt(duration)}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-label={muted ? "Unmute" : "Mute"}
                        className="text-white/70 transition-colors hover:text-champagne"
                      >
                        {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                      </button>
                      <button
                        type="button"
                        onClick={fullscreen}
                        aria-label="Fullscreen"
                        className="text-white/70 transition-colors hover:text-champagne"
                      >
                        <Maximize2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <span className="pointer-events-none absolute inset-3 z-10 rounded-[1.5rem] border border-border/50" />
            </div>

            {/* Dots + caption below */}
            <div className="mt-8 flex flex-col items-center gap-4">
              <div className="flex items-center gap-2">
                {musicTouch.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => goto(i)}
                    aria-label={`Track ${i + 1}`}
                    className={`h-[6px] rounded-full transition-all duration-500 ${
                      i === index ? "w-8 bg-champagne" : "w-2 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
              <p className="font-display text-center text-base italic text-white/70 md:text-lg">
                {pick(clip.caption)}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
