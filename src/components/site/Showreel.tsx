import { useRef, useState } from "react";
import { Pause, Play, RotateCcw, Volume2, VolumeX, Maximize2 } from "lucide-react";
import { showreel } from "@/data/portfolio";
import { useLang } from "@/lib/i18n";
import { Reveal, SectionHeading } from "./Reveal";

function fmt(t: number) {
  if (!isFinite(t)) return "00:00";
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function Showreel() {
  const { t, pick } = useLang();
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const start = () => {
    const v = videoRef.current;
    if (v) v.currentTime = 0;
    setEnded(false);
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
    const v = videoRef.current;
    if (!el || !v) return;
    const doc = document as Document & {
      webkitFullscreenElement?: Element;
      webkitExitFullscreen?: () => Promise<void>;
    };
    if (document.fullscreenElement || doc.webkitFullscreenElement) {
      if (document.exitFullscreen) document.exitFullscreen();
      else doc.webkitExitFullscreen?.();
      return;
    }
    const vAny = v as HTMLVideoElement & {
      webkitEnterFullscreen?: () => void;
      webkitRequestFullscreen?: () => Promise<void>;
    };
    if (vAny.webkitEnterFullscreen) {
      vAny.webkitEnterFullscreen();
      return;
    }
    const elAny = el as HTMLDivElement & {
      webkitRequestFullscreen?: () => Promise<void>;
    };
    if (el.requestFullscreen) el.requestFullscreen();
    else if (elAny.webkitRequestFullscreen) elAny.webkitRequestFullscreen();
    else if (vAny.webkitRequestFullscreen) vAny.webkitRequestFullscreen();
  };

  const progress = duration > 0 && isFinite(duration) ? (time / duration) * 100 : 0;

  return (
    <section id="showreel" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[100rem] px-6 md:px-12">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading index={t("award.index")} kicker={t("award.kicker")} title={t("award.title")} />
          <Reveal delay={0.15}>
            <p className="eyebrow max-w-sm text-right text-white/70">
              {showreel.runtime} · {pick(showreel.title)}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15} y={40}>
          <div
            ref={wrapRef}
            className="group relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden bg-black"
            style={{ boxShadow: "var(--shadow-frame)" }}
          >
            <video
              ref={videoRef}
              src={showreel.video}
              poster={showreel.still}
              playsInline
              preload="metadata"
              className="h-full w-full object-cover object-center"
              onClick={started ? toggle : undefined}
              onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
              onDurationChange={(e) => setDuration(e.currentTarget.duration)}
              onTimeUpdate={(e) => {
                setTime(e.currentTarget.currentTime);
                const d = e.currentTarget.duration;
                if (isFinite(d) && d > 0) setDuration(d);
              }}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => {
                setPlaying(false);
                setStarted(false);
                setEnded(true);
              }}
            />

            {!started && (
              <button
                type="button"
                onClick={start}
                aria-label={ended ? "Replay" : "Play"}
                className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-background/45 transition-colors duration-700 hover:bg-background/25"
              >
                <span
                  className="flex h-24 w-24 items-center justify-center rounded-full border border-champagne/60 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 md:h-32 md:w-32"
                  style={{ boxShadow: "0 0 60px -10px var(--champagne)" }}
                >
                  {ended ? (
                    <RotateCcw size={32} strokeWidth={1.4} className="text-champagne" />
                  ) : (
                    <span className="ml-1 block h-0 w-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-champagne" />
                  )}
                </span>
                <span className="eyebrow text-foreground">
                  {ended ? t("award.replay") : t("award.play")}
                </span>
              </button>
            )}

            {started && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-16 opacity-90 transition-opacity duration-500 group-hover:opacity-100">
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
                <div className="pointer-events-auto flex items-center justify-between gap-3 text-[0.7rem] uppercase tracking-[0.24em] text-white/85">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={toggle}
                      aria-label={playing ? "Pause" : "Play"}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-champagne hover:text-champagne"
                    >
                      {playing ? <Pause size={13} /> : <Play size={13} className="ml-[1px]" />}
                    </button>
                    <span className="tabular-nums text-white/70">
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

            <span className="pointer-events-none absolute inset-4 border border-border/60" />
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-white/70 md:text-base">
            {pick(showreel.credit)}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
