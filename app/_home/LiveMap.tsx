"use client";

import { useEffect, useRef, useState } from "react";
import type { ExpressionSpecification, GeoJSONSource, Map as MapLibre, StyleSpecification } from "maplibre-gl";
import { roadLegs } from "@/lib/roadLegs";
import s from "../home.module.css";

type LngLat = [number, number];
const STOPS: { name: string; at: LngLat }[] = [
  { name: "Philadelphia", at: [-75.1652, 39.9526] },
  { name: "New York", at: [-73.9855, 40.752] },
  { name: "Newark Airport", at: [-74.1745, 40.6955] },
  { name: "Atlantic City", at: [-74.4329, 39.3643] },
  { name: "PHL Airport", at: [-75.2424, 39.8844] },
  { name: "Wilmington", at: [-75.5466, 39.7391] },
];
const DWELL = 7000; // time over each city
const FLIGHT = 5200; // time to fly to the next one
const STYLE_URL = "https://tiles.openfreemap.org/styles/dark"; // free, no key; needs the credit line below
const BIG: Record<string, number> = { motorway: 4, trunk: 3, primary: 2, secondary: 1.2 };
const M_PER_DEG = 111320;

/** The night-city look: quiet streets, main roads glowing in the brand cream. */
function restyle(style: StyleSpecification): StyleSpecification {
  const roads = (classes: string[]) => ["match", ["get", "class"], classes, true, false];
  const line = (id: string, classes: string[], paint: object) =>
    ({ id, type: "line", source: "openmaptiles", "source-layer": "transportation", filter: roads(classes), paint, layout: { "line-cap": "round", "line-join": "round" } });
  const width = (at9: number, at14: number) => ["interpolate", ["linear"], ["zoom"], 9, at9, 14, at14];
  const layers = style.layers
    .filter((l) => !/oneway|railway|path|boundary|pier|wood|ice|glacier|shaded|ne2|highway_name_other/.test(l.id))
    .map((l) => {
      const paint = { ...(l.paint as object) } as Record<string, unknown>;
      if (l.id === "highway_minor") paint["line-color"] = "#232322";
      if (l.id === "highway_major_inner") paint["line-color"] = "#33312e";
      if (l.id === "highway_motorway_inner") paint["line-color"] = "#3d3a36";
      if (l.id.startsWith("place_")) { paint["text-color"] = "#8f8a81"; paint["text-halo-color"] = "rgba(5,5,5,.8)"; }
      if (l.id === "water" || l.id === "waterway") paint[l.type === "fill" ? "fill-color" : "line-color"] = "#17181a";
      return { ...l, paint };
    });
  // Above every road, below the road and place names.
  layers.splice(layers.findLastIndex((l) => l.type === "line") + 1, 0,
    line("glow", ["motorway", "trunk", "primary"], { "line-color": "#ece6db", "line-opacity": ["match", ["get", "class"], "motorway", 0.34, "trunk", 0.26, 0.11], "line-width": width(1.6, 6), "line-blur": 3 }) as never,
    line("core", ["motorway", "trunk"], { "line-color": "#fff6e6", "line-opacity": 0.45, "line-width": width(0.5, 1.4) }) as never);
  return { ...style, layers: layers as StyleSpecification["layers"] };
}

/** A gentle arc from a to b, for the line that shoots ahead to the next city. */
function arc(a: LngLat, b: LngLat): LngLat[] {
  const c = [(a[0] + b[0]) / 2 - (b[1] - a[1]) * 0.18, (a[1] + b[1]) / 2 + (b[0] - a[0]) * 0.14];
  return Array.from({ length: 65 }, (_, i) => {
    const t = i / 64, u = 1 - t;
    return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
  });
}

const LEG_ENDS = [
  ["Center City", "PHL Airport"], ["Philadelphia", "New York"], ["New York", "Philadelphia"], ["Philadelphia", "Newark Airport"],
  ["Philadelphia", "JFK Airport"], ["Wilmington", "PHL Airport"], ["Philadelphia", "Princeton"], ["Philadelphia", "Atlantic City"], ["SoHo", "Philadelphia"],
];
const PRICE_LEG = roadLegs.length - 1;

