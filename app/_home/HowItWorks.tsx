"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";
import s from "../home.module.css";

type Message = { me: boolean; text: string };
const steps = [
  { t: "Send your trip", d: "Pickup, drop-off and time. Text us, call, or use the form.", from: 1 },
  { t: "Get one price", d: "We reply with your car and a fixed fare, 10% under the cheapest app.", from: 2 },
  { t: "Ride", d: "Reply YES. Your live link arrives when the driver sets off.", from: 3 },
];

/** The conversation plays out message by message, and the matching step lights up beside it. */
export function HowItWorks({ thread }: { thread: Message[] }) {
  const total = thread.length + 1; // messages + live link card
  const [shown, setShown] = useState(total);
  const [typing, setTyping] = useState(false);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    if (el.getBoundingClientRect().top > innerHeight * 0.6) { setShown(0); setPlaying(true); }
    else return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let at = 400;
      for (let i = 0; i < total; i++) {
        if (!thread[i]?.me) { timers.push(setTimeout(() => setTyping(true), at)); at += 1300; }
        timers.push(setTimeout(() => { setTyping(false); setShown(i + 1); }, at));
        at += thread[i]?.me ? 900 : 1300;
      }
      timers.push(setTimeout(() => setPlaying(false), at));
    }, { threshold: 0.45 });
    io.observe(el);
    return () => { io.disconnect(); timers.forEach(clearTimeout); };
  }, [thread, total]);

  const step = playing ? steps.findLastIndex((x) => shown >= x.from) : -1;
  const state = (i: number) => (i < shown ? undefined : typing && i === shown ? "typing" : "hidden");
  const dots = <span className={s.dots} aria-hidden><i /><i /><i /></span>;

  return (
    <div className={s.how}>
      <div data-reveal>
        <p className={s.label}>How it works</p>
        <h2>Booked in one text thread.</h2>
        <ol className={s.steps} data-playing={playing || undefined}>
          {steps.map((x, i) => (
            <li key={x.t} data-on={i === step || undefined}><b>{x.t}</b><span>{x.d}</span></li>
          ))}
        </ol>
      </div>
      <div className={s.phone} ref={ref}>
        <div className={s.phoneBar}>
          <span className={s.avatar}><Logo size={14} /></span>
          <span><b>Mob</b><small>{site.phone}</small></span>
        </div>
        <div className={s.thread}>
          {thread.map((m, i) => (
            <div key={i} className={m.me ? s.rowMe : s.rowThem} data-state={state(i)}>
              <p className={m.me ? s.me : s.them}>{m.text}</p>{!m.me && dots}
            </div>
          ))}
          <div className={s.rowThem} data-state={state(thread.length)}>
            <div className={s.linkCard}>
              <span className={s.linkMap} aria-hidden><i /></span>
              <span><b>Your driver is on the way</b><small><i className={s.liveDot} /> Live location · Black SUV</small></span>
            </div>
            {dots}
          </div>
        </div>
        <p className={s.phoneNote}>Example conversation</p>
      </div>
    </div>
  );
}
