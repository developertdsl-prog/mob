import Image from "next/image";
import { Logo } from "@/components/Logo";
import { QuoteForm } from "@/components/QuoteForm";
import { exampleQuote as q, site } from "@/lib/site";
import { HeroSearch } from "./_home/HeroSearch";
import s from "./home.module.css";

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
    specs: ["All-electric", "Quiet cabin", "City & airport"],
  },
  {
    name: "Black SUV",
    tag: "Executive",
    img: "/images/black-suv.jpg",
    pos: "40% 60%",
    text: "Room for the group and the luggage. Made for long distance, events and hourly bookings.",
    specs: ["Extra space", "Luggage room", "Long distance"],
  },
];

const thread = [
  { me: true, text: "Hi, need a car from SoHo to Philly on Friday at 2pm. Two of us and three bags." },
  { me: false, text: `Black SUV, $${q.mob}. That's 10% under the cheapest app for that trip. Reply YES to book.` },
  { me: true, text: "YES" },
  { me: false, text: "Booked for Friday, 2:00 pm. We'll text a live link when your driver sets off." },
];

const services = [
  { t: "City rides", d: "Dinners, meetings and nights out across Philadelphia." },
  { t: "Airport transfers", d: "To and from the airport, door to terminal, bags included." },
  { t: "Long distance", d: "New York, the shore and anywhere along the corridor." },
  { t: "By the hour", d: "Keep the car and driver for as long as you need." },
];

export default function Home() {
  return (
    <div className={s.page}>
      {/* HERO */}
      <section className={s.hero}>
        <Image src="/images/hero-model-y.jpg" alt="Black Tesla Model Y parked under lights at night" fill priority
          sizes="100vw" className={s.heroImg} />
        <div className={s.heroShade} />

        <header className={s.top}>
          <a href="#" className={s.brand} aria-label="Mob home">
            <Logo size={26} />
            <span>MOB</span>
          </a>
          <nav className={s.nav}>
            <a href="#fleet">Fleet</a>
            <a href="#pricing">Pricing</a>
            <a href="#how">How it works</a>
            <a href="#book">Contact</a>
          </nav>
          <a href={site.phoneHref} className={s.topPhone}>{site.phone}</a>
          <a href="#book" className={s.topBook}>Book a ride</a>
        </header>

        <div className={s.heroBody}>
          <p className={s.label}>Private chauffeur service · Philadelphia</p>
          <h1>
            Arrive in a black car.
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
        <div><b>10%</b><span>under the cheapest app</span></div>
        <div><b>Fixed</b><span>price, agreed before pickup</span></div>
        <div><b>Live</b><span>driver tracking by text</span></div>
        <div><b>Hourly</b><span>or point to point</span></div>
      </section>

      {/* FLEET */}
      <section id="fleet" className={s.section}>
        <div className={s.head}>
          <div>
            <p className={s.label}>The fleet</p>
            <h2>Choose your car.</h2>
          </div>
          <p className={s.headNote}>Two cars, both kept spotless and driven by professionals.</p>
        </div>
        <div className={s.fleet}>
          {fleet.map((f) => (
            <article key={f.name} className={s.car}>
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
      <section id="pricing" className={s.pricing}>
        <div className={s.pricingImg}>
          <Image src="/images/highway.jpg" alt="Black sedan on a highway at sunset" fill sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
        <div className={s.pricingBody}>
          <p className={s.labelDark}>Pricing</p>
          <h2>New York to Philadelphia. ${q.mob}.</h2>
          <p className={s.bodyDark}>
            Same Black SUV, same trip: ${cheapest - q.mob} under Lyft and ${q.uber - q.mob} under Uber.
            Before every quote we check both apps and price 10% under the cheaper one.
          </p>
          <div className={s.bars}>
            {bars.map((b) => (
              <div key={b.name} className={b.us ? `${s.bar} ${s.barUs}` : s.bar}>
                <div className={s.barHead}><span>{b.name}</span><b>${b.price}</b></div>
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
      <section className={s.experience}>
        <Image src="/images/chauffeur.jpg" alt="Chauffeur driving, seen from the back seat" fill sizes="100vw"
          className={s.expImg} />
        <div className={s.expShade} />
        <div className={s.expBody}>
          <p className={s.label}>The ride</p>
          <h2>Sit back.<br />We&apos;ve got the road.</h2>
          <dl>
            <div><dt>Professional drivers</dt><dd>Experienced, discreet and on time. They know the city and the corridor.</dd></div>
            <div><dt>Live tracking</dt><dd>A private link shows your car on the map from the moment it sets off.</dd></div>
            <div><dt>Clean, quiet cars</dt><dd>Spotless inside and out, with a fare that never changes on the way.</dd></div>
          </dl>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className={s.section}>
        <div className={s.how}>
          <div>
            <p className={s.label}>How it works</p>
            <h2>Booked in one text thread.</h2>
            <ol className={s.steps}>
              <li><b>Send your trip</b><span>Pickup, drop-off and time. Text us, call, or use the form.</span></li>
              <li><b>Get one price</b><span>We reply with your car and a fixed fare, 10% under the cheapest app.</span></li>
              <li><b>Ride</b><span>Reply YES. Your live link arrives when the driver sets off.</span></li>
            </ol>
          </div>
          <div className={s.phone}>
            <div className={s.phoneBar}>
              <span className={s.avatar}><Logo size={14} /></span>
              <span><b>Mob</b><small>{site.phone}</small></span>
            </div>
            <div className={s.thread}>
              {thread.map((m, i) => <p key={i} className={m.me ? s.me : s.them}>{m.text}</p>)}
              <div className={s.linkCard}>
                <span className={s.linkMap} aria-hidden><i /></span>
                <span><b>Your driver is on the way</b><small><i className={s.liveDot} /> Live location · Black SUV</small></span>
              </div>
            </div>
            <p className={s.phoneNote}>Example conversation</p>
          </div>
        </div>
      </section>

      {/* CITY */}
      <section className={s.city}>
        <Image src="/images/philly-city-hall.jpg" alt="Broad Street and City Hall, Philadelphia, at night" fill sizes="100vw"
          className={s.cityImg} />
        <div className={s.cityShade} />
        <div className={s.cityBody}>
          <p className={s.label}>Where we drive</p>
          <h2>Philadelphia, New York<br />and everywhere between.</h2>
          <div className={s.services}>
            {services.map((x) => (
              <div key={x.t}><b>{x.t}</b><span>{x.d}</span></div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOK */}
      <section id="book" className={s.section}>
        <div className={s.book}>
          <div>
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

      {/* FINAL */}
      <section className={s.final}>
        <Image src="/images/philly-skyline.jpg" alt="Philadelphia skyline at dusk with traffic light trails" fill sizes="100vw"
          className={s.finalImg} />
        <div className={s.finalShade} />
        <div className={s.finalBody}>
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
            <a href="#how">How it works</a>
            <a href="#book">Book</a>
          </nav>
        </div>
        <div className={s.footBottom}>
          <span>Private chauffeur service · {site.city}, New York and between</span>
          <span>© {new Date().getFullYear()} Mob</span>
        </div>
      </footer>
    </div>
  );
}
