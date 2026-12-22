"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Shape = { ops: string; points: Float32Array };
type Batch = { fill: string | null; stroke: string | null; shapes: Shape[] };
type Art = { width: number; height: number; opacity: number; batches: Batch[] };

const SIZE: Record<string, number> = { M: 2, L: 2, C: 6, Z: 0 };

/** Reads the absolute M/L/H/V/C/Z path data that Figma exports. */
function parsePath(d: string): Shape {
  let ops = "";
  let x = 0;
  let y = 0;
  const points: number[] = [];
  for (const [, op, args] of d.matchAll(/([MLHVCZ])([^MLHVCZ]*)/g)) {
    const values = (args.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi) ?? []).map(Number);
    if (op === "Z") {
      ops += "Z";
      continue;
    }
    const step = op === "H" || op === "V" ? 1 : SIZE[op];
    for (let i = 0; i < values.length; i += step) {
      if (op === "H") x = values[i];
      else if (op === "V") y = values[i];
      else {
        x = values[i + step - 2];
        y = values[i + step - 1];
      }
      if (step === 1) {
        ops += "L";
        points.push(x, y);
      } else {
        ops += op === "M" && i > 0 ? "L" : op;
        points.push(...values.slice(i, i + step));
      }
    }
  }
  return { ops, points: new Float32Array(points) };
}

const cache = new Map<string, Promise<Art>>();

function load(src: string): Promise<Art> {
  const known = cache.get(src);
  if (known) return known;
  const art = fetch(src)
    .then((response) => {
      if (!response.ok) throw new Error(`${src}: ${response.status}`);
      return response.text();
    })
    .then((text) => {
      const svg = new DOMParser().parseFromString(text, "image/svg+xml").documentElement;
      const [, , width, height] = (svg.getAttribute("viewBox") ?? "0 0 1 1").split(" ").map(Number);
      const batches: Batch[] = [];
      for (const path of svg.querySelectorAll("path")) {
        const stroke = path.getAttribute("stroke");
        const fill = stroke ? null : path.getAttribute("fill");
        const shape = parsePath(path.getAttribute("d") ?? "");
        const last = batches.at(-1);
        if (last && last.fill === fill && last.stroke === stroke) last.shapes.push(shape);
        else batches.push({ fill, stroke, shapes: [shape] });
      }
      return { width, height, opacity: Number(svg.querySelector("g")?.getAttribute("opacity") ?? 1), batches };
    });
  cache.set(src, art);
  art.catch(() => cache.delete(src));
  return art;
}

/** Figma entrance: the lines rise into place one after another. */
const STAGGER = 1.5;
const RISE = 1.3;