type Pad = { left: number; right: number; top: number; bottom: number };
/** Camera that shows a whole route inside the padded part of the screen, at a given bearing. */
function frame(pts: LngLat[], W: number, H: number, pad: Pad, bearing: number) {
  const rad = (bearing * Math.PI) / 180, cos = Math.cos(rad), sin = Math.sin(rad);
  let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
  for (const [lng, lat] of pts) {
    const mx = (lng + 180) / 360, my = 0.5 - Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) / (2 * Math.PI);
    const x = mx * cos + my * sin, y = -mx * sin + my * cos;
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, mx = cx * cos - cy * sin, my = cx * sin + cy * cos;
  const w = Math.max(200, W - pad.left - pad.right - 190), h = Math.max(200, H - pad.top - pad.bottom - 150);
  const zoom = Math.min(12, Math.log2(Math.min(w / (512 * (x1 - x0)), h / (512 * (y1 - y0) * 0.8))));
  const center: LngLat = [mx * 360 - 180, (Math.atan(Math.exp((0.5 - my) * 2 * Math.PI)) * 360) / Math.PI - 90];
  return { center, zoom };
}

/** Bright head at p (0 to 1) with a tail fading out behind it. */
function comet(p: number, alpha: number): ExpressionSpecification {
  const head = Math.min(0.998, Math.max(0.002, p)), tail = Math.max(0.0005, head - 0.45);
  return ["interpolate", ["linear"], ["line-progress"], 0, "rgba(255,246,230,0)", tail, "rgba(255,246,230,0)", head, `rgba(255,250,240,${alpha})`, head + 0.001, "rgba(255,246,230,0)"];
}

/** The road drawn so far: solid up to p, nothing after. */
const drawn = (p: number): ExpressionSpecification => {
  const e = Math.min(0.998, Math.max(0.001, p));
  return ["interpolate", ["linear"], ["line-progress"], 0, "rgba(236,230,219,.85)", e, "rgba(236,230,219,.85)", e + 0.001, `rgba(236,230,219,${p >= 1 ? 0.85 : 0})`];
};

type Mark = { at: LngLat; label?: string };
type Road = { pts: LngLat[]; w: number };
type Path = { pts: LngLat[]; cum: number[]; len: number; w: number };
type Car = { path: Path; d: number; speed: number; tail: number; glow: number };

