"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Zeroboth brand palette — blue / cyan / purple.
const PARTICLE_COLORS = ["#3D63FF", "#22D3EE", "#8B5CF6"];
const RING_COLORS = ["#22D3EE", "#8B5CF6", "#3D63FF"];

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [query]);
  return matches;
}

interface ParticleSphereProps {
  count: number;
  radius: number;
  reducedMotion: boolean;
  animateFloat: boolean;
}

/**
 * Thousands of tiny glowing points arranged on a sphere surface
 * (fibonacci/golden-angle distribution for even spacing), with a slow
 * overall rotation and a subtle per-particle floating displacement.
 */
function ParticleSphere({ count, radius, reducedMotion, animateFloat }: ParticleSphereProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors, basePositions } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const basePositions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = PARTICLE_COLORS.map((c) => new THREE.Color(c));
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const t = i / Math.max(count - 1, 1);
      const inclination = Math.acos(1 - 2 * t);
      const azimuth = goldenAngle * i;
      const r = radius * (0.94 + Math.random() * 0.1);

      const x = r * Math.sin(inclination) * Math.cos(azimuth);
      const y = r * Math.sin(inclination) * Math.sin(azimuth);
      const z = r * Math.cos(inclination);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = y;
      basePositions[i * 3 + 2] = z;

      const color = palette[i % palette.length];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    return { positions, colors, basePositions };
  }, [count, radius]);

  useFrame((state) => {
    const points = pointsRef.current;
    if (!points || reducedMotion) return;

    const t = state.clock.getElapsedTime();

    // slow overall rotation
    points.rotation.y = t * 0.045;
    points.rotation.x = Math.sin(t * 0.08) * 0.06;

    // subtle floating: displace each particle along its own radial normal
    if (animateFloat) {
      const posAttr = points.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < count; i++) {
        const ix = i * 3;
        const bx = basePositions[ix];
        const by = basePositions[ix + 1];
        const bz = basePositions[ix + 2];
        const len = Math.sqrt(bx * bx + by * by + bz * bz) || 1;
        const offset = Math.sin(t * 0.6 + i * 0.7) * 0.035;
        arr[ix] = bx + (bx / len) * offset;
        arr[ix + 1] = by + (by / len) * offset;
        arr[ix + 2] = bz + (bz / len) * offset;
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

interface NeonRingProps {
  radius: number;
  color: string;
  rotationSpeed: number;
  tiltX: number;
  tiltZ: number;
  reducedMotion: boolean;
}

function NeonRing({ radius, color, rotationSpeed, tiltX, tiltZ, reducedMotion }: NeonRingProps) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current || reducedMotion) return;
    ref.current.rotation.z = state.clock.getElapsedTime() * rotationSpeed;
  });

  return (
    <mesh ref={ref} rotation={[tiltX, 0, tiltZ]}>
      <torusGeometry args={[radius, 0.008, 16, 128]} />
      <meshBasicMaterial color={color} transparent opacity={0.5} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

function Scene({ isMobile, reducedMotion }: { isMobile: boolean; reducedMotion: boolean }) {
  const particleCount = isMobile ? 1800 : 5000;

  return (
    <>
      <ParticleSphere
        count={particleCount}
        radius={2.6}
        reducedMotion={reducedMotion}
        animateFloat={!isMobile}
      />
      <NeonRing
        radius={3.05}
        color={RING_COLORS[0]}
        rotationSpeed={0.05}
        tiltX={Math.PI / 2.4}
        tiltZ={0.3}
        reducedMotion={reducedMotion}
      />
      <NeonRing
        radius={3.35}
        color={RING_COLORS[1]}
        rotationSpeed={-0.035}
        tiltX={Math.PI / 1.8}
        tiltZ={-0.4}
        reducedMotion={reducedMotion}
      />
      {!isMobile && (
        <NeonRing
          radius={3.65}
          color={RING_COLORS[2]}
          rotationSpeed={0.02}
          tiltX={Math.PI / 3}
          tiltZ={0.9}
          reducedMotion={reducedMotion}
        />
      )}
    </>
  );
}

/**
 * Fixed, full-viewport, click-through Three.js background.
 * Sits behind all page content (navbar, hero, cards, footer) via
 * `position: fixed` + negative z-index, and never intercepts pointer events.
 *
 * Usage: render once near the top of `src/app/layout.tsx`, inside <body>,
 * before {children}. Do not render it more than once per page.
 */
export function BackgroundAnimation() {
  const [mounted, setMounted] = useState(false);
  const isMobile = useMediaQuery("(max-width: 768px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const pathname = usePathname();

  // Avoid any SSR/client markup mismatch — WebGL only ever renders client-side.
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  // Hide the particle background on /services routes — those pages
  // render their own distinct backgrounds.
  if (pathname.startsWith("/services")) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden blur-[0.5px]"
    >
      {/* soft ambient glow behind the canvas — cheap CSS-only bloom */}
      <div className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-[120px]" />
      <div className="absolute left-1/2 top-1/2 h-[50vmin] w-[50vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-[100px]" />

      <Canvas
        dpr={[1, isMobile ? 1.5 : 2]}
        camera={{ position: [0, 0, 6.4], fov: 45 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <Scene isMobile={isMobile} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
