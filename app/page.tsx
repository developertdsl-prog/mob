import type { Metadata } from "next";
import Image from "next/image";
import { Logo } from "@/components/Logo";
import { QuoteForm } from "@/components/QuoteForm";
import { exampleQuote as q, site } from "@/lib/site";
import { areas, faq, jsonLd } from "@/lib/seo";
import { HeroSearch } from "./_home/HeroSearch";
import { HowItWorks } from "./_home/HowItWorks";
import { LiveMap, MapCredit, MapStop } from "./_home/LiveMap";
import { Motion } from "./_home/Motion";
import { RouteList } from "./_home/RouteList";
import s from "./home.module.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const cheapest = Math.min(q.uber, q.lyft);
const bars = [
  { name: "Uber Black SUV", price: q.uber },
  { name: "Lyft Black SUV", price: q.lyft },
  { name: "Mob Black SUV", price: q.mob, us: true },
];
const maxPrice = Math.max(...bars.map((b) => b.price));

const fleet = [
  {
    name: "Tesla Model Y",
    tag: "Electric",
    img: "/images/model-y-rear.jpg",
    pos: "50% 78%",
    text: "Silent, smooth and spotless. The everyday choice for city rides, dinners and airport runs.",
    specs: ["4 seats", "2 bags", "All-electric"],
  },
  {
    name: "Black SUV",
    tag: "Executive",
    img: "/images/black-suv.jpg",
    pos: "40% 60%",
    text: "Room for the group and the luggage. Made for long distance, events and hourly bookings.",
    specs: ["6 seats", "5 bags", "Long distance"],
  },
];

const thread = [
  { me: true, text: "Hi, need a car from SoHo to Philly on Friday at 2pm. Two of us and three bags." },
  { me: false, text: `Black SUV, $${q.mob}. That's 10% under the cheapest app for that trip. Reply YES to book.` },
  { me: true, text: "YES" },
  { me: false, text: "Booked for Friday, 2:00 pm. We'll text a live link when your driver sets off." },
];

const promises = [
  { t: "10%", count: 10, d: "under the cheapest app" },
  { t: "Fixed", d: "price, agreed before pickup" },
  { t: "Live", d: "driver tracking by text" },
  { t: "Hourly", d: "or point to point" },
];

const ride = [
  { t: "Professional drivers", d: "Experienced, discreet and on time. They know the city and the corridor." },
  { t: "Live tracking", d: "A private link shows your car on the map from the moment it sets off." },
  { t: "Clean, quiet cars", d: "Spotless inside and out, with a fare that never changes on the way." },
];

const services = [
  { t: "City rides", d: "Dinners, meetings and nights out across Philadelphia." },
  { t: "Airport transfers", d: "PHL, Newark, JFK and LaGuardia, timed to your flight." },
  { t: "Long distance", d: "New York, New Jersey, Delaware and the Shore." },
  { t: "By the hour", d: "Your own chauffeur for meetings, weddings and events." },
];

export default function Home() {
  return (
    <div className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <Motion />
      <LiveMap />
      <header className={s.top}>
        <a href="#" className={s.brand} aria-label="Mob home">
          <Logo size={26} />
          <span>MOB</span>
        </a>
        <nav className={s.nav}>
          <a href="#fleet">Fleet</a>
          <a href="#pricing">Pricing</a>
          <a href="#routes">Routes</a>
          <a href="#how">How it works</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a href={site.phoneHref} className={s.topPhone}>{site.phone}</a>
        <a href="#book" className={s.topBook}>Book a ride</a>
      </header>

      {/* HERO */}
      <section className={s.hero} data-scene="tour">
        <div className={s.photo} data-parallax>
          <Image src="/images/hero-model-y.jpg" alt="Black Tesla Model Y parked under lights at night" fill priority
            sizes="100vw" className={s.heroImg} />
        </div>
        <div className={s.heroShade} />
        <MapStop />
        <MapCredit />

        <div className={s.heroBody}>
          <p className={s.label}>PHL airport · New York · New Jersey · Delaware</p>
          <h1>
            <span>Black car service in Philadelphia.</span>{" "}
            <span>Pay less than the app.</span>
          </h1>
          <p className={s.lede}>
            Tesla Model Y and Black SUV with professional drivers, priced 10% under the cheapest
            rideshare app. Fixed before you ride, tracked live until it arrives.
          </p>
          <HeroSearch />
        </div>
      </section>

      {/* PROMISES */}
      <section className={s.promises}>
        {promises.map((x, i) => (
          <div key={x.t} data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
            <b data-count={x.count}>{x.t}</b><span>{x.d}</span>
          </div>
        ))}
      </section>

      {/* FLEET */}
      <section id="fleet" className={s.section}>
        <div className={s.head} data-reveal>
          <div>
            <p className={s.label}>The fleet</p>
            <h2>Choose your black car.</h2>
          </div>
          <p className={s.headNote}>Two cars, both kept spotless and driven by professionals.</p>
        </div>
        <div className={s.fleet}>
          {fleet.map((f, i) => (
            <article key={f.name} className={s.car} data-reveal="wipe" style={{ "--d": `${i * 140}ms` } as React.CSSProperties}>
              <div className={s.carImg}>
                <Image src={f.img} alt={f.name} fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectPosition: f.pos }} />
                <span className={s.carTag}>{f.tag}</span>
                <h3>{f.name}</h3>
              </div>
              <div className={s.carBody}>
                <p>{f.text}</p>
                <ul>{f.specs.map((x) => <li key={x}>{x}</li>)}</ul>
                <a href="#book" className={s.textLink}>Request this car <span aria-hidden>→</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className={s.pricing} data-scene="price">
        <div className={s.pricingImg}>
          <div className={s.photo} data-parallax>
            <Image src="/images/highway.jpg" alt="Black sedan on a highway at sunset" fill sizes="(max-width: 900px) 100vw, 60vw" />
          </div>
          <p className={s.windowNote}><b>{q.from} → Philadelphia</b>{q.miles} miles, door to door</p>
        </div>
        <div className={s.pricingBody} data-reveal>
          <p className={s.label}>Pricing</p>
          <h2>New York to Philadelphia. ${q.mob}.</h2>
          <p className={s.bodyWide}>
            Same Black SUV, same trip: ${cheapest - q.mob} under Lyft and ${q.uber - q.mob} under Uber.
            Before every quote we check both apps and price 10% under the cheaper one.
          </p>
          <div className={s.bars} data-reveal="bars">
            {bars.map((b) => (
              <div key={b.name} className={b.us ? `${s.bar} ${s.barUs}` : s.bar}>
                <div className={s.barHead}><span>{b.name}</span><b data-count={b.price}>{`$${b.price}`}</b></div>
                <div className={s.barTrack}><span style={{ width: `${(b.price / maxPrice) * 100}%` }} /></div>
              </div>
            ))}
          </div>
          <p className={s.caption}>
            {q.vehicle} · {q.miles} mi · Quote from Mob Dispatch. App prices estimated from posted rates,
            before surge and airport fees.
          </p>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className={s.experience} data-pin data-cover>
        <div className={s.expStick}>
          <Image src="/images/chauffeur.jpg" alt="Chauffeur driving, seen from the back seat" fill sizes="100vw"
            className={s.expImg} />
          <div className={s.expShade} />
          <div className={s.expBody}>
            <p className={s.label}>The ride</p>
            <h2>Sit back.{" "}<br />We&apos;ve got the road.</h2>
            <dl>
              {ride.map((x) => (
                <div key={x.t} data-pin-item><dt>{x.t}</dt><dd>{x.d}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className={s.section}>
        <HowItWorks thread={thread} />
      </section>

      {/* CITY */}
      <section className={s.city} data-cover>
        <div className={s.photo} data-parallax>
          <Image src="/images/philly-city-hall.jpg" alt="Broad Street and City Hall, Philadelphia, at night" fill sizes="100vw"
            className={s.cityImg} />
        </div>
        <div className={s.cityShade} />
        <div className={s.cityBody}>
          <p className={s.label}>Where we drive</p>
          <h2>Philadelphia, New York{" "}<br />and everywhere between.</h2>
          <div className={s.services}>
            {services.map((x, i) => (
              <div key={x.t} data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties}><b>{x.t}</b><span>{x.d}</span></div>
            ))}
          </div>
        </div>
      </section>

      {/* ROUTES */}
      <section id="routes" className={s.routesBand}>
        <div className={s.routesIn}>
          <div className={s.routesHead} data-reveal>
            <div>
              <p className={s.label}>Popular routes</p>
              <h2>Black car service from Philadelphia to New York, New Jersey and Delaware.</h2>
            </div>
            <p className={s.bodyWide}>
              Ride to and from Philadelphia International Airport, across Center City and the suburbs, or
              further out to New York City, Newark, JFK and LaGuardia. Every trip is a black car with a
              professional driver, and tolls are already in your price.
            </p>
          </div>
          <div data-scene="routes"><RouteList /></div>
          <dl className={s.areas}>
            {areas.map((a, i) => (
              <div key={a.name} data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties}><dt>{a.name}</dt><dd>{a.places}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      {/* BOOK */}
      <section id="book" className={s.section}>
        <div className={s.book}>
          <div data-reveal>
            <p className={s.label}>Book</p>
            <h2>Get your price.</h2>
            <p className={s.body}>
              Send the trip and we&apos;ll text your fixed fare back. Prefer to talk? Call or text us.
            </p>
            <dl className={s.contact}>
              <div><dt>Call</dt><dd><a href={site.phoneHref}>{site.phone}</a></dd></div>
              <div><dt>Text</dt><dd><a href={site.smsHref}>{site.phone}</a></dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            </dl>
          </div>
          <QuoteForm theme="cinema" title={null} />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={`${s.section} ${s.faqSection}`}>
        <div className={s.faq}>
          <h2 data-reveal>Questions before you ride.</h2>
          <div>
            {faq.map((f, i) => (
              <details key={f.q} data-reveal style={{ "--d": `${i * 50}ms` } as React.CSSProperties}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL */}
      <section className={s.final} data-scene="final">
        <div className={s.photo} data-parallax>
          <Image src="/images/philly-skyline.jpg" alt="Philadelphia skyline at dusk with traffic light trails" fill sizes="100vw"
            className={s.finalImg} />
        </div>
        <div className={s.finalShade} />
        <div className={s.finalBody} data-reveal>
          <h2>Your car is ready when you are.</h2>
          <div className={s.finalActions}>
            <a href="#book" className={s.btn}>Book a ride</a>
            <a href={site.phoneHref} className={s.btnGhost}>Call {site.phone}</a>
          </div>
        </div>
      </section>

      <footer className={s.footer}>
        <div className={s.footTop}>
          <div className={s.brand}><Logo size={22} /><span>MOB</span></div>
          <nav>
            <a href="#fleet">Fleet</a>
            <a href="#pricing">Pricing</a>
            <a href="#routes">Routes</a>
            <a href="#how">How it works</a>
            <a href="#faq">FAQ</a>
            <a href="#book">Book</a>
          </nav>
        </div>
        <div className={s.footBottom}>
          <span>Black car service · {site.city}, New York, New Jersey and Delaware</span>
          <MapCredit />
          <span>© {new Date().getFullYear()} Mob</span>
        </div>
      </footer>
    </div>
  );
}