/** Light trails that follow the real streets on the map, plus city lights and a pulse on the current stop. */
function traffic(map: MapLibre, canvas: HTMLCanvasElement, phone: boolean) {
  const ctx = canvas.getContext("2d")!;
  let W = 0, H = 0, near: Road[] = [], ends = new Map<string, Road[]>(), cars: Car[] = [], last = 0;
  let city = STOPS[0].at, marks: Mark[] = [{ at: city }];
  const lights = Array.from({ length: phone ? 90 : 220 }, (_, i) => {
    const a = Math.random() * 6.283, d = Math.random() ** 1.8 * 0.16;
    return { dx: Math.cos(a) * d * 1.3, dy: Math.sin(a) * d, r: 0.5 + Math.random(), phase: Math.random() * 6.283, big: i % 14 === 0 };
  });
  const spark = document.createElement("canvas");
  spark.width = spark.height = 48;
  const sc = spark.getContext("2d")!, g = sc.createRadialGradient(24, 24, 0, 24, 24, 24);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.12, "rgba(255,248,235,.95)"); g.addColorStop(0.3, "rgba(255,238,210,.3)"); g.addColorStop(1, "rgba(255,238,210,0)");
  sc.fillStyle = g; sc.fillRect(0, 0, 48, 48);
  const glow = (x: number, y: number, size: number, alpha: number) => { ctx.globalAlpha = alpha; ctx.drawImage(spark, x - size / 2, y - size / 2, size, size); };

  const resize = () => {
    const dpr = Math.min(phone ? 1.5 : 2, devicePixelRatio || 1);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const seen = (p: { x: number; y: number }, m = 0) => p.x > -m && p.y > -m && p.x < W + m && p.y < H + m;
  const key = (p: LngLat) => p[0].toFixed(4) + p[1].toFixed(4);
  const gap = (a: LngLat, b: LngLat) => Math.hypot((b[0] - a[0]) * 0.766, b[1] - a[1]) * M_PER_DEG;

  function loadRoads() {
    const found: Road[] = [], dupes = new Set<string>();
    ends = new Map();
    for (const f of map.querySourceFeatures("openmaptiles", { sourceLayer: "transportation" })) {
      const w = BIG[f.properties.class as string];
      if (!w || f.properties.ramp) continue;
      const lines = f.geometry.type === "LineString" ? [f.geometry.coordinates] : f.geometry.type === "MultiLineString" ? f.geometry.coordinates : [];
      for (const pts of lines as LngLat[][]) {
        const a = key(pts[0]), b = key(pts[pts.length - 1]);
        if (pts.length < 2 || dupes.has(a + b)) continue;
        dupes.add(a + b);
        const road = { pts, w };
        found.push(road);
        for (const k of [a, b]) ends.get(k)?.push(road) ?? ends.set(k, [road]);
      }
    }
    near = found.filter((r) => seen(map.project(r.pts[r.pts.length >> 1]), 40));
  }

  /** Joins connected roads, straightest first, so a light drives on instead of stopping at a junction. */
  function route(): Path | null {
    if (!near.length) return null;
    let pick = near[0], best = -1;
    for (let i = 0; i < 4; i++) { const r = near[(Math.random() * near.length) | 0], v = Math.random() * r.w; if (v > best) { best = v; pick = r; } }
    const pts = Math.random() < 0.5 ? [...pick.pts] : [...pick.pts].reverse();
    const used = new Set([pick]);
    for (let hop = 0; hop < 14; hop++) {
      const end = pts[pts.length - 1], prev = pts[pts.length - 2];
      let next: LngLat[] | null = null, road: Road | null = null, score = 0.4;
      for (const r of ends.get(key(end)) ?? []) {
        if (used.has(r)) continue;
        const p = key(r.pts[0]) === key(end) ? r.pts : [...r.pts].reverse();
        const ax = end[0] - prev[0], ay = end[1] - prev[1], bx = p[1][0] - p[0][0], by = p[1][1] - p[0][1];
        const straight = (ax * bx + ay * by) / (Math.hypot(ax, ay) * Math.hypot(bx, by) || 1);
        if (straight > score) { score = straight; next = p; road = r; }
      }
      if (!next || !road) break;
      used.add(road);
      pts.push(...next.slice(1));
    }
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + gap(pts[i - 1], pts[i]));
    return { pts, cum, len: cum[cum.length - 1], w: pick.w };
  }
  const at = (p: Path, d: number) => {
    let lo = 1, hi = p.cum.length - 1;
    while (lo < hi) { const m = (lo + hi) >> 1; if (p.cum[m] < d) lo = m + 1; else hi = m; }
    const f = (d - p.cum[lo - 1]) / (p.cum[lo] - p.cum[lo - 1] || 1), a = p.pts[lo - 1], b = p.pts[lo];
    return map.project([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]);
  };
  function spawn(spread: boolean): Car | null {
    for (let i = 0; i < 5; i++) {
      const path = route();
      if (!path || path.len < 500) continue;
      const big = path.w >= 3;
      return { path, d: spread ? Math.random() * path.len : 0, speed: (big ? 52 : 36) * (0.8 + Math.random() * 0.5), tail: (big ? 150 : 80) * (0.8 + Math.random() * 0.4), glow: 0.7 + Math.random() * 0.3 };
    }
    return null;
  }

  function draw(now: number) {
    const dt = Math.min(0.1, (now - last) / 1000 || 0), t = now / 1000;
    last = now;
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, W, H);
    // Streets blur together once the camera pulls back between cities, so the lights fade with it.
    const fade = Math.min(1, Math.max(0, map.getZoom() - 10));
    if (fade) drawStreets(t, dt, fade);
    for (const m of marks) drawMark(m, t, m.label ? 1 : fade);
  }
  function drawStreets(t: number, dt: number, fade: number) {
    for (const l of lights) {
      const p = map.project([city[0] + l.dx, city[1] + l.dy]);
      if (!seen(p)) continue;
      const twinkle = 0.55 + 0.45 * Math.sin(t * 1.3 + l.phase);
      if (l.big) glow(p.x, p.y, 26, 0.6 * twinkle * fade);
      ctx.globalAlpha = (l.big ? 0.9 : 0.45) * twinkle * fade;
      ctx.fillStyle = "#ffefd6";
      ctx.fillRect(p.x - l.r / 2, p.y - l.r / 2, l.r, l.r);
    }
    const want = Math.round(Math.min(64, Math.max(18, (W * H) / 17000)));
    while (cars.length < want) { const c = spawn(true); if (!c) break; cars.push(c); }
    const metres = (40075016 * 0.766) / (512 * 2 ** map.getZoom()); // per screen pixel
    ctx.lineCap = "round";
    for (let i = cars.length - 1; i >= 0; i--) {
      const c = cars[i], tail = c.tail * metres;
      c.d += c.speed * metres * dt;
      const head = Math.min(c.d, c.path.len), from = Math.max(0, c.d - tail), tip = at(c.path, head);
      if (c.d > c.path.len + tail || !seen(tip, 160)) { const n = spawn(false); if (n) cars[i] = n; else cars.splice(i, 1); continue; }
      const strength = c.glow * fade * Math.min(1, c.d / (40 * metres));
      ctx.strokeStyle = "#fff3de";
      ctx.lineWidth = c.path.w >= 3 ? 2.6 : 1.8;
      let prev = at(c.path, from);
      for (let k = 1; k <= 8; k++) {
        const p = k === 8 ? tip : at(c.path, from + ((head - from) * k) / 8);
        ctx.globalAlpha = strength * (k / 8) ** 1.4;
        ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(p.x, p.y); ctx.stroke();
        prev = p;
      }
      if (c.d <= c.path.len) glow(tip.x, tip.y, c.path.w >= 3 ? 20 : 14, strength);
    }
  }
  function drawMark({ at: where, label }: Mark, t: number, fade: number) {
    const p = map.project(where);
    if (!fade || !seen(p, 60)) return;
    ctx.strokeStyle = "#ece6db"; ctx.lineWidth = 1.5;
    for (const o of [0, 0.5]) { const k = (t * 0.5 + o) % 1; ctx.globalAlpha = (1 - k) * 0.55 * fade; ctx.beginPath(); ctx.arc(p.x, p.y, 6 + k * 40, 0, 7); ctx.stroke(); }
    glow(p.x, p.y, 70, 0.5 * fade);
    ctx.globalAlpha = fade; ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, 7); ctx.fill();
    if (!label) return;
    ctx.font = `600 14px ${getComputedStyle(canvas).fontFamily}`;
    const w = ctx.measureText(label).width + 20;
    ctx.globalAlpha = 0.9; ctx.fillStyle = "#050505"; ctx.beginPath(); ctx.roundRect(p.x - w / 2, p.y - 46, w, 28, 4); ctx.fill();
    ctx.globalAlpha = 1; ctx.fillStyle = "#ece6db"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(label, p.x, p.y - 31);
  }
  resize();
  return { draw, resize, loadRoads, moveTo: (c: LngLat) => { city = c; marks = [{ at: c }]; }, mark: (m: Mark[]) => { city = m[0].at; marks = m; } };
}

/**
 * The night-city map behind the whole page. The camera follows the section on screen:
 *   data-scene="tour"    hero: flies from one Mob city to the next
 *   data-scene="price"   draws the New York to Philadelphia drive
 *   data-scene="routes"  draws the route picked in RouteList ("mob:route" event)
 *   anything else        keeps touring, dimmed by the section's own background
 * It loads after the page is ready. The photos stay if the visitor prefers reduced motion, is saving data,
 * or the map can't load. It rests while a data-cover photo section fills the screen.
 */
export function LiveMap() {
  const box = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = box.current!;
    const saving = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saving || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const phone = innerWidth <= 860;
    let dead = false, raf = 0, map: MapLibre | undefined, started = false, picked = 1;
    const off: (() => void)[] = [];
    const on = (name: string, fn: (e: Event) => void) => { addEventListener(name, fn, { passive: true }); off.push(() => removeEventListener(name, fn)); };
    let onPick = () => {};
    on("mob:route", (e) => { picked = (e as CustomEvent<number>).detail; onPick(); });

    async function start() {
      if (started || dead) return;
      started = true;
      const [gl, style] = await Promise.all([
        import("maplibre-gl"),
        fetch(STYLE_URL).then((r) => { if (!r.ok) throw new Error(`Map style ${r.status}`); return r.json(); }),
      ]);
      if (dead) return;
      gl.setWorkerUrl(new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).href);

      const scenes = [...document.querySelectorAll<HTMLElement>("[data-scene]")], covers = [...document.querySelectorAll<HTMLElement>("[data-cover]")];
      const sceneNow = () => {
        const mid = innerHeight / 2, hit = scenes.find((x) => { const b = x.getBoundingClientRect(); return b.top <= mid && b.bottom > mid; })?.dataset.scene ?? "";
        return phone && hit !== "tour" ? "" : hit; // phones keep the photo and the small route map
      };
      const covered = () => covers.some((x) => { const b = x.getBoundingClientRect(); return b.top <= 0 && b.bottom >= innerHeight; });
      const pad = (name: string): Pad => {
        const W = el.clientWidth, H = el.clientHeight;
        if (phone) return { left: 0, right: 0, top: 40, bottom: name === "tour" ? Math.max(0, H - W * 0.8) : 0 };
        if (name === "tour") return { left: W * 0.42, right: 0, top: 0, bottom: H * 0.1 };
        if (name === "price" || name === "routes") return { left: 0, right: W * 0.5, top: 60, bottom: name === "routes" ? 130 : 0 };
        return { left: 0, right: 0, top: 0, bottom: 0 };
      };
      const ZOOM = phone ? 11.3 : 12.1, PITCH = 56, BEARING = -18;
      let scene = sceneNow();

      const m = (map = new gl.Map({
        container: view.current!, style: restyle(style), center: STOPS[0].at, zoom: ZOOM, pitch: PITCH, bearing: BEARING,
        interactive: false, attributionControl: false, fadeDuration: 300, pixelRatio: Math.min(phone ? 1.5 : 2, devicePixelRatio || 1),
      }));
      m.setPadding(pad(scene));
      await m.once("load");
      if (dead) return;

      const empty = { type: "FeatureCollection" as const, features: [] };
      m.addSource("leg", { type: "geojson", data: empty, lineMetrics: true });
      const round = { "line-cap": "round", "line-join": "round" } as const;
      m.addLayer({ id: "leg-road", type: "line", source: "leg", layout: round, paint: { "line-width": 3.5, "line-opacity": 0, "line-gradient": drawn(0) } });
      m.addLayer({ id: "leg-glow", type: "line", source: "leg", layout: round, paint: { "line-width": 22, "line-blur": 14, "line-gradient": comet(0, 0) } });
      m.addLayer({ id: "leg", type: "line", source: "leg", layout: round, paint: { "line-width": 4, "line-gradient": comet(0, 0) } });
      const setLeg = (pts: LngLat[] | null) =>
        m.getSource<GeoJSONSource>("leg")!.setData(pts ? { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: pts } } : empty);
      const shine = (p: number, alpha: number) => {
        m.setPaintProperty("leg", "line-gradient", comet(p, alpha));
        m.setPaintProperty("leg-glow", "line-gradient", comet(p, alpha * 0.8));
      };

      const fx = traffic(m, canvas.current!, phone);
      const ro = new ResizeObserver(() => { fx.resize(); m.setPadding(pad(scene)); });
      ro.observe(el);
      off.push(() => ro.disconnect());

      let i = 0, flying = false, leaving = performance.now() + DWELL, last = 0, sceneAt = 0, legAt = 0, roadsAt = [performance.now()];
      const onLeg = () => scene === "price" || scene === "routes";
      const say = () => dispatchEvent(new CustomEvent("mob:stop", { detail: STOPS[i].name }));

      const showLeg = () => {
        const n = scene === "price" ? PRICE_LEG : picked, pts = roadLegs[n], p = pad(scene);
        flying = false;
        setLeg(pts);
        m.setPaintProperty("leg-road", "line-opacity", 1);
        m.setPaintProperty("leg-road", "line-gradient", drawn(0));
        shine(0, 0);
        fx.mark([{ at: pts[0], label: LEG_ENDS[n][0] }, { at: pts[pts.length - 1], label: LEG_ENDS[n][1] }]);
        m.flyTo({ ...frame(pts, el.clientWidth, el.clientHeight, p, -8), pitch: 35, bearing: -8, padding: p, duration: 1900, curve: 1.2, essential: true });
        legAt = performance.now() + 700;
        roadsAt = [legAt + 1400, legAt + 3000];
      };
      const tourOn = (duration: number) => {
        m.setPaintProperty("leg-road", "line-opacity", 0);
        m.flyTo({ center: STOPS[i].at, zoom: ZOOM, pitch: PITCH, bearing: BEARING, padding: pad(scene), duration, curve: 1.25, essential: true });
        fx.moveTo(STOPS[i].at);
        roadsAt = [performance.now() + duration + 60, performance.now() + duration + 1600];
        say();
      };
      const enter = (next: string) => {
        const wasLeg = onLeg();
        scene = next;
        if (onLeg()) showLeg();
        else if (wasLeg) { setLeg(null); shine(0, 0); tourOn(2200); leaving = performance.now() + 2200 + DWELL; }
        else if (!flying) m.easeTo({ padding: pad(scene), duration: 1200, essential: true });
      };
      onPick = () => { if (scene === "routes") showLeg(); };
      if (onLeg()) showLeg();

      document.documentElement.dataset.map = "on";
      off.push(() => delete document.documentElement.dataset.map);
      say();

      const loop = (now: number) => {
        raf = requestAnimationFrame(loop);
        if (now - sceneAt > 150) { sceneAt = now; const next = sceneNow(); if (next !== scene) enter(next); }
        if (document.hidden || covered()) { leaving += Math.min(1000, now - last); last = now; return; }
        const moving = m.isMoving();
        if (!moving && now - last < 32) return; // 30fps is plenty while hovering over a city
        last = now;
        if (roadsAt.length && now > roadsAt[0]) { roadsAt.shift(); fx.loadRoads(); }
        if (onLeg()) {
          const t = Math.max(0, now - legAt) / 1000;
          if (t < 2.2) m.setPaintProperty("leg-road", "line-gradient", drawn(1 - (1 - Math.min(1, t / 1.8)) ** 2));
          const p = (t % 4.2) / 3.4;
          shine(Math.min(1, p), t ? Math.min(1, p * 8) * Math.min(1, Math.max(0, (1.15 - p) * 6)) : 0);
        } else if (!flying && now > leaving) {
          flying = true;
          const from = STOPS[i].at;
          i = (i + 1) % STOPS.length;
          setLeg(arc(from, STOPS[i].at));
          tourOn(FLIGHT);
          leaving = now + FLIGHT;
        } else if (flying) {
          const p = 1 - (leaving - now) / FLIGHT;
          const ease = Math.min(1, 1 - (1 - Math.min(1, p * 1.15)) ** 2.2);
          shine(ease, Math.min(1, p * 8) * Math.min(1, Math.max(0, (1 - p) * 6)));
          if (p >= 1) { flying = false; leaving = now + DWELL; setLeg(null); }
        } else if (!phone && !moving && scene) m.setBearing(m.getBearing() + 0.02);
        fx.draw(now);
      };
      raf = requestAnimationFrame(loop);
    }
    const go = () => { start().catch((e) => console.warn("Live map unavailable, keeping the photos.", e)); };

    // The page comes first: wait until it has finished loading, longer on phones unless they start using it.
    let timer: ReturnType<typeof setTimeout>;
    const wait = () => { timer = setTimeout(go, phone ? 2500 : 500); };
    if (document.readyState === "complete") wait(); else on("load", wait);
    for (const e of ["pointerdown", "scroll", "keydown"]) on(e, go);
    return () => { dead = true; clearTimeout(timer); cancelAnimationFrame(raf); off.forEach((f) => f()); map?.remove(); };
  }, []);

  return (
    <div ref={box} className={s.liveMap} aria-hidden>
      <div ref={view} className={s.liveMapView} />
      <canvas ref={canvas} className={s.liveMapFx} />
    </div>
  );
}

/** Name of the city the hero camera is over. */
export function MapStop() {
  const [stop, setStop] = useState("");
  useEffect(() => {
    const fn = (e: Event) => setStop((e as CustomEvent<string>).detail);
    addEventListener("mob:stop", fn);
    return () => removeEventListener("mob:stop", fn);
  }, []);
  return stop ? <p key={stop} className={s.tour} aria-hidden>{stop}</p> : null;
}

/** The map data's licence asks for this credit wherever the map shows. */
export function MapCredit() {
  return (
    <p className={s.mapCredit}>
      <a href="https://openfreemap.org" target="_blank" rel="noreferrer">OpenFreeMap</a>{" "}
      <a href="https://www.openmaptiles.org/" target="_blank" rel="noreferrer">© OpenMapTiles</a>{" "}
      <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">Data from OpenStreetMap</a>
    </p>
  );
}
