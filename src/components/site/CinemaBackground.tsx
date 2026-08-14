const motes = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 7.3 + 4) % 96}%`,
  top: `${(i * 13.7 + 10) % 90}%`,
  delay: `${(i * 1.4) % 11}s`,
  duration: `${12 + (i % 5) * 3}s`,
  size: i % 3 === 0 ? 3 : 2,
}));

export function CinemaBackground() {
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

      <div
        className="absolute -left-1/4 top-[-10%] h-[70vh] w-[70vw] rounded-full blur-[140px]"
        style={{
          background: "radial-gradient(circle, oklch(0.84 0.055 82 / 12%) 0%, transparent 70%)",
          animation: "drift-slow 46s ease-in-out infinite",
        }}
      />
      <div
        className="absolute right-[-20%] top-1/3 h-[60vh] w-[60vw] rounded-full blur-[160px]"
        style={{
          background: "radial-gradient(circle, oklch(0.28 0.07 20 / 30%) 0%, transparent 70%)",
          animation: "drift-slow 62s ease-in-out infinite reverse",
        }}
      />
      <div
        className="absolute left-1/4 top-0 h-[120vh] w-[45vw] blur-[90px]"
        style={{
          background:
            "linear-gradient(190deg, oklch(0.84 0.055 82 / 9%) 0%, transparent 60%)",
          animation: "spot-sweep 38s ease-in-out infinite",
        }}
      />

      {motes.map((m, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: m.left,
            top: m.top,
            width: m.size,
            height: m.size,
            background: "var(--champagne)",
            animation: `mote ${m.duration} linear ${m.delay} infinite`,
          }}
        />
      ))}

      <div
        className="absolute inset-0 opacity-[0.5] mix-blend-soft-light"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
          animation: "grain-shift 800ms steps(3) infinite",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(180deg, oklch(0 0 0 / 12%) 0px, transparent 2px, transparent 4px)",
          opacity: 0.35,
        }}
      />
    </div>
  );
}