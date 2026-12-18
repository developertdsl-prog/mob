import type { Metadata } from "next";
import { Logo } from "@/components/Logo";
import { QuoteForm } from "@/components/QuoteForm";
import { DemoSwitcher } from "@/components/DemoSwitcher";
import { exampleQuote as q, site } from "@/lib/site";
import s from "./page.module.css";

export const metadata: Metadata = { title: "Mob · Ride well. Pay less." };

export default function Cream() {
  const cheapest = Math.min(q.uber, q.lyft);
  return (
    <div className={s.page}>
      <header className={s.nav}>
        <a href="#top" className={s.brand}><Logo size={24} /> <b>MOB</b></a>
        <nav className={s.links}>
          <a href="#compare">Price</a>
          <a href="#ways">Ways to ride</a>
          <a href="#book">Book</a>
        </nav>
        <a href={site.phoneHref} className={s.phone}>{site.phone}</a>
      </header>

      <section id="top" className={s.hero}>
        <div className={s.rings} aria-hidden><Logo size={560} /></div>
        <p className={s.eyebrow}>Private black car · {site.city}</p>
        <h1>
          Ride well.<br /><em>Pay less.</em>
        </h1>
        <p className={s.lede}>
          A Tesla Model Y or Black SUV with a professional driver, quoted at 10% under
          whatever Uber or Lyft would charge for the same trip.
        </p>
        <div className={s.ctas}>
          <a href="#book" className={s.primary}>Request a quote</a>
          <a href="#compare" className={s.link}>See an example →</a>
        </div>
      </section>

      <section id="compare" className={s.compare}>
        <div className={s.compareHead}>
          <p className={s.eyebrow}>Same trip, three prices</p>
          <h2>{q.from} <em>to</em> {q.to}</h2>
          <p className={s.sub}>{q.vehicle} · {q.miles} miles · about {q.minutes} minutes</p>
        </div>
        <table className={s.table}>
          <tbody>
            <tr><th>Uber Black SUV</th><td>${q.uber}</td></tr>
            <tr><th>Lyft Black SUV</th><td>${q.lyft}</td></tr>
            <tr className={s.us}><th><span className={s.usName}><Logo size={18} /> Mob Black SUV</span></th><td>${q.mob}</td></tr>
          </tbody>
        </table>
        <p className={s.saving}>
          <span>${cheapest - q.mob}</span> less than the cheapest app, and ${q.uber - q.mob} less than Uber.
        </p>
        <p className={s.fine}>Example quote from Mob Dispatch. App prices are estimated from posted rates, before surge or airport fees.</p>
      </section>

      <section id="ways" className={s.ways}>
        <article>
          <span className={s.num}>i.</span>
          <h3>Point to point</h3>
          <p>Home to the airport, Center City to Manhattan. One fixed price, agreed before the car moves.</p>
        </article>
        <article>
          <span className={s.num}>ii.</span>
          <h3>By the hour</h3>
          <p>Keep the car and driver for meetings, nights out or a day of errands. They wait, you don&apos;t.</p>
        </article>
        <article>
          <span className={s.num}>iii.</span>
          <h3>Always tracked</h3>
          <p>We text you a live link. Watch your driver on the map from the moment they head your way.</p>
        </article>
      </section>

      <section id="book" className={s.book}>
        <div className={s.bookCopy}>
          <p className={s.eyebrow}>Book a car</p>
          <h2>Tell us where.<br /><em>We&apos;ll text the price.</em></h2>
          <p>
            No app, no account. A dispatcher reads every request. Or call or text{" "}
            <a href={site.phoneHref}>{site.phone}</a>.
          </p>
        </div>
        <QuoteForm theme="light" />
      </section>

      <footer className={s.footer}>
        <a href="#top" className={s.brand}><Logo size={20} /> <b>MOB</b></a>
        <span>Black car service, {site.city} and beyond.</span>
        <span>© {new Date().getFullYear()}</span>
      </footer>
      <DemoSwitcher current="/demo-2" />
    </div>
  );
}
