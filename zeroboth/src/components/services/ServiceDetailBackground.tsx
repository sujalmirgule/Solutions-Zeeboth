"use client";

/**
 * Focused, minimal background for individual service detail pages.
 *
 * Visually distinct from both:
 *  - Homepage (particle sphere)
 *  - Services catalogue (grid pattern)
 *
 * Layers:
 *  1. Deep dark gradient base
 *  2. Very subtle dot-grid pattern
 *  3. Single soft brand-color glow behind the hero area
 *  4. Faint horizontal rule line across the viewport
 */
export function ServiceDetailBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #0B0F1A 0%, #07090D 35%, #07090D 100%)",
      }}
    >
      {/* ── Dot grid pattern ───────────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(93,123,255,0.08) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* ── Hero glow — single, upper-center ──────────── */}
      <div
        className="absolute"
        style={{
          width: "70vw",
          height: "40vh",
          top: "-5%",
          left: "15%",
          background:
            "radial-gradient(ellipse at center, rgba(61,99,255,0.10) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />

      {/* ── Faint accent stripe ────────────────────────── */}
      <div
        className="absolute left-0 right-0"
        style={{
          top: "38%",
          height: "1px",
          background:
            "linear-gradient(90deg, transparent 5%, rgba(93,123,255,0.08) 30%, rgba(93,123,255,0.08) 70%, transparent 95%)",
        }}
      />
    </div>
  );
}
