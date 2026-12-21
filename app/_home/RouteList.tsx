"use client";

import { useEffect, useRef, useState } from "react";
import { routes } from "@/lib/seo";
import s from "../home.module.css";

// Real coordinates, flattened at 40°N.
const xy = (lon: number, lat: number) => [(lon + 75.95) * 252.8, (40.98 - lat) * 330] as const;
const line = (pts: number[][]) => pts.map(([a, b], i) => `${i ? "L" : "M"}${xy(a, b).map(Math.round).join(" ")}`).join("");

const places = {
  philly: { at: xy(-75.165, 39.952), label: "Philadelphia", dx: -14, dy: -4, end: true },
  phl: { at: xy(-75.241, 39.874), label: "PHL", dx: -14, dy: 12, end: true },
  nyc: { at: xy(-73.985, 40.755), label: "New York", dx: 0, dy: -18, mid: true },
  ewr: { at: xy(-74.174, 40.69), label: "Newark", dx: -14, dy: -2, end: true },
  jfk: { at: xy(-73.781, 40.641), label: "JFK", dx: 14, dy: 8 },
  wilm: { at: xy(-75.546, 39.745), label: "Wilmington", dx: 0, dy: 30, mid: true },
  princeton: { at: xy(-74.659, 40.357), label: "Princeton", dx: 14, dy: 16 },
  ac: { at: xy(-74.423, 39.364), label: "Atlantic City", dx: -14, dy: 6, end: true },
};
type Place = keyof typeof places;
// Same order as `routes` in lib/seo.ts.
const legs: [Place, Place][] = [
  ["philly", "phl"], ["philly", "nyc"], ["nyc", "philly"], ["philly", "ewr"],
  ["philly", "jfk"], ["wilm", "phl"], ["philly", "princeton"], ["philly", "ac"],
];
const coast = line([[-74.66, 39.16], [-74.42, 39.355], [-74.25, 39.55], [-74.1, 39.76], [-74.04, 40.1], [-73.98, 40.35], [-74.0, 40.47], [-74.22, 40.47], [-74.05, 40.6], [-73.95, 40.57], [-73.41, 40.62]]);
const river = line([[-75.42, 39.16], [-75.56, 39.45], [-75.54, 39.62], [-75.5, 39.73], [-75.4, 39.8], [-75.23, 39.86], [-75.13, 39.95], [-74.95, 40.06], [-74.77, 40.21], [-74.9, 40.35], [-75.07, 40.5], [-75.19, 40.7], [-75.08, 40.98]]);
const curve = ([a, b]: [Place, Place]) => {
  const [x1, y1] = places[a].at, [x2, y2] = places[b].at;
  const bend = x2 >= x1 ? 0.12 : -0.12;
  const n = (v: number) => v.toFixed(1);
  return `M${n(x1)} ${n(y1)}Q${n((x1 + x2) / 2 + (y2 - y1) * bend)} ${n((y1 + y2) / 2 - (x2 - x1) * bend)} ${n(x2)} ${n(y2)}`;
};

/** Popular routes on a live map. Hover previews a route; picking one fills in the quote form in #book. */
export function RouteList() {
  const [active, setActive] = useState(1);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (held || !visible || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((i) => (i + 1) % routes.length), 6500);
    return () => clearInterval(t);
  }, [held, visible]);

  // The page-wide map (LiveMap) shows the same route on real roads.
  useEffect(() => { dispatchEvent(new CustomEvent("mob:route", { detail: active })); }, [active]);

  const leg = legs[active];
  const d = curve(leg);
  const hold = (i: number) => { setActive(i); setHeld(true); };

  return (
    <div className={s.explorer} ref={ref}>
      <div className={s.mapCol}>
      <div className={s.map}>
        <svg viewBox="0 0 640 600" aria-hidden>
          <path d={`${coast}V600Z`} className={s.mapWater} />
          <path d={river} className={s.mapRiver} />
          {legs.map((l, i) => <path key={i} d={curve(l)} className={s.mapLeg} />)}
          {visible && (
            <g key={active}>
              <path d={d} pathLength={1} className={s.mapActive} />
              <circle cx={places[leg[1]].at[0]} cy={places[leg[1]].at[1]} r={9} className={s.mapPing} />
              <circle r={8} className={s.mapCar} style={{ offsetPath: `path("${d}")` }} />
            </g>
          )}
          {Object.entries(places).map(([k, p]) => (
            <g key={k} className={s.mapPlace} data-on={leg.includes(k as Place) || undefined}>
              <circle cx={p.at[0]} cy={p.at[1]} r={5} />
              <text x={p.at[0] + p.dx} y={p.at[1] + p.dy} textAnchor={"mid" in p ? "middle" : "end" in p ? "end" : "start"}>{p.label}</text>
            </g>
          ))}
        </svg>
      </div>
      <div className={s.routeNotes}>
        {routes.map((r, i) => <p key={r.name} data-on={i === active || undefined}>{r.text}</p>)}
      </div>
      </div>
      <ul className={s.routes} onMouseLeave={() => setHeld(false)} onBlur={() => setHeld(false)}>
        {routes.map((r, i) => (
          <li key={r.name} data-reveal data-on={i === active || undefined} style={{ "--d": `${i * 60}ms` } as React.CSSProperties}>
            <a
              href="#book"
              onMouseEnter={() => hold(i)}
              onFocus={() => hold(i)}
              onClick={() =>
                window.dispatchEvent(new CustomEvent("mob:prefill", { detail: { pickup: r.pickup, dropoff: r.dropoff } }))
              }
            >
              <h3>{r.name}</h3>
              <span>{r.note}</span>
              <b>Get price</b>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
