// Images in the house style (config/house/STYLE.md):
//
//   node tools/figure.mjs sketch  plate.json  outbox/<note>/plate-wall.svg
//   node tools/figure.mjs diagram flow.mmd    outbox/<note>/fig-flow.svg
//   node tools/figure.mjs check   outbox/<note>/fig-chart.svg
//   node tools/figure.mjs look    outbox/<note>/plate-wall.svg /tmp/look.png
//
// `look` draws an SVG as a PNG, on the page's colour and at a phone's width
// and a desktop's, side by side: open the PNG and judge it as a reader would.
//
// A sketch is drawn from a small JSON description of shapes, with rough.js's
// pen wobble; a diagram is Mermaid, drawn by pele in the house theme; a chart
// comes from matplotlib with config/house/house.mplstyle. `check` applies
// the house rules — the publisher (settle.mjs) applies the same ones, and
// refuses an image that fails them.

import { readFileSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";
import rough from "roughjs/bundled/rough.esm.js";
import { render as pele } from "pele";
import { LAB } from "./lib.mjs";
import { Resvg } from "@resvg/resvg-js";

export const HOUSE = JSON.parse(readFileSync(join(LAB, "config/house/tokens.json"), "utf8"));
const C = HOUSE.colour;
const colour = (name, fallback = C.ink) => (name == null ? fallback : name === "none" ? "none" : C[name] ?? (/^#[0-9a-f]{6}$/i.test(name) ? name : fallback));
const escape = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// The organic shapes (STYLE.md, "Plates"): forms that look grown and moving
// rather than ruled. Each comes down to a smooth path for rough.js to draw.

/** A small seeded random, so a sketch draws the same every time. */
function seeded(seed) {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f1 = (v) => Math.round(v * 10) / 10;

/** Points joined by a smooth curve through each (Catmull-Rom as cubic Béziers); closed or open. */
function smooth(points, closed) {
  const n = points.length;
  const at = (i) => (closed ? points[(i + n) % n] : points[Math.max(0, Math.min(n - 1, i))]);
  const last = closed ? n : n - 1;
  let d = `M${f1(points[0][0])} ${f1(points[0][1])}`;
  for (let i = 0; i < last; i += 1) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${f1(c1[0])} ${f1(c1[1])} ${f1(c2[0])} ${f1(c2[1])} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return closed ? `${d}Z` : d;
}

/** A blob's outline: a circle pushed in and out at a few lobes, and stretched along its heading. */
function blobPoints({ x, y, r, lobes = 5, wobble = 0.22, stretch = 1, angle = 0 }, random) {
  const phases = Array.from({ length: 3 }, () => random() * Math.PI * 2);
  const k = Math.max(12, lobes * 4);
  return Array.from({ length: k }, (_, i) => {
    const t = (i / k) * Math.PI * 2;
    const swell = 1 + wobble * (0.6 * Math.sin(lobes * t + phases[0]) + 0.3 * Math.sin((lobes + 2) * t + phases[1]) + 0.1 * Math.sin(2 * t + phases[2]));
    const [u, v] = [Math.cos(t) * r * swell * stretch, Math.sin(t) * r * swell];
    return [x + u * Math.cos(angle) - v * Math.sin(angle), y + u * Math.sin(angle) + v * Math.cos(angle)];
  });
}

/** The organic elements, each as plain elements the sketch already draws. */
function organic(e, random) {
  if (e.type === "blob") {
    const outline = blobPoints(e, random);
    const body = { ...e, type: "path", d: smooth(outline, true), organic: true };
    if (!e.cilia) return [body];
    // Cilia: fine hairs off the outline, all swept the same way, as if the
    // body were swimming against its heading.
    const sweep = (e.angle ?? 0) + Math.PI;
    const step = Math.max(1, Math.floor(outline.length / e.cilia));
    const hairs = outline.filter((_, i) => i % step === 0).map(([px, py]) => {
      const out = Math.atan2(py - e.y, px - e.x);
      const len = e.r * (0.25 + 0.15 * random());
      const mid = [px + Math.cos(out) * len * 0.6, py + Math.sin(out) * len * 0.6];
      const tip = [mid[0] + Math.cos((out + sweep) / 2) * len * 0.5, mid[1] + Math.sin((out + sweep) / 2) * len * 0.5];
      return { type: "path", d: smooth([[px, py], mid, tip], false), stroke: e.stroke, weight: "fine", fill: "none", organic: true };
    });
    return [body, ...hairs];
  }
  if (e.type === "spiral") {
    const turns = e.turns ?? 2.5;
    const k = Math.round(turns * 24);
    const pts = Array.from({ length: k + 1 }, (_, i) => {
      const t = (i / k) * turns * Math.PI * 2;
      const rr = (e.r * i) / k;
      return [e.x + rr * Math.cos(t + (e.angle ?? 0)), e.y + rr * Math.sin(t + (e.angle ?? 0))];
    });
    return [{ ...e, type: "path", d: smooth(pts, false), fill: "none", organic: true }];
  }
  if (e.type === "flow") {
    // Streamlines across a box, bending round an obstacle (a circle at
    // `around`) the way water parts round a stone, with a slow swell.
    const { x, y, w, h, lines = 7, swell = 6, around = null } = e;
    const out = [];
    for (let l = 0; l < lines; l += 1) {
      const y0 = y + (h * (l + 0.5)) / lines;
      const pts = Array.from({ length: 25 }, (_, i) => {
        const px = x + (w * i) / 24;
        let py = y0 + swell * Math.sin((px / w) * Math.PI * 2 + l * 0.7);
        if (around) {
          const dx = px - around.x;
          const dy = y0 - around.y;
          const push = (around.r * around.r * 1.6) / (dx * dx + dy * dy + around.r * around.r);
          py += Math.sign(dy || 1) * around.r * push * 0.9;
        }
        return [px, py];
      });
      out.push({ ...e, type: "path", d: smooth(pts, false), fill: "none", weight: e.weight ?? "fine", organic: true });
    }
    return out;
  }
  if (e.type === "trail") {
    // A body in motion: the body where it is now, at the path's end, with
    // fading echoes of where it was, and the faint line it came along.
    const pts = e.points;
    const echoes = e.echoes ?? 4;
    const size = e.size ?? 26;
    const at = (f) => {
      const i = Math.min(pts.length - 2, Math.floor(f * (pts.length - 1)));
      const u = f * (pts.length - 1) - i;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u];
    };
    const [ex, ey] = pts.at(-1);
    const [px, py] = pts.at(-2);
    const angle = Math.atan2(ey - py, ex - px);
    const out = [{ type: "path", d: smooth(pts, false), stroke: e.path ?? "grey", weight: "fine", fill: "none", opacity: 0.6, organic: true }];
    for (let k = 0; k < echoes; k += 1) {
      const f = (k + 1) / (echoes + 1);
      const [cx, cy] = at(f * 0.92);
      out.push({ type: "path", d: smooth(blobPoints({ x: cx, y: cy, r: (size / 2) * (0.55 + 0.4 * f), lobes: e.lobes ?? 4, wobble: 0.18, stretch: 1.25, angle }, random), true),
        stroke: e.echo ?? "grey", weight: "fine", fill: "none", opacity: 0.25 + 0.5 * f, organic: true });
    }
    out.push({ type: "path", d: smooth(blobPoints({ x: ex, y: ey, r: size / 2, lobes: e.lobes ?? 4, wobble: 0.18, stretch: 1.3, angle }, random), true),
      stroke: e.stroke ?? "ink", fill: e.fill ?? "vermilion", fillStyle: e.fillStyle ?? "solid", weight: e.weight, organic: true });
    return out;
  }
  if (e.type === "branch") {
    // Growth: a stem that forks as it goes, each fork thinner and shorter,
    // bending a little: a dendrite, a mycelium, a river delta, a family tree.
    const { x, y, length = 120, angle = -Math.PI / 2, depth = 5, spread = 0.55, shrink = 0.72, forks = 2 } = e;
    const out = [];
    const grow = (x0, y0, len, a, d) => {
      const bend = (random() - 0.5) * 0.5;
      const x1 = x0 + len * Math.cos(a);
      const y1 = y0 + len * Math.sin(a);
      const mid = [x0 + len * 0.5 * Math.cos(a + bend), y0 + len * 0.5 * Math.sin(a + bend)];
      out.push({ type: "path", d: smooth([[x0, y0], mid, [x1, y1]], false), stroke: e.stroke ?? "ink", fill: "none", weight: d >= depth - 1 ? (e.weight ?? "pen") : "fine", organic: true });
      if (d <= 1) {
        if (e.tips) out.push({ type: "circle", x: x1, y: y1, d: 5, stroke: e.tips, fill: e.tips, fillStyle: "solid", weight: "fine", organic: true });
        return;
      }
      const n = forks + (random() < 0.25 ? 1 : 0);
      for (let k = 0; k < n; k += 1) {
        const off = n === 1 ? 0 : -spread + (2 * spread * k) / (n - 1);
        grow(x1, y1, len * shrink * (0.85 + 0.3 * random()), a + off + (random() - 0.5) * 0.3, d - 1);
      }
    };
    grow(x, y, length, angle, depth);
    return out;
  }
  if (e.type === "cells") {
    // A colony: many small bodies packed into a region, each its own shape,
    // none quite touching: a tissue, a population, a crowd of units. `mark`
    // picks out one by its index.
    const { x, y, w, h, count = 24, r = 18 } = e;
    const placed = [];
    for (let tries = 0; placed.length < count && tries < count * 60; tries += 1) {
      const rr = r * (0.7 + 0.5 * random());
      const cx = x + rr + random() * (w - 2 * rr);
      const cy = y + rr + random() * (h - 2 * rr);
      if (placed.every((c) => Math.hypot(c.x - cx, c.y - cy) > (c.r + rr) * 1.08)) placed.push({ x: cx, y: cy, r: rr });
    }
    return placed.flatMap((c, i) => {
      const marked = i === e.mark;
      const body = { type: "path", d: smooth(blobPoints({ ...c, lobes: 3 + Math.floor(random() * 3), wobble: 0.2, angle: random() * Math.PI }, random), true),
        stroke: marked ? "ink" : e.stroke ?? "ink", fill: marked ? "vermilion" : e.fill ?? "none", fillStyle: marked ? "solid" : e.fillStyle ?? "hachure", hachureGap: 6, weight: marked ? "pen" : "fine", organic: true };
      const nucleus = e.nuclei ? [{ type: "path", d: smooth(blobPoints({ x: c.x + (random() - 0.5) * c.r * 0.4, y: c.y + (random() - 0.5) * c.r * 0.4, r: c.r * 0.3, lobes: 3, wobble: 0.15 }, random), true), stroke: e.stroke ?? "ink", fill: "none", weight: "fine", organic: true }] : [];
      return [body, ...nucleus];
    });
  }
  if (e.type === "lattice") {
    // A grid that has started to grow: nodes jittered off their places,
    // joined to their neighbours, some links missing: a chip, a crystal, a
    // network. `mark` picks out one node by its index.
    const { x, y, w, h, cols = 7, rows = 5, jitter = 0.18, missing = 0.15 } = e;
    const dx = w / (cols - 1);
    const dy = h / (rows - 1);
    const node = [];
    for (let j = 0; j < rows; j += 1) for (let i = 0; i < cols; i += 1) node.push([x + i * dx + (random() - 0.5) * dx * jitter * 2, y + j * dy + (random() - 0.5) * dy * jitter * 2]);
    const out = [];
    const link = (a, b) => { if (random() >= missing) out.push({ type: "line", x1: node[a][0], y1: node[a][1], x2: node[b][0], y2: node[b][1], stroke: e.stroke ?? "grey", weight: "fine", organic: true }); };
    for (let j = 0; j < rows; j += 1) for (let i = 0; i < cols; i += 1) {
      if (i < cols - 1) link(j * cols + i, j * cols + i + 1);
      if (j < rows - 1) link(j * cols + i, (j + 1) * cols + i);
    }
    node.forEach(([nx, ny], k) => out.push({ type: "circle", x: nx, y: ny, d: k === e.mark ? 18 : e.node ?? 9, stroke: "ink", fill: k === e.mark ? "vermilion" : e.fill ?? "blue", fillStyle: "solid", weight: "fine", organic: true }));
    return out;
  }
  if (e.type === "wave") {
    // An oscillation along a line: a signal, a rhythm. `decay` above 0 dies
    // away along it, below 0 grows.
    const { x, y, w, amplitude = 30, cycles = 4, decay = 0, phase = 0 } = e;
    const k = Math.max(40, cycles * 16);
    const pts = Array.from({ length: k + 1 }, (_, i) => {
      const f = i / k;
      return [x + w * f, y + amplitude * Math.exp(-decay * f * 3) * Math.sin(f * cycles * Math.PI * 2 + phase)];
    });
    return [{ ...e, type: "path", d: smooth(pts, false), fill: "none", organic: true }];
  }
  if (e.type === "field") {
    // A scatter of small marks, dense round `towards` (or even): particles,
    // a population, noise; `mark` picks out one.
    const { x, y, w, h, count = 120, towards = null, size = 4 } = e;
    const out = [];
    for (let i = 0; i < count; i += 1) {
      let px = x + random() * w;
      let py = y + random() * h;
      if (towards) {
        const pull = random() ** 0.6;
        px = towards.x + (px - towards.x) * pull;
        py = towards.y + (py - towards.y) * pull;
      }
      const marked = i === e.mark;
      out.push({ type: "circle", x: px, y: py, d: marked ? size * 3.5 : size * (0.7 + 0.6 * random()), stroke: marked ? "ink" : "none", fill: marked ? "vermilion" : e.stroke ?? "grey", fillStyle: "solid", weight: "fine", organic: true, roughness: 0.2 });
    }
    return out;
  }
  if (e.type === "rings") {
    // Ripples spreading from a point, fainter as they go: a disturbance
    // travelling, a signal broadcast, an influence fading with distance.
    const { x, y, r = 30, count = 5, gap = 22 } = e;
    return Array.from({ length: count }, (_, i) => ({
      type: "path", d: smooth(blobPoints({ x, y, r: r + i * gap, lobes: 6, wobble: 0.04 + 0.01 * i }, random), true),
      stroke: e.stroke ?? "blue", fill: "none", weight: i === 0 ? "pen" : "fine", opacity: Math.max(0.15, 1 - i / count), organic: true,
    }));
  }
  if (e.type === "strata") {
    // Layers laid one on another, each a wavy band: sediment, a stack of
    // abstractions, time. `fills` fills them in turn.
    const { x, y, w, h, layers = 5, swell = 10 } = e;
    const lines = Array.from({ length: layers + 1 }, (_, l) => {
      const y0 = y + (h * l) / layers;
      const ph = random() * Math.PI * 2;
      return Array.from({ length: 17 }, (_, i) => [x + (w * i) / 16, y0 + (l === 0 || l === layers ? 0.3 : 1) * swell * Math.sin((i / 16) * Math.PI * 2 * (1 + random() * 0.2) + ph)]);
    });
    const out = [];
    const fills = e.fills ?? [];
    for (let l = 0; l < layers; l += 1) {
      const fill = fills[l % Math.max(1, fills.length)];
      if (fill && fill !== "none") out.push({ type: "polygon", points: [...lines[l], ...[...lines[l + 1]].reverse()], stroke: "none", fill, fillStyle: e.fillStyle ?? "hachure", hachureGap: 7 + l, weight: "fine", organic: true });
    }
    for (const pts of lines) out.push({ type: "path", d: smooth(pts, false), stroke: e.stroke ?? "ink", fill: "none", weight: "fine", organic: true });
    return out;
  }
  return [e];
}

/** The organic forms a sketch may use, and the plain shapes. */
export const FORMS = ["blob", "trail", "flow", "spiral", "branch", "cells", "lattice", "wave", "field", "rings", "strata"];

/**
 * A sketch: { width (640), height, seed, roughness, elements: [...] }, each
 * element one of rect {x,y,w,h}, circle {x,y,d}, ellipse {x,y,w,h}, line and
 * arrow {x1,y1,x2,y2}, polygon and curve {points: [[x,y], …]}, path {d}, or
 * text {x,y,text,size,anchor,italic}; or one of the organic shapes: blob
 * {x,y,r,lobes,wobble,stretch,angle}, a grown, lumpy body; trail {points,
 * size,echoes}, a body moving along a path with fading echoes behind it;
 * flow {x,y,w,h,lines,swell,around:{x,y,r}}, streamlines parting round an
 * obstacle; spiral {x,y,r,turns}. Each takes `stroke` and `fill` as token
 * names (ink, blue, vermilion, grey, paper-light, none), `fillStyle`
 * (hachure, solid, cross-hatch, dots), `weight` (pen, fine, bold) and
 * `opacity` (0 to 1).
 */
export function sketch(spec) {
  const width = spec.width ?? HOUSE.canvas.width;
  const height = spec.height ?? 400;
  const gen = rough.generator();
  const base = { roughness: spec.roughness ?? HOUSE.rough.roughness, bowing: HOUSE.rough.bowing, seed: spec.seed ?? 1 };
  const out = [];
  const random = seeded(spec.seed ?? 1);
  const elements = (spec.elements ?? []).flatMap((e) => organic(e, random));
  for (const [i, e] of elements.entries()) {
    const mark = out.length;
    const options = {
      ...base,
      seed: base.seed + i,
      // The organic shapes are drawn with a steadier hand: grown, not scribbled.
      ...(e.organic ? { roughness: Math.min(base.roughness, e.roughness ?? 0.4), bowing: 0.4, disableMultiStroke: (e.weight ?? "pen") === "fine" } : {}),
      stroke: colour(e.stroke),
      strokeWidth: HOUSE.stroke[e.weight ?? "pen"] ?? HOUSE.stroke.pen,
      ...(e.fill && e.fill !== "none" ? { fill: colour(e.fill), fillStyle: e.fillStyle ?? "hachure", fillWeight: 1, hachureGap: e.hachureGap ?? 8 } : {}),
    };
    if (e.type === "text") {
      const size = Math.max(e.size ?? HOUSE.canvas.min_label, HOUSE.canvas.min_label);
      out.push(`<text x="${e.x}" y="${e.y}" font-size="${size}" fill="${colour(e.colour ?? e.stroke)}" text-anchor="${e.anchor ?? "start"}"${e.italic ? ' font-style="italic"' : ""}>${escape(e.text)}</text>`);
      continue;
    }
    let drawable;
    if (e.type === "rect") drawable = gen.rectangle(e.x, e.y, e.w, e.h, options);
    else if (e.type === "circle") drawable = gen.circle(e.x, e.y, e.d, options);
    else if (e.type === "ellipse") drawable = gen.ellipse(e.x, e.y, e.w, e.h, options);
    else if (e.type === "line" || e.type === "arrow") drawable = gen.line(e.x1, e.y1, e.x2, e.y2, options);
    else if (e.type === "polygon") drawable = gen.polygon(e.points, options);
    else if (e.type === "curve") drawable = gen.curve(e.points, options);
    else if (e.type === "path") drawable = gen.path(e.d, options);
    else throw new Error(`element ${i}: no such shape as ${e.type}`);
    for (const p of gen.toPaths(drawable)) {
      out.push(`<path d="${p.d}" stroke="${p.stroke}" stroke-width="${p.strokeWidth}" fill="${p.fill ?? "none"}" stroke-linecap="round" stroke-linejoin="round"/>`);
    }
    if (e.type === "arrow") {
      const angle = Math.atan2(e.y2 - e.y1, e.x2 - e.x1);
      const head = (a) => [e.x2 - 14 * Math.cos(angle + a), e.y2 - 14 * Math.sin(angle + a)];
      for (const p of gen.toPaths(gen.linearPath([head(0.45), [e.x2, e.y2], head(-0.45)], options))) {
        out.push(`<path d="${p.d}" stroke="${p.stroke}" stroke-width="${p.strokeWidth}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
      }
    }
    if (e.opacity != null && e.opacity < 1) out.splice(mark, 0, `<g opacity="${Math.max(0, e.opacity)}">`), out.push("</g>");
  }
  // What it was drawn with, for the lab's record of its pictures (settle,
  // "Pictures lately"): the organic forms used, and the composition if it
  // came from one.
  const forms = [...new Set((spec.elements ?? []).map((e) => e.type).filter((t) => FORMS.includes(t)))].sort();
  const composition = /^[a-z-]+$/.test(String(spec.composition ?? "")) ? ` data-composition="${spec.composition}"` : "";
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" font-family="${escape(HOUSE.font.sans)}" data-forms="${forms.join(" ")}"${composition}>`,
    ...out,
    "</svg>",
    "",
  ].join("\n");
}

/**
 * Compositions (STYLE.md, "Plates"): eight kinds of picture, each a complete
 * starting plate in a few lines, built from different forms, so that a shift
 * can always get a sound picture quickly and the lab's pictures don't keep
 * returning to one scene. The seed moves things about; the shift then makes
 * it say its note's idea: what is marked, what moves, what is left out.
 */
export const COMPOSITIONS = {
  colony: "many similar bodies packed together, one different: a population, a tissue, an outlier",
  growth: "a form branching as it grows, one tip marked: search, development, a tree of options",
  network: "a grid that has started to grow, a signal spreading from one node: a chip, a crystal, connectivity",
  signal: "oscillations dying, holding and growing, one above the others: rhythm, stability, gain",
  swarm: "a scatter of particles drawn to one place: convergence, a population, an attractor",
  ripple: "a disturbance spreading out, reaching what lies around it: influence, a wave, a broadcast",
  strata: "layers laid one on another, something reaching down through them: history, stacks, depth",
  specimen: "one body studied up close, in the current that moves it: a single system, a mechanism",
};

/** A starting plate of one composition: a sketch spec, seeded. */
export function compose(kind, seed = 1) {
  if (!COMPOSITIONS[kind]) throw new Error(`no such composition as ${kind}: ${Object.keys(COMPOSITIONS).join(", ")}`);
  const random = seeded(seed * 7 + 3);
  const j = (v, by) => Math.round(v + (random() - 0.5) * 2 * by);
  const W = 640;
  const base = { width: W, height: 360, seed, roughness: 0.7, composition: kind };
  if (kind === "specimen") {
    const cx = j(300, 40);
    const cy = j(180, 20);
    return { ...base, elements: [
      { type: "flow", x: 20, y: 40, w: 600, h: 280, lines: 8, swell: 7, around: { x: cx, y: cy, r: 70 }, stroke: "grey" },
      { type: "blob", x: cx, y: cy, r: 56, lobes: 5, wobble: 0.26, stroke: "ink", fill: "blue", fillStyle: "hachure", hachureGap: 7, cilia: 16, angle: 3.1 },
      { type: "blob", x: cx + 30, y: cy - 8, r: 12, lobes: 3, wobble: 0.2, stroke: "ink", fill: "vermilion", fillStyle: "solid" },
    ] };
  }
  if (kind === "colony") {
    return { ...base, elements: [
      { type: "blob", x: j(270, 20), y: 180, r: 150, lobes: 4, wobble: 0.12, stretch: 1.35, stroke: "grey", weight: "fine" },
      { type: "cells", x: 110, y: 70, w: 330, h: 220, count: 26, r: 18, stroke: "ink", fill: "blue", fillStyle: "hachure", nuclei: true, mark: 3 },
      { type: "trail", points: [[440, 200], [490, 180], [540, 190], [590, j(160, 20)]], size: 22, echoes: 3, fill: "blue", fillStyle: "hachure" },
    ] };
  }
  if (kind === "growth") {
    const x = j(320, 60);
    return { ...base, height: 380, elements: [
      { type: "flow", x: 20, y: 300, w: 600, h: 60, lines: 3, swell: 4, stroke: "grey" },
      { type: "branch", x, y: 330, length: 90, depth: 6, spread: 0.5, shrink: 0.74, stroke: "ink", tips: "grey" },
      { type: "blob", x: x + j(60, 40), y: j(70, 15), r: 13, lobes: 3, wobble: 0.2, stroke: "ink", fill: "vermilion", fillStyle: "solid" },
    ] };
  }
  if (kind === "network") {
    const cols = 8;
    const rows = 5;
    const mark = 1 * cols + 2 + Math.floor(random() * 3);
    const nx = 80 + (mark % cols) * (480 / (cols - 1));
    const ny = 70 + Math.floor(mark / cols) * (220 / (rows - 1));
    return { ...base, elements: [
      { type: "rings", x: nx, y: ny, r: 24, count: 5, gap: 34, stroke: "blue" },
      { type: "lattice", x: 80, y: 70, w: 480, h: 220, cols, rows, jitter: 0.2, missing: 0.18, stroke: "grey", fill: "blue", mark },
    ] };
  }
  if (kind === "signal") {
    return { ...base, elements: [
      { type: "wave", x: 50, y: 90, w: 540, amplitude: 34, cycles: 5, decay: 0.8, stroke: "grey", weight: "fine" },
      { type: "wave", x: 50, y: 185, w: 540, amplitude: 22, cycles: 5, decay: 0, phase: 1, stroke: "blue", weight: "pen" },
      { type: "wave", x: 50, y: 270, w: 540, amplitude: 18, cycles: 5, decay: -0.25, phase: 1.3, stroke: "ink", weight: "pen" },
      // On the growing wave's last crest.
      { type: "circle", x: 590, y: Math.round(270 + 18 * Math.exp(0.75) * Math.sin(5 * Math.PI * 2 + 1.3)), d: 16, stroke: "ink", fill: "vermilion", fillStyle: "solid" },
    ] };
  }
  if (kind === "swarm") {
    const at = { x: j(430, 60), y: j(180, 40) };
    return { ...base, elements: [
      { type: "spiral", x: at.x, y: at.y, r: 46, turns: 2.4, stroke: "blue", weight: "fine" },
      { type: "field", x: 30, y: 30, w: 580, h: 300, count: 110, towards: at, size: 5, stroke: "grey", mark: 7 },
    ] };
  }
  if (kind === "ripple") {
    const at = { x: j(220, 50), y: j(190, 30) };
    return { ...base, elements: [
      { type: "rings", x: at.x, y: at.y, r: 22, count: 7, gap: 30, stroke: "blue" },
      { type: "blob", x: at.x, y: at.y, r: 13, lobes: 3, wobble: 0.2, stroke: "ink", fill: "vermilion", fillStyle: "solid" },
      { type: "cells", x: 430, y: 60, w: 180, h: 240, count: 7, r: 20, stroke: "ink", fill: "none", nuclei: true },
    ] };
  }
  // strata
  const x = j(380, 80);
  return { ...base, elements: [
    { type: "strata", x: 30, y: 110, w: 580, h: 230, layers: 5, swell: 9, stroke: "ink", fills: ["none", "blue", "none", "grey", "none"] },
    { type: "branch", x, y: 60, length: 70, angle: Math.PI / 2, depth: 5, spread: 0.45, shrink: 0.8, stroke: "ink" },
    { type: "blob", x: x + j(0, 30), y: 50, r: 16, lobes: 4, wobble: 0.22, stroke: "ink", fill: "vermilion", fillStyle: "solid" },
  ] };
}

/** CSV text as rows of cells: commas, quoted fields with "" for a quote. */
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  const t = String(text).replace(/\r\n?/g, "\n");
  for (let i = 0; i < t.length; i += 1) {
    const ch = t[i];
    if (quoted) {
      if (ch === '"' && t[i + 1] === '"') { cell += '"'; i += 1; } else if (ch === '"') quoted = false; else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(cell.trim()); cell = ""; } else if (ch === "\n") { row.push(cell.trim()); rows.push(row); row = []; cell = ""; } else cell += ch;
  }
  if (cell.trim() || row.length) { row.push(cell.trim()); rows.push(row); }
  return rows.filter((r) => r.some((c) => c));
}

/**
 * A table in the house style (STYLE.md, "Figures"): the first row the
 * header; numbers right-aligned, words left; ink on rules, crisp, not
 * hand-drawn, since a table is read, not looked at. `mark` (a body row,
 * from 1) gets the vermilion bar: the row to look at. It fits a 640-wide
 * column at the house's smallest text, or says what to cut.
 */
export function table(rows, { mark = null, note = null } = {}) {
  if (rows.length < 2) throw new Error("a table needs a header and at least one row");
  const cols = Math.max(...rows.map((r) => r.length));
  if (rows.length > 15) throw new Error(`${rows.length - 1} rows: at most 14 in a table; a chart shows more`);
  const size = HOUSE.canvas.min_label;
  const pad = 14;
  const charW = (cell, bold) => [...String(cell)].reduce((n, ch) => n + (/[0-9.,%$+−-]/.test(ch) ? 0.6 : /[A-Z]/.test(ch) ? 0.66 : /[il.,:;' ]/.test(ch) ? 0.3 : 0.53), 0) * size * (bold ? 1.06 : 1);
  const widths = Array.from({ length: cols }, (_, c) => Math.ceil(Math.max(...rows.map((r, i) => charW(r[c] ?? "", i === 0))) + pad * 2));
  const width = 16 + widths.reduce((a, b) => a + b, 0);
  if (width > HOUSE.canvas.width) throw new Error(`it needs ${width} units across, more than the ${HOUSE.canvas.width} of a column: fewer columns, shorter headers or numbers rounded, or a chart`);
  const numeric = Array.from({ length: cols }, (_, c) => rows.slice(1).every((r) => !r[c] || /^(?:[—–-]|n\/a)$/i.test(r[c]) || /^[−+-]?[$£€]?[\d.,]+\s*[%×x]?[A-Za-z]{0,3}$/.test(r[c])));
  const rowH = size * 1.8;
  const top = 8;
  const height = Math.ceil(top + rowH * rows.length + 12 + (note ? size * 1.6 : 0));
  const out = [];
  rows.forEach((r, i) => {
    const y = top + rowH * (i + 0.68);
    if (i > 0 && i === mark) out.push(`<rect x="2" y="${f1(top + rowH * i + 6)}" width="5" height="${f1(rowH - 12)}" fill="${C.vermilion}"/>`);
    let x = 16;
    for (let c = 0; c < cols; c += 1) {
      const right = numeric[c] && i > 0;
      const tx = right ? x + widths[c] - pad : x + pad;
      out.push(`<text x="${f1(tx)}" y="${f1(y)}" font-size="${size}" fill="${i === 0 ? C.ink : C["ink-soft"]}"${i === 0 ? ' font-weight="600"' : ""}${right ? ' text-anchor="end"' : ""}${right ? ' font-variant-numeric="tabular-nums"' : ""}>${escape(r[c] ?? "")}</text>`);
      x += widths[c];
    }
    const ry = top + rowH * (i + 1);
    if (i === 0) out.push(`<line x1="16" y1="${f1(ry)}" x2="${width}" y2="${f1(ry)}" stroke="${C.ink}" stroke-width="1.5"/>`);
    else if (i < rows.length - 1) out.push(`<line x1="16" y1="${f1(ry)}" x2="${width}" y2="${f1(ry)}" stroke="${C.rule}" stroke-width="1"/>`);
  });
  out.push(`<line x1="16" y1="${f1(top + rowH * rows.length)}" x2="${width}" y2="${f1(top + rowH * rows.length)}" stroke="${C.ink}" stroke-width="1"/>`);
  if (note) out.push(`<text x="16" y="${f1(top + rowH * rows.length + size * 1.4)}" font-size="${size}" fill="${C.grey}" font-style="italic">${escape(note)}</text>`);
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" font-family="${escape(HOUSE.font.sans)}" data-forms="table">`,
    ...out,
    "</svg>",
    "",
  ].join("\n");
}

/** What a plate was drawn with: { forms: "a b", composition } from its SVG, or null for one drawn otherwise. */
export function plateMarks(bytes) {
  const head = String(bytes).slice(0, 2000).match(/<svg\b[^>]*>/i)?.[0] ?? "";
  const forms = head.match(/\sdata-forms="([a-z ]*)"/)?.[1];
  if (forms == null) return null;
  return { forms, composition: head.match(/\sdata-composition="([a-z-]+)"/)?.[1] ?? null };
}

/**
 * Plates that repeat a recent one: the same composition as the last, or the
 * same set of forms as any of the last `window`. `recent`: state/plates.jsonl,
 * oldest first; `plate`: { note, forms, composition }.
 */
export function repeats(plate, recent, window = 6) {
  const last = recent.slice(-window);
  // Art says how it was made (picture.json's made_with): the same way as the
  // last art is a repeat, however different the result.
  const lastArt = [...recent].reverse().find((r) => r.kind === "art" && r.made_with);
  if (plate.made_with && lastArt && lastArt.made_with.toLowerCase() === plate.made_with.toLowerCase()) return `is made the same way as ${lastArt.note}'s (${plate.made_with})`;
  if (plate.composition && last.at(-1)?.composition === plate.composition) return `is a ${plate.composition} again, like ${last.at(-1).note}'s`;
  const same = plate.forms && [...last].reverse().find((r) => r.forms === plate.forms);
  return same ? `is drawn with the same forms (${plate.forms}) as ${same.note}'s` : null;
}

/** The composition to suggest next: the one used least recently (never used first), in COMPOSITIONS' order. */
export function nextComposition(recent) {
  const lastUse = (k) => recent.map((r) => r.composition).lastIndexOf(k);
  return Object.keys(COMPOSITIONS).map((k, i) => ({ k, at: lastUse(k), i })).sort((a, b) => a.at - b.at || a.i - b.i)[0].k;
}

/** A Mermaid diagram, drawn by pele with the house colours and face baked in. */
export function diagram(mermaid) {
  // Large enough text, and narrow enough to turn a long flow top-to-bottom
  // rather than shrink it past reading on a phone.
  const { svg } = pele(mermaid, { fontSize: 22, maxWidth: 480, autoDirection: true });
  const theme = {
    bg: C.paper, fg: C.ink, muted: C.grey, line: C.ink, surface: C["paper-light"],
    "surface-alt": C["paper-light"], border: C.grey, accent: C.blue, font: HOUSE.font.sans,
    "font-mono": "ui-monospace, Menlo, monospace", radius: "3px",
  };
  // Every var(--pele-x, fallback) becomes the house's value, so the drawing
  // needs no stylesheet and carries no colour of its own.
  return `${svg.replace(/var\(--pele-([a-z0-9-]+),\s*([^()]*(?:\([^()]*\))?[^()]*)\)/g, (whole, name, fallback) => {
    if (/^series-\d$/.test(name)) return HOUSE.series[(Number(name.slice(7)) - 1) % HOUSE.series.length];
    return theme[name] ?? fallback;
  })}\n`;
}

const HEX = /#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi;
const PHONE = 343; // a phone's column, in CSS pixels (390 less the gutters)
const norm = (hex) => (hex.length === 4 ? `#${[...hex.slice(1)].map((c) => c + c).join("")}` : hex).toLowerCase();

/** PNG width and height, from its header. */
function pngSize(bytes) {
  if (bytes.length < 24 || bytes.readUInt32BE(0) !== 0x89504e47) return null;
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

/** A filled rectangle under most of the drawing: a background. */
function backgroundIn(text, size) {
  for (const [rect] of text.matchAll(/<rect\b[^>]*>/gi)) {
    const attr = (name) => rect.match(new RegExp(`\\s${name}="([^"]*)"`, "i"))?.[1];
    const fill = (attr("fill") ?? rect.match(/fill:\s*([^;"]+)/i)?.[1] ?? "#000").trim().toLowerCase();
    if (fill === "none" || fill === "transparent" || attr("fill-opacity") === "0") continue;
    const len = (v, whole) => (v == null ? 0 : v.endsWith("%") ? (parseFloat(v) / 100) * whole : parseFloat(v));
    if (len(attr("width"), size.width) * len(attr("height"), size.height) >= 0.8 * size.width * size.height) return true;
  }
  return false;
}

/** An SVG's drawing size, from its viewBox or its width and height. */
export function svgSize(text) {
  const box = text.match(/<svg\b[^>]*\sviewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)\s*"/i);
  if (box) return { width: Number(box[1]), height: Number(box[2]) };
  const w = text.match(/<svg\b[^>]*\swidth="([\d.]+)/i)?.[1];
  const h = text.match(/<svg\b[^>]*\sheight="([\d.]+)/i)?.[1];
  return w && h ? { width: Number(w), height: Number(h) } : null;
}

/**
 * An image's kind, by its file name (STYLE.md): `fig-` a chart, table or
 * diagram; `gist-` the agent's own drawing of a note's meaning; `art-`
 * open-ended art; `plate-` the older illustrations.
 */
export function imageKind(name) {
  const base = String(name).replace(/^.*\//, "");
  return base.startsWith("art-") ? "art" : base.startsWith("gist-") ? "gist" : base.startsWith("plate-") ? "plate" : "figure";
}

/**
 * The house rules for one image file. Returns { kind, width, height, problems }:
 * no problems means it may be published. SVG: safe (no script, no event
 * handlers, no foreign content, nothing fetched from elsewhere), house
 * colours only, no vermilion text, no text smaller than 20 units on a 640
 * canvas (in proportion), a size; PNG: at most 1600 pixels across.
 */
export function checkImage(bytes, name) {
  const ext = extname(name).toLowerCase();
  const problems = [];
  const kind = imageKind(name);
  // Art is shown as it was made, on its own ground, on both pages (STYLE.md,
  // "Art"): no palette, no rule against a background, more room. Everything
  // else is drawn for the light page and turned over on the dark.
  const art = kind === "art";
  if (ext === ".png") {
    const size = pngSize(bytes);
    if (!size) return { kind, problems: ["isn't a PNG"] };
    const most = art ? 2_000_000 : 800_000;
    if (bytes.length > most) problems.push(`is ${Math.round(bytes.length / 1000)} KB; a PNG is at most ${most / 1000} KB`);
    if (size.width > 1600) problems.push(`is ${size.width} pixels across; at most 1600`);
    if (art) return { kind, ...size, problems };
    // On the dark page an image is turned over (STYLE.md, "Colour"), and an
    // opaque ground would become a slab: a PNG needs an alpha channel.
    const colourType = bytes[25];
    if (colourType !== 4 && colourType !== 6 && !bytes.includes(Buffer.from("tRNS"))) problems.push("has no transparency: save it on a transparent ground, so the dark page shows through");
    return { kind, ...size, problems };
  }
  if (ext !== ".svg") return { kind, problems: [`is ${ext || "untyped"}; images are SVG, or PNG for what can't be drawn`] };
  const text = bytes.toString("utf8");
  const mostSvg = art ? 800_000 : 300_000;
  if (bytes.length > mostSvg) problems.push(`is ${Math.round(bytes.length / 1000)} KB; ${art ? "art as SVG" : "an SVG"} is at most ${mostSvg / 1000} KB`);
  if (/<script\b/i.test(text)) problems.push("has a script");
  if (/\son[a-z]+\s*=/i.test(text)) problems.push("has an event handler");
  if (/<foreignObject\b/i.test(text)) problems.push("has foreign content");
  if (/<image\b/i.test(text)) problems.push("embeds another image");
  if (/(?:href|src)\s*=\s*["'](?!#)/i.test(text) || /url\(\s*["']?(?!#)/i.test(text) || /@import/i.test(text)) problems.push("fetches something from elsewhere");
  const size = svgSize(text);
  if (!size) problems.push("has no size (a viewBox, or a width and a height)");
  if (art) return { kind, ...(size ?? {}), problems: [...new Set(problems)] };
  if (size && backgroundIn(text, size)) problems.push("has a background: draw on nothing, so on the dark page it doesn't become a slab of light (STYLE.md, \"Colour\")");
  const allowed = new Set(Object.values(C).map(norm));
  const strays = [...new Set((text.match(HEX) ?? []).map(norm))].filter((hex) => !allowed.has(hex) && hex !== "#ffffff" && hex !== "#000000");
  if (strays.length) problems.push(`uses colours outside the house palette: ${strays.join(", ")}`);
  if ((text.match(HEX) ?? []).some((hex) => norm(hex) === "#000000" || norm(hex) === "#ffffff") && !/fill(?:-opacity)?="?(?:none|0)/.test("")) {
    // Pure black and white creep in from tools' defaults; the house ink and paper replace them.
    if ((text.match(/#000000\b|#000\b/gi) ?? []).length) problems.push("uses pure black: use the house ink, #1a1a1a");
  }
  for (const t of text.matchAll(/<text\b([^>]*)>/gi)) {
    if (new RegExp(C.vermilion, "i").test(t[1])) problems.push("sets text in vermilion: it's for marks and lines, never text");
  }
  if (size) {
    // On a phone the column is about 343 pixels: a wider drawing shrinks to
    // fit, a narrower one shows at its own size. The smallest text must
    // still come out at what 20 units on a 640 canvas does (about 11 px).
    const sizes = [...text.matchAll(/font-size(?:="|:\s*)([\d.]+)(?:px)?/gi), ...text.matchAll(/font:\s*(?:italic\s+|bold\s+|\d{3}\s+)*([\d.]+)px/gi)].map((m) => Number(m[1]));
    const least = Math.min(...sizes);
    const onPhone = (units) => units * Math.min(1, PHONE / size.width);
    const needed = onPhone.call(null, 0) + (HOUSE.canvas.min_label * PHONE) / HOUSE.canvas.width;
    if (sizes.length && onPhone(least) < needed - 0.01) {
      problems.push(`has text at ${least} on a ${size.width}-wide drawing, ${onPhone(least).toFixed(1)} px on a phone: at least ${Math.ceil((needed * Math.max(size.width, PHONE)) / PHONE)}, or it can't be read`);
    }
  }
  return { kind, ...(size ?? {}), problems: [...new Set(problems)] };
}

/**
 * An SVG as a PNG, 1280 pixels across (a desktop at 2×), as it will look on
 * both of the site's pages: on the light one, and below it on the dark one,
 * turned over the way the site's stylesheet turns it (invert, then rotate
 * the hues half way round).
 */
export function look(svgText) {
  const size = svgSize(svgText) ?? { width: 640, height: 400 };
  const inner = svgText.replace(/^[\s\S]*?<svg\b[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  const W = size.width + 48;
  const H = size.height + 48;
  const framed = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-24 -24 ${W} ${2 * H}" width="${W}" height="${2 * H}">`
    + `<defs><filter id="dark" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="-1 0 0 0 1 0 -1 0 0 1 0 0 -1 0 1 0 0 0 1 0"/><feColorMatrix type="hueRotate" values="180"/></filter></defs>`
    + `<rect x="-24" y="-24" width="${W}" height="${H}" fill="${C.paper}"/>`
    + `<rect x="-24" y="${H - 24}" width="${W}" height="${H}" fill="${HOUSE.dark?.paper ?? "#0f1a28"}"/>`
    + `<svg x="0" y="0" width="${size.width}" height="${size.height}" viewBox="0 0 ${size.width} ${size.height}">${inner}</svg>`
    + `<g filter="url(#dark)"><svg x="0" y="${H}" width="${size.width}" height="${size.height}" viewBox="0 0 ${size.width} ${size.height}">${inner}</svg></g>`
    + "</svg>";
  return new Resvg(framed, { fitTo: { mode: "width", value: 1280 }, font: { loadSystemFonts: true, defaultFontFamily: "DejaVu Sans" } }).render().asPng();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [command, input, output] = process.argv.slice(2);
  try {
    if (command === "compose") {
      // node tools/figure.mjs compose <kind> <seed> <out.json>, or compose to list them
      const [kind, seed, out] = process.argv.slice(3);
      if (!kind) { console.log(Object.entries(COMPOSITIONS).map(([k, v]) => `${k}: ${v}`).join("\n")); process.exit(0); }
      if (!out) throw new Error("usage: compose <kind> <seed> <out.json>");
      writeFileSync(out, `${JSON.stringify(compose(kind, Number(seed) || 1), null, 1)}\n`);
      console.log(`${out}: a ${kind} to start from; make it say the note's idea, then sketch and look at it`);
      process.exit(0);
    }
    if (command === "table" && input && output) {
      // node tools/figure.mjs table data.csv fig-table.svg [--mark N] [--note "Source: …"]
      const rest = process.argv.slice(5);
      const opt = (k) => (rest.includes(k) ? rest[rest.indexOf(k) + 1] : null);
      writeFileSync(output, table(parseCsv(readFileSync(input, "utf8")), { mark: opt("--mark") ? Number(opt("--mark")) : null, note: opt("--note") }));
    } else if (command === "sketch" && input && output) writeFileSync(output, sketch(JSON.parse(readFileSync(input, "utf8"))));
    else if (command === "diagram" && input && output) writeFileSync(output, diagram(readFileSync(input, "utf8")));
    else if (command === "look" && input && output) {
      writeFileSync(output, look(readFileSync(input, "utf8")));
      console.log(`${output}: open it and look, on the light page above and the dark one below — is it clear, is it beautiful, does it say one thing?`);
      process.exit(0);
    } else if (command === "check" && input) {
      const { kind, width, height, problems } = checkImage(readFileSync(input), input);
      console.log(problems.length ? `${input}: ${problems.join("; ")}` : `${input}: a ${kind}, ${width}×${height}, in the house style`);
      process.exit(problems.length ? 1 : 0);
    } else {
      console.error("usage: node tools/figure.mjs compose [<kind> <seed> <out.json>] | table <data.csv> <fig-….svg> [--mark N] [--note T] | sketch <spec.json> <out.svg> | diagram <in.mmd> <out.svg> | check <image> | look <image.svg> <out.png>");
      process.exit(2);
    }
    if (command !== "check") {
      const { problems } = checkImage(readFileSync(output), output);
      console.log(problems.length ? `${output}: written, but ${problems.join("; ")}` : `${output}: written, in the house style`);
    }
  } catch (error) {
    console.error(`figure: ${error.message}`);
    process.exit(1);
  }
}
