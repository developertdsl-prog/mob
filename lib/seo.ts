import { site } from "./site";

/** Live address. Set NEXT_PUBLIC_SITE_URL to your domain; on Vercel it falls back to the project's production domain. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

export const seo = {
  title: "Black Car Service Philadelphia | PHL, NYC, New Jersey & Delaware | Mob",
  description:
    "Black car service from Philadelphia to PHL, New York, Newark, JFK, New Jersey and Delaware. Tesla Model Y or Black SUV, one fixed price locked when you book.",
  shareTitle: "Mob · Black car service in Philadelphia",
  keywords: [
    "black car service Philadelphia", "Philadelphia car service", "PHL airport car service",
    "Philadelphia airport black car", "Philadelphia to New York car service", "Philly to NYC black car",
    "New York to Philadelphia car service", "Philadelphia to Newark Airport car service",
    "Newark Airport to Philadelphia", "Philadelphia to JFK car service", "Philadelphia to LaGuardia car service",
    "Delaware to Philadelphia Airport car service", "Wilmington to PHL", "Philadelphia to New Jersey car service",
    "Philadelphia to Atlantic City car service", "Philadelphia to Princeton car service",
    "hourly chauffeur Philadelphia", "Philadelphia chauffeur service", "airport to airport transfer",
  ],
};

const PHL = "Philadelphia International Airport (PHL)";

export const routes = [
  { name: "PHL airport car service", note: "Every terminal, A through F", text: "PHL airport car service from Center City runs about 9 miles, usually 20 minutes. Add your flight number and we watch for delays.", pickup: "", dropoff: PHL },
  { name: "Philadelphia to New York", note: "About 95 miles · 2 hours", text: "Our Philadelphia to New York car service usually takes I-95 and the New Jersey Turnpike, then the Lincoln Tunnel into Midtown Manhattan.", pickup: "Philadelphia, PA", dropoff: "Midtown Manhattan, New York" },
  { name: "New York to Philadelphia", note: "Manhattan, Brooklyn and Queens", text: "New York to Philadelphia by black car: picked up at your door in the city, then the Turnpike and I-95 straight to Center City.", pickup: "Midtown Manhattan, New York", dropoff: "Philadelphia, PA" },
  { name: "Philadelphia to Newark Airport (EWR)", note: "About 85 miles · 1½ to 2 hours", text: "A private car from Philadelphia to Newark Airport, mostly on I-95, dropped at your terminal with tolls already in the price.", pickup: "Philadelphia, PA", dropoff: "Newark Airport (EWR)" },
  { name: "Philadelphia to JFK and LaGuardia", note: "About 110 miles · 2 to 3 hours", text: "Car service from Philadelphia to JFK usually crosses Staten Island and follows the Belt Parkway. We drive to LaGuardia too.", pickup: "Philadelphia, PA", dropoff: "JFK Airport" },
  { name: "Wilmington, Delaware to PHL", note: "About 20 miles · 25 to 35 minutes", text: "Delaware to Philadelphia Airport car service: straight up I-95 from Wilmington to your terminal at PHL.", pickup: "Wilmington, DE", dropoff: PHL },
  { name: "Philadelphia to Princeton, NJ", note: "About 45 miles · 1 hour", text: "Philadelphia to Princeton car service by I-95 and Route 1, for campus visits, meetings and events.", pickup: "Philadelphia, PA", dropoff: "Princeton, NJ" },
  { name: "Philadelphia to Atlantic City", note: "About 60 miles · 1 hour 15 minutes", text: "Philadelphia to Atlantic City car service, most of it on the Atlantic City Expressway. Book one way, or keep the car by the hour.", pickup: "Philadelphia, PA", dropoff: "Atlantic City, NJ" },
];

export const areas = [
  { name: "Philadelphia", places: "Center City, Rittenhouse, Old City, University City, the Main Line and King of Prussia" },
  { name: "New York", places: "Manhattan, Brooklyn, Queens, Penn Station, JFK and LaGuardia" },
  { name: "New Jersey", places: "Cherry Hill, Princeton, Trenton, Atlantic City, the Shore and Newark Airport" },
  { name: "Delaware", places: "Wilmington, Newark, the University of Delaware, Dover and the beaches" },
];

export const faq = [
  { q: "Which PHL terminals do you serve?", a: "All of them: Terminals A East and West, B, C, D, E and F, for both pickups and drop-offs." },
  { q: "What if my flight is delayed?", a: "Add your flight number when you book. We watch for delays so your driver is there when you actually land." },
  { q: "How long does a car from Philadelphia to New York take?", a: "Usually about 2 hours to Midtown Manhattan, and longer at rush hour or on holiday weekends." },
  { q: "Are tolls included in the price?", a: "Yes. Tolls on your route are already in your quote, and there is no surge pricing. If you need extra stops or a long wait, we confirm any change with you first." },
  { q: "Can I book a car and driver by the hour?", a: "Yes, from 2 to 12 hours. It suits meetings, nights out, weddings and events, and your driver waits between stops." },
  { q: "How many people and bags fit?", a: "The Tesla Model Y takes 4 riders and 2 bags. The Black SUV takes 6 riders and 5 bags." },
  { q: "How do I pay?", a: "Nothing is charged online. When we text to confirm your ride, we'll let you know how to pay." },
  { q: "Do you drive from one airport to another?", a: "Yes. We drive between PHL, Newark, JFK and LaGuardia, terminal to terminal. Add both flight numbers to your request." },
];

const airport = (name: string, iataCode: string) => ({ "@type": "Airport", name, iataCode });
const service = (name: string, description?: string) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, description, serviceType: "Black car service", provider: { "@id": `${siteUrl}/#business` } } });
// The placeholder number and email must not reach Google.
const realPhone = !site.phone.includes("555-01");
const realEmail = !site.email.endsWith("example.com");

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#business`,
      name: site.name,
      description:
        "Black car service based in Philadelphia: rides to and from PHL, Newark, JFK and LaGuardia airports, New York City, New Jersey and Delaware, plus hourly chauffeur service, in a Tesla Model Y or Black SUV.",
      url: `${siteUrl}/`,
      logo: `${siteUrl}/logo.svg`,
      image: `${siteUrl}/og.jpg`,
      priceRange: "$$",
      ...(realPhone && { telephone: site.phoneHref.replace("tel:", "") }),
      ...(realEmail && { email: site.email }),
      areaServed: [
        { "@type": "City", name: "Philadelphia" },
        { "@type": "City", name: "New York" },
        { "@type": "State", name: "New Jersey" },
        { "@type": "State", name: "Delaware" },
        airport("Philadelphia International Airport", "PHL"),
        airport("Newark Liberty International Airport", "EWR"),
        airport("John F. Kennedy International Airport", "JFK"),
        airport("LaGuardia Airport", "LGA"),
      ],
      makesOffer: [...routes.map((r) => service(r.name, r.text)), service("Hourly chauffeur service in Philadelphia")],
    },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: `${siteUrl}/`, name: site.name, publisher: { "@id": `${siteUrl}/#business` } },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};
