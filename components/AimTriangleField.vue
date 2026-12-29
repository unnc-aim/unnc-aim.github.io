<template>
  <!--
    Triangle field — an opaque 2D canvas of white / grey equilateral triangles
    that drift, scatter under the pointer and periodically re-assemble into a
    lattice. SSR-safe (an empty <canvas> on both sides); everything below runs
    on the client only. Colours come from CSS tokens and are re-read when the
    layer flips `data-color-mode`; reduced motion gets one static frame.
  -->
  <canvas ref="canvasRef" class="aim-field" aria-hidden="true" />
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import {
  onColorModeChange,
  prefersReducedMotion,
  readToken,
} from "~/composables/useAimTokens";

interface Props {
  /** Triangles per 10⁶ px² of canvas (count clamped to 12–56; ≤ 24 on mobile). */
  density?: number;
  /** Scatter triangles away from the pointer. */
  interactive?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  density: 38,
  interactive: true,
});

const canvasRef = ref<HTMLCanvasElement | null>(null);

const MAX = 56;
const MOBILE_MAX = 24;
const PERIOD = 7; // s — re-assembly cycle
const ASSEMBLE = 1.4; // s — tween into the lattice
const HOLD = 1.6; // s — stay assembled
const LATTICE = 9; // triangles that form the 3 × 3 lattice
const RADIUS = 180; // px — pointer influence
const PUSH = 900; // px/s² — repulsion at the pointer
const DAMPING = 0.94; // per frame, only while pushed
const SPEED_MAX = 220; // px/s
const STEP = (Math.PI * 2) / 3; // equilateral symmetry

/** One triangle. Objects are created at spawn time only — the frame loop never allocates. */
interface Tri {
  x: number;
  y: number;
  r: number;
  s: number;
  vx: number;
  vy: number;
  vr: number;
  /** Base drift (6–20 px/s, ±0.25 rad/s) the triangle relaxes back to. */
  bx: number;
  by: number;
  br: number;
  tier: 0 | 1 | 2;
  dashed: boolean;
  locked: boolean;
  /** Assembly tween: start and target. */
  sx: number;
  sy: number;
  sr: number;
  tx: number;
  ty: number;
  tr: number;
}

const colours = { bg: "#111111", a: "#ffffff", b: "#8c8c8c", c: "#444444" };

let triangles: Tri[] = [];
let lattice: Tri[] = [];
let w = 0;
let h = 0;
let dpr = 1;
let ctx: CanvasRenderingContext2D | null = null;
let raf = 0;
let last = 0;
let t0 = 0;
let inView = true;
let pointerActive = false;
let px = 0;
let py = 0;
let reduced = false;
let ro: ResizeObserver | null = null;
let io: IntersectionObserver | null = null;
let unwatchMode: (() => void) | null = null;

/** Deterministic PRNG (mulberry32) for the reduced-motion still frame. */
function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function targetCount(): number {
  const cap = w <= 768 ? MOBILE_MAX : MAX;
  return Math.min(
    cap,
    Math.max(12, Math.round(((w * h) / 1e6) * props.density)),
  );
}

function spawn(rand: () => number): void {
  const count = targetCount();
  triangles = [];
  for (let i = 0; i < count; i++) {
    // Density weighted to the right 55 % so the words on the left stay legible.
    const right = rand() < 0.72;
    const speed = 6 + rand() * 14;
    const angle = rand() * Math.PI * 2;
    const spin = (rand() - 0.5) * 0.5;
    const t = rand();
    triangles.push({
      x: right ? w * (0.46 + 0.54 * rand()) : w * rand(),
      y: h * rand(),
      r: rand() * Math.PI * 2,
      s: 14 + rand() * 76, // 14–90 px side
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      vr: spin,
      bx: Math.cos(angle) * speed,
      by: Math.sin(angle) * speed,
      br: spin,
      tier: t < 0.55 ? 0 : t < 0.85 ? 1 : 2, // 55 % / 30 % / 15 %
      dashed: i % 5 === 4, // every 5th is a dashed outline
      locked: false,
      sx: 0,
      sy: 0,
      sr: 0,
      tx: 0,
      ty: 0,
      tr: 0,
    });
  }
  lattice = [];
}

function easeInOutCubic(p: number): number {
  return p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2;
}

