import type { Metadata } from "next";
import { Logo } from "@/components/Logo";
import { PriceCompare } from "@/components/PriceCompare";
import { QuoteForm } from "@/components/QuoteForm";
import { DemoSwitcher } from "@/components/DemoSwitcher";
import { site } from "@/lib/site";
import s from "./page.module.css";

export const metadata: Metadata = { title: "Mob · Black car, less than the app" };

const steps = [
  { n: "01", t: "Tell us the trip", d: "Pickup, drop-off and time. Point to point, or book a car by the hour." },
  { n: "02", t: "Get one clear price", d: "We check what the apps would charge and come in 10% under the cheapest one." },
  { n: "03", t: "Watch your car arrive", d: "You get a live link by text. See your driver on the map until they pull up." },
];

export default function Noir() {
  return (
    <div className={s.page}>
      <header className={s.nav}>
        <a href="#top" className={s.brand}>
          <Logo size={26} />
          <span><b>MOB</b></span>
        </a>
        <nav className={s.links}>
          <a href="#how">How it works</a>
          <a href="#fleet">Fleet</a>
          <a href="#price">Pricing</a>
        </nav>
        <a href="#quote" className={s.navCta}>Get a quote</a>
      </header>

      <section id="top" className={s.hero}>
        <div className={s.heroCopy}>
          <span className={s.pill}><i /> Booking now in {site.city}</span>
          <h1>
            The black car.<br />
            <span>For less than the&nbsp;app.</span>
          </h1>
          <p className={s.lede}>
            Private Tesla Model Y and Black SUV rides, priced 10% under the cheapest
            rideshare app. A real driver, a fixed price, and your car on a live map.
          </p>
          <div className={s.ctas}>
            <a href="#quote" className={s.primary}>Get my price</a>
            <a href={site.smsHref} className={s.secondary}>Text {site.phone}</a>
          </div>
        </div>
        <div id="price" className={s.heroCard}>
          <PriceCompare />
        </div>
      </section>

      <section className={s.strip}>
        <div><b>10%</b><span>under the cheapest app</span></div>
        <div><b>Fixed</b><span>price, agreed before you ride</span></div>
        <div><b>Live</b><span>driver tracking by text link</span></div>
        <div><b>Hourly</b><span>or point to point</span></div>
      </section>

      <section id="how" className={s.section}>
        <p className={s.kicker}>How it works</p>
        <h2>Three steps. No app to download.</h2>
        <ol className={s.steps}>
          {steps.map((st) => (
            <li key={st.n}>
              <span>{st.n}</span>
              <h3>{st.t}</h3>
              <p>{st.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="fleet" className={s.section}>
        <p className={s.kicker}>The fleet</p>
        <h2>Two cars. Both spotless.</h2>
        <div className={s.fleet}>
          <article className={s.car}>
            <div className={s.carArt} aria-hidden>
              <svg viewBox="0 0 320 120"><path d="M20 88c0-14 10-22 26-25l40-8 38-24c10-6 20-8 34-8h50c14 0 26 4 36 12l30 22 26 6c12 3 20 11 20 23v8H20z" /><circle cx="84" cy="94" r="18" /><circle cx="244" cy="94" r="18" /></svg>
            </div>
            <h3>Tesla Model Y</h3>
            <p>All electric and quiet. Our everyday car for city trips, dinners and the airport run.</p>
          </article>
          <article className={s.car}>
            <div className={s.carArt} aria-hidden>
              <svg viewBox="0 0 320 120"><path d="M16 90V60c0-8 6-14 14-15l44-6 30-22c6-4 12-6 20-6h96c10 0 18 4 24 10l24 26 26 4c8 1 14 8 14 16v23z" /><circle cx="82" cy="94" r="18" /><circle cx="246" cy="94" r="18" /></svg>
            </div>
            <h3>Black SUV</h3>
            <p>Room for the group and the bags. Made for long-distance trips, events and hourly bookings.</p>
          </article>
        </div>
      </section>

      <section id="quote" className={s.quote}>
        <div className={s.quoteCopy}>
          <p className={s.kicker}>Book</p>
          <h2>Your price, by text, in minutes.</h2>
          <p>
            Send the trip and we&apos;ll come back with one number. If it&apos;s not under the
            apps, you don&apos;t book. Prefer to talk? Call or text{" "}
            <a href={site.phoneHref}>{site.phone}</a>.
          </p>
        </div>
        <QuoteForm />
      </section>

      <footer className={s.footer}>
        <div className={s.brand}><Logo size={22} /><b>MOB</b></div>
        <p>Black car service · {site.city} and beyond</p>
        <p>© {new Date().getFullYear()} Mob</p>
      </footer>
      <DemoSwitcher current="/demo-1" />
    </div>
  );
}
