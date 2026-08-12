"use client";

/**
 * Premium CSS-only background for the /services catalogue page.
 *
 * Layers (bottom → top):
 *  1. Dark radial gradient base (#07090D → #0A0E18)
 *  2. Blueprint-style grid lines (subtle, ~60px cells)
 *  3. Fine diagonal hatch lines
 *  4. 3 large, asymmetric, extremely blurred glowing accents (brand blue/purple/cyan)
 *  5. Horizontal gradient "scan line" that slowly animates downward
 *
 * All CSS — no canvas, no Three.js. Fixed + pointer-events-none + -z-10
 * so it sits behind page content exactly like BackgroundAnimation does.
 */
export function ServicesBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 40%, #0E1225 0%, #07090D 100%)",
      }}
    >
      {/* ── Grid lines ─────────────────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(93,123,255,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(93,123,255,0.06) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* ── Fine diagonal hatch ────────────────────────── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(93,123,255,0.03) 0px, rgba(93,123,255,0.03) 1px, transparent 1px, transparent 28px)",
        }}
      />

      {/* ── Glowing accents ────────────────────────────── */}
      {/* Top-right — blue */}
      <div
        className="absolute"
        style={{
          width: "55vw",
          height: "45vh",
          top: "-8%",
          right: "-10%",
          background:
            "radial-gradient(ellipse at center, rgba(61,99,255,0.12) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      {/* Bottom-left — purple */}
      <div
        className="absolute"
        style={{
          width: "50vw",
          height: "50vh",
          bottom: "-5%",
          left: "-8%",
          background:
            "radial-gradient(ellipse at center, rgba(139,92,246,0.09) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />
      {/* Center — cyan, very faint */}
      <div
        className="absolute"
        style={{
          width: "40vw",
          height: "35vh",
          top: "35%",
          left: "30%",
          background:
            "radial-gradient(ellipse at center, rgba(34,211,238,0.06) 0%, transparent 70%)",
          filter: "blur(90px)",
        }}
      />

      {/* ── Animated horizontal scan line (subtle) ───── */}
      <div
        className="absolute left-0 right-0"
        style={{
          height: "1px",
          background:
            "linear-gradient(90deg, transparent 0%, rgba(93,123,255,0.15) 30%, rgba(93,123,255,0.15) 70%, transparent 100%)",
          animation: "services-scan 12s linear infinite",
          top: "0%",
        }}
      />

      {/* ── Corner accent lines ────────────────────────── */}
      {/* Top-left bracket */}
      <div
        className="absolute left-8 top-24 hidden lg:block"
        style={{ width: "120px", height: "120px" }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "40px",
            height: "1px",
            background: "rgba(93,123,255,0.2)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "1px",
            height: "40px",
            background: "rgba(93,123,255,0.2)",
          }}
        />
      </div>
      {/* Bottom-right bracket */}
      <div
        className="absolute bottom-12 right-8 hidden lg:block"
        style={{ width: "120px", height: "120px" }}
      >
        <div
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: "40px",
            height: "1px",
            background: "rgba(93,123,255,0.2)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: "1px",
            height: "40px",
            background: "rgba(93,123,255,0.2)",
          }}
        />
      </div>

      {/* ── Keyframe injection ─────────────────────────── */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes services-scan {
              0%   { top: -2%; opacity: 0; }
              5%   { opacity: 1; }
              95%  { opacity: 1; }
              100% { top: 102%; opacity: 0; }
            }
          `,
        }}
      />
    </div>
  );
}
