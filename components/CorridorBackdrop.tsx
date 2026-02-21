// CorridorBackdrop — the first-person dungeon perspective visual.
//
// This is a pure CSS/SVG effect. It uses nested rectangles that converge
// to a centre vanishing point, creating the illusion of looking down a
// corridor — just like Oubliette's first-person view.
//
// It's purely decorative and sits behind the menu overlay.

export default function CorridorBackdrop() {
  // Each "ring" is a rectangle that gets smaller as it approaches the centre.
  // We draw them from outermost (large) to innermost (small).
  const rings = [
    { inset: "0%", opacity: 0.8 },
    { inset: "8%", opacity: 0.65 },
    { inset: "16%", opacity: 0.5 },
    { inset: "24%", opacity: 0.38 },
    { inset: "32%", opacity: 0.27 },
    { inset: "40%", opacity: 0.18 },
    { inset: "47%", opacity: 0.1 },
  ];

  return (
    // Full-screen container, sits behind everything (z-index 0)
    <div
      className="fixed inset-0 z-0"
      style={{ backgroundColor: "var(--bg-deep)" }}
      aria-hidden="true" // Purely decorative — screen readers skip this
    >
      {/*
       * Render each ring as an absolutely-positioned div.
       * `inset` shorthand sets top/right/bottom/left all at once.
       * The border glows amber; background stays transparent so the
       * rings layer correctly.
       */}
      {rings.map((ring, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            inset: ring.inset,
            border: `1px solid rgba(255, 176, 0, ${ring.opacity})`,
            // Subtle inner glow intensifies toward the centre
            boxShadow: `inset 0 0 ${8 + i * 4}px rgba(255, 176, 0, ${ring.opacity * 0.15})`,
          }}
        />
      ))}

      {/*
       * Diagonal lines from each corner to the vanishing point.
       * SVG is the cleanest way to draw these — we use a viewBox that
       * matches the ring percentages and let CSS scale it.
       */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Corner-to-centre lines — top-left, top-right, bottom-left, bottom-right */}
        {[
          { x1: 0, y1: 0, x2: 50, y2: 50 },
          { x1: 100, y1: 0, x2: 50, y2: 50 },
          { x1: 0, y1: 100, x2: 50, y2: 50 },
          { x1: 100, y1: 100, x2: 50, y2: 50 },
        ].map((line, i) => (
          <line
            key={i}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="rgba(255, 176, 0, 0.12)"
            strokeWidth="0.3"
          />
        ))}
      </svg>

      {/*
       * Soft amber radial glow at the vanishing point — the "light at
       * the end of the corridor" effect.
       */}
      <div
        className="absolute"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "20%",
          paddingBottom: "20%", // Keep it square
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,176,0,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