/** Pick the triangles nearest the assembly anchor and lay out their lattice targets. */
function pickLattice(): void {
  const ax = w * 0.6;
  const ay = h * 0.5;
  const nearest = triangles
    .filter((t) => !t.locked)
    .map((t) => ({ t, d: (t.x - ax) ** 2 + (t.y - ay) ** 2 }))
    .sort((a, b) => a.d - b.d)
    .slice(0, LATTICE)
    .map((n) => n.t);
  if (!nearest.length) return;
  const mean = nearest.reduce((sum, t) => sum + t.s, 0) / nearest.length;
  const cell = mean * 2.2;
  nearest.forEach((t, k) => {
    const row = Math.floor(k / 3);
    const col = k % 3;
    t.locked = true;
    t.sx = t.x;
    t.sy = t.y;
    t.sr = t.r;
    t.tx = ax + (col - 1) * cell + (row - 1) * cell * 0.5;
    t.ty = ay + (row - 1) * cell * 0.9;
    // Snap to apex-up along the shortest arc (120° steps are identical).
    t.tr = Math.round(t.r / STEP) * STEP;
  });
  lattice = nearest;
}

function release(): void {
  for (const t of lattice) {
    t.vx = t.bx + (Math.random() - 0.5) * 80; // ≤ 40 px/s impulse
    t.vy = t.by + (Math.random() - 0.5) * 80;
    t.vr = t.br;
    t.locked = false;
  }
  lattice = [];
}

function frame(now: number): void {
  raf = requestAnimationFrame(frame);
  let dt = (now - last) / 1000;
  last = now;
  if (dt > 0.05) dt = 0.05;
  if (dt < 0) dt = 0;

  // --- assembly cycle ---
  const phase = ((now - t0) / 1000) % PERIOD;
  if (phase < ASSEMBLE) {
    if (!lattice.length) pickLattice();
    const p = easeInOutCubic(phase / ASSEMBLE);
    for (const t of lattice) {
      t.x = t.sx + (t.tx - t.sx) * p;
      t.y = t.sy + (t.ty - t.sy) * p;
      t.r = t.sr + (t.tr - t.sr) * p;
    }
  } else if (phase < ASSEMBLE + HOLD) {
    for (const t of lattice) {
      t.x = t.tx;
      t.y = t.ty;
      t.r = t.tr;
    }
  } else if (lattice.length) {
    release();
  }

  // --- pointer (one getBoundingClientRect per pointer frame) ---
  let cx = 0;
  let cy = 0;
  let push = false;
  if (pointerActive && props.interactive && canvasRef.value) {
    const rect = canvasRef.value.getBoundingClientRect();
    cx = px - rect.left;
    cy = py - rect.top;
    push = cx > -RADIUS && cy > -RADIUS && cx < w + RADIUS && cy < h + RADIUS;
  }

  const relax = 1 - Math.exp(-dt * 2);
  for (const t of triangles) {
    if (t.locked) continue;
    let pushed = false;
    if (push) {
      const dx = t.x - cx;
      const dy = t.y - cy;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < RADIUS && d > 0.001) {
        const f = (1 - d / RADIUS) ** 2 * PUSH;
        t.vx += (dx / d) * f * dt;
        t.vy += (dy / d) * f * dt;
        // Torque: turn the apex away from the pointer (nearest 120° equivalent).
        let diff = (Math.atan2(dy, dx) - (t.r - Math.PI / 2) + STEP / 2) % STEP;
        if (diff < 0) diff += STEP;
        t.vr += (diff - STEP / 2) * 6 * dt;
        pushed = true;
      }
    }
    if (pushed) {
      t.vx *= DAMPING;
      t.vy *= DAMPING;
      t.vr *= 0.9;
    } else {
      // Base drift resumes as soon as nothing pushes the triangle.
      t.vx += (t.bx - t.vx) * relax;
      t.vy += (t.by - t.vy) * relax;
      t.vr += (t.br - t.vr) * relax;
    }
    const speed = Math.sqrt(t.vx * t.vx + t.vy * t.vy);
    if (speed > SPEED_MAX) {
      t.vx *= SPEED_MAX / speed;
      t.vy *= SPEED_MAX / speed;
    }
    t.x += t.vx * dt;
    t.y += t.vy * dt;
    t.r += t.vr * dt;
    // wrap at the edges with a margin of one side length
    if (t.x < -t.s) t.x = w + t.s;
    else if (t.x > w + t.s) t.x = -t.s;
    if (t.y < -t.s) t.y = h + t.s;
    else if (t.y > h + t.s) t.y = -t.s;
  }

  draw();
}

