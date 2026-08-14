import { useEffect, useState } from "react";

export function CinemaBackground() {
  const [lite, setLite] = useState(false);

  useEffect(() => {
    // Downgrade heavy effects on small screens / low-DPR devices / reduced motion.
    const smallScreen = window.matchMedia("(max-width: 768px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cores = navigator.hardwareConcurrency ?? 4;
    setLite(smallScreen || reduced || cores <= 4);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, var(--charcoal) 0%, var(--background) 45%, var(--background) 100%)",
        }}
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-veil)" }} />

      {!lite && (
        <>
          <div
            className="absolute -left-1/4 top-[-10%] h-[70vh] w-[70vw] rounded-full blur-[100px]"
            style={{
              background: "radial-gradient(circle, oklch(0.84 0.055 82 / 12%) 0%, transparent 70%)",
              animation: "drift-slow 60s ease-in-out infinite",
              willChange: "transform",
            }}
          />
          <div
            className="absolute right-[-20%] top-1/3 h-[60vh] w-[60vw] rounded-full blur-[100px]"
            style={{
              background: "radial-gradient(circle, oklch(0.28 0.07 20 / 28%) 0%, transparent 70%)",
              animation: "drift-slow 80s ease-in-out infinite reverse",
              willChange: "transform",
            }}
          />
        </>
      )}

      {/* static grain — no animation on low-end */}
      <div
        className="absolute inset-0 opacity-[0.35] mix-blend-soft-light"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(180deg, oklch(0 0 0 / 10%) 0px, transparent 2px, transparent 4px)",
          opacity: 0.3,
        }}
      />
    </div>
  );
}