function draw(ctx: CanvasRenderingContext2D, art: Art, color: string | undefined, time: number) {
  const unit = art.width / 1000;
  const f = 1 / unit;
  // Water: a long swell, a shorter wave riding on it and a fine ripple, all rolling the same way.
  // Every line lags a little behind the one above, so the movement spreads across the surface.
  // Points travel in circles, as water does: crests draw together, troughs spread out.
  const waves = [
    { kx: 0.0115 * f, ky: 0.0045 * f, phase: 0.6 * time, rise: 23 * unit, sway: 15 * unit },
    { kx: 0.021 * f, ky: 0.01 * f, phase: 0.9 * time, rise: 8 * unit, sway: 5 * unit },
    { kx: 0.034 * f, ky: -0.012 * f, phase: 1.25 * time, rise: 2.5 * unit, sway: 0 },
  ];

  // The water at one anchor: how far it moves (dx, dy) and how it stretches around it.
  // Curve handles follow that stretch, which keeps the lines smooth where two curves meet.
  let dx = 0;
  let dy = 0;
  let xx = 0;
  let xy = 0;
  let yx = 0;
  let yy = 0;
  const sample = (x: number, y: number) => {
    dx = dy = xx = xy = yx = yy = 0;
    for (const { kx, ky, phase, rise, sway } of waves) {
      const angle = kx * x + ky * y - phase;
      const sin = Math.sin(angle);
      const cos = Math.cos(angle);
      dx += sway * cos;
      dy += rise * sin;
      xx -= sway * sin * kx;
      xy -= sway * sin * ky;
      yx += rise * cos * kx;
      yy += rise * cos * ky;
    }
  };

  const trace = ({ ops, points: p }: Shape, lift: number) => {
    let i = 0;
    let x = 0;
    let y = 0;
    for (const op of ops) {
      if (op === "Z") {
        ctx.closePath();
        continue;
      }
      if (op === "C") {
        // The anchor was sampled by the previous command.
        const ax = p[i] - x;
        const ay = p[i + 1] - y;
        const x1 = p[i] + dx + xx * ax + xy * ay;
        const y1 = p[i + 1] + dy + yx * ax + yy * ay + lift;
        x = p[i + 4];
        y = p[i + 5];
        sample(x, y);
        const bx = p[i + 2] - x;
        const by = p[i + 3] - y;
        ctx.bezierCurveTo(
          x1,
          y1,
          p[i + 2] + dx + xx * bx + xy * by,
          p[i + 3] + dy + yx * bx + yy * by + lift,
          x + dx,
          y + dy + lift,
        );
      } else {
        x = p[i];
        y = p[i + 1];
        sample(x, y);
        if (op === "M") ctx.moveTo(x + dx, y + dy + lift);
        else ctx.lineTo(x + dx, y + dy + lift);
      }
      i += SIZE[op];
    }
  };
  const paint = ({ fill, stroke }: Batch) => {
    if (stroke) {
      ctx.strokeStyle = color ?? stroke;
      ctx.stroke();
    } else if (fill) {
      ctx.fillStyle = color ?? fill;
      ctx.fill();
    }
  };

  ctx.globalAlpha = art.opacity;
  if (time >= STAGGER + RISE) {
    for (const batch of art.batches) {
      ctx.beginPath();
      for (const shape of batch.shapes) trace(shape, 0);
      paint(batch);
    }
    return;
  }

  const total = art.batches.reduce((sum, { shapes }) => sum + shapes.length, 0);
  let index = 0;
  for (const batch of art.batches) {
    for (const shape of batch.shapes) {
      const progress = Math.min(Math.max((time - (STAGGER * index++) / total) / RISE, 0), 1);
      if (!progress) continue;
      const eased = 1 - (1 - progress) ** 4;
      ctx.globalAlpha = art.opacity * eased;
      ctx.beginPath();
      trace(shape, 46 * unit * (1 - eased));
      paint(batch);
    }
  }
}

/**
 * Line artwork from Figma that builds up line by line when scrolled to, then keeps undulating.
 * The plain SVG stays when motion is reduced, scripting is off or loading fails.
 */
export function LiveWaves({
  src,
  className = "",
  color,
  cover = false,
  bleed = 0,
}: {
  src: string;
  className?: string;
  /** Recolours every line. */
  color?: string;
  /** Crops like background-size: cover instead of stretching. */
  cover?: boolean;
  /** Room around the artwork, in px, for lines that swing past its edge. */
  bleed?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let art: Art | undefined;
    let frame = 0;
    let time = 0;
    let last = 0;
    let visible = false;
    let disposed = false;
    let failed = false;

    const resize = () => {
      const area = canvas.offsetWidth * canvas.offsetHeight;
      if (!area) return;
      // Sharp on retina screens, but never more pixels than stay cheap to repaint.
      const ratio = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / area));
      canvas.width = Math.round(canvas.offsetWidth * ratio);
      canvas.height = Math.round(canvas.offsetHeight * ratio);
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (!art || !canvas.width) return;
      time += Math.min(now - last, 50) / 1000;
      last = now;
      const ratio = canvas.width / canvas.offsetWidth;
      let sx = (canvas.width - 2 * bleed * ratio) / art.width;
      let sy = (canvas.height - 2 * bleed * ratio) / art.height;
      if (cover) sx = sy = Math.max(sx, sy);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(sx, 0, 0, sy, bleed * ratio, bleed * ratio);
      draw(ctx, art, color, time);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      if (!visible || !art) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const views = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!failed) setLive(true);
        if (visible && !art)
          load(src).then(
            (loaded) => {
              if (disposed) return;
              art = loaded;
              sync();
            },
            () => {
              failed = true;
              if (!disposed) setLive(false);
            },
          );
        sync();
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    views.observe(canvas);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
    };
  }, [src, color, cover, bleed]);

  return (
    <span aria-hidden className={`pointer-events-none absolute block ${className}`}>
      {!live &&
        (color ? (
          <span className="absolute inset-0" style={{ background: color, mask: `url(${src}) top left / cover` }} />
        ) : (
          <Image src={src} alt="" fill />
        ))}
      <canvas
        ref={ref}
        className="absolute max-w-none"
        style={{ top: -bleed, left: -bleed, width: `calc(100% + ${2 * bleed}px)`, height: `calc(100% + ${2 * bleed}px)` }}
      />
    </span>
  );
}