function trace(c: CanvasRenderingContext2D, t: Tri): void {
  const radius = t.s / Math.sqrt(3);
  const a0 = t.r - Math.PI / 2;
  c.moveTo(t.x + radius * Math.cos(a0), t.y + radius * Math.sin(a0));
  for (let k = 1; k < 3; k++) {
    const a = a0 + k * STEP;
    c.lineTo(t.x + radius * Math.cos(a), t.y + radius * Math.sin(a));
  }
  c.closePath();
}

/** One background fill, then one fill + one dashed stroke pass per tier. */
function draw(): void {
  const c = ctx;
  if (!c) return;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.fillStyle = colours.bg;
  c.fillRect(0, 0, w, h);
  const palette: readonly string[] = [colours.a, colours.b, colours.c];
  for (let tier = 0; tier < 3; tier++) {
    const color = palette[tier] ?? colours.a;
    c.fillStyle = color;
    c.strokeStyle = color;
    c.beginPath();
    let hasFill = false;
    for (const t of triangles) {
      if (t.tier !== tier || t.dashed) continue;
      trace(c, t);
      hasFill = true;
    }
    if (hasFill) c.fill();
    c.beginPath();
    let hasDash = false;
    for (const t of triangles) {
      if (t.tier !== tier || !t.dashed) continue;
      trace(c, t);
      hasDash = true;
    }
    if (hasDash) {
      c.setLineDash([4, 4]);
      c.lineWidth = 1;
      c.stroke();
      c.setLineDash([]);
    }
  }
}

function readColours(): void {
  colours.bg = readToken("--aim-canvas-bg", "#111111");
  colours.a = readToken("--aim-canvas-triangle-a", "#ffffff");
  colours.b = readToken("--aim-canvas-triangle-b", "#8c8c8c");
  colours.c = readToken("--aim-canvas-triangle-c", "#444444");
}

function resize(): void {
  const c = canvasRef.value;
  if (!c) return;
  const cw = c.clientWidth;
  const ch = c.clientHeight;
  if (!cw || !ch) return;
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  const previous = triangles.length;
  w = cw;
  h = ch;
  c.width = Math.round(cw * dpr);
  c.height = Math.round(ch * dpr);
  if (targetCount() !== previous || previous === 0) {
    spawn(reduced ? seeded(7) : Math.random);
  } else {
    for (const t of triangles) {
      if (t.x > w) t.x = w;
      if (t.y > h) t.y = h;
    }
  }
  if (reduced) draw();
}

function start(): void {
  if (raf || reduced || !ctx) return;
  last = performance.now();
  t0 = last;
  raf = requestAnimationFrame(frame);
}

function stop(): void {
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
}

/** Run only while the tab is visible AND the hero is in the viewport. */
function sync(): void {
  if (document.hidden || !inView) stop();
  else start();
}

function onVisibility(): void {
  if (document.hidden) pointerActive = false;
  sync();
}

function onMove(e: PointerEvent): void {
  px = e.clientX;
  py = e.clientY;
  pointerActive = true;
}

function onLeave(e: PointerEvent): void {
  if (!e.relatedTarget) pointerActive = false;
}

function onBlur(): void {
  pointerActive = false;
}

onMounted(() => {
  const c = canvasRef.value;
  if (!c) return;
  ctx = c.getContext("2d", { alpha: false });
  if (!ctx) return;
  reduced = prefersReducedMotion();
  readColours();
  unwatchMode = onColorModeChange(() => {
    readColours();
    if (reduced) draw();
  });
  resize();
  if (typeof ResizeObserver !== "undefined") {
    ro = new ResizeObserver(() => resize());
    ro.observe(c);
  } else {
    window.addEventListener("resize", resize);
  }
  if (reduced) {
    draw();
    return;
  }
  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("blur", onBlur);
  if (typeof IntersectionObserver !== "undefined") {
    io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        sync();
      },
      { threshold: 0 },
    );
    io.observe(c);
  }
  if (props.interactive) {
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onLeave);
  }
  sync();
});

onBeforeUnmount(() => {
  stop();
  ro?.disconnect();
  io?.disconnect();
  unwatchMode?.();
  document.removeEventListener("visibilitychange", onVisibility);
  window.removeEventListener("blur", onBlur);
  window.removeEventListener("resize", resize);
  window.removeEventListener("pointermove", onMove);
  document.removeEventListener("pointerout", onLeave);
});
</script>

<style scoped>
.aim-field {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
</style>
