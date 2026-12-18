import type { Metadata } from "next";
import { Logo } from "@/components/Logo";
import { PriceCompare } from "@/components/PriceCompare";
import { QuoteForm } from "@/components/QuoteForm";
import { DemoSwitcher } from "@/components/DemoSwitcher";
import { site } from "@/lib/site";
import { LiveMap } from "./LiveMap";
import s from "./page.module.css";

export const metadata: Metadata = { title: "Mob · Watch your car come to you" };

const stages = [
  { dot: "#ece6db", t: "Booked", d: "You get one fixed price, 10% under the cheapest app. Reply yes and it's yours." },
  { dot: "#f5b53f", t: "On the way", d: "Your driver's live link arrives by text. Their dot moves as they drive." },
  { dot: "#3ecf7a", t: "On your trip", d: "Tesla Model Y or Black SUV, door to door. Share the link so someone knows you're home." },
];

export default function Live() {
  return (
    <div className={s.page}>
      <header className={s.nav}>
        <a href="#top" className={s.brand}>
          <Logo size={26} />
          <b>MOB</b>
          <span className={s.live}><i /> LIVE</span>
        </a>
        <nav className={s.tabs}>
          <a href="#how" className={s.tab}>How it works</a>
          <a href="#price" className={s.tab}>Price</a>
          <a href="#quote" className={`${s.tab} ${s.tabOn}`}>Get a quote</a>
        </nav>
      </header>

      <section id="top" className={s.hero}>
        <LiveMap />
        <div className={s.heroShade} />
        <div className={s.heroCopy}>
          <h1>Watch your car<br />come to you.</h1>
          <p>
            Private black car rides in {site.city} and beyond, at 10% under the cheapest
            rideshare app. Every booking comes with a live map of your driver.
          </p>
          <div className={s.ctas}>
            <a href="#quote" className={s.primary}>Get my price</a>
            <a href={site.phoneHref} className={s.secondary}>Call {site.phone}</a>
          </div>
        </div>
        <aside className={s.stats}>
          <div><span>Vehicles</span><b>2</b><small>Model Y · Black SUV</small></div>
          <div><span>Trip types</span><b>2</b><small>Point to point · Hourly</small></div>
          <div><span>Vs. apps</span><b>−10%</b><small>under the cheapest</small></div>
        </aside>
      </section>

      <section id="how" className={s.section}>
        <h2>From quote to curb, you always know where your car is.</h2>
        <div className={s.stages}>
          {stages.map((st, i) => (
            <article key={st.t}>
              <div className={s.stageTop}>
                <span className={s.dot} style={{ background: st.dot }} />
                <span className={s.stageN}>0{i + 1}</span>
              </div>
              <h3>{st.t}</h3>
              <p>{st.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="price" className={s.split}>
        <div>
          <h2>One number. Lower than the apps.</h2>
          <p className={s.copy}>
            Before every quote we look at what Uber and Lyft would charge for the same car and
            the same trip, then price under the cheapest. You see the number before you book.
          </p>
          <ul className={s.ticks}>
            <li>Price fixed before pickup</li>
            <li>Point to point, long distance, or by the hour</li>
            <li>Professional drivers, clean cars</li>
          </ul>
        </div>
        <PriceCompare />
      </section>

      <section id="quote" className={s.split}>
        <div>
          <h2>New quote.</h2>
          <p className={s.copy}>
            The same form our dispatchers use, pointed at you. Send it and we&apos;ll text your
            price back.
          </p>
        </div>
        <QuoteForm />
      </section>

      <footer className={s.footer}>
        <div className={s.brand}><Logo size={22} /><b>MOB</b></div>
        <span>Black car service · {site.city}</span>
        <span>© {new Date().getFullYear()} Mob</span>
      </footer>
      <DemoSwitcher current="/demo-3" />
    </div>
  );
}
