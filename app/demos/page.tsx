import Link from "next/link";
import { Logo } from "@/components/Logo";
import styles from "./page.module.css";

const demos = [
  {
    href: "/",
    n: "★",
    name: "Premium (main)",
    blurb: "The flagship page: glowing rings, glass booking bar, live-tracking phone, fleet and booking.",
    look: styles.lookNoir,
  },
  {
    href: "/demo-1",
    n: "01",
    name: "Noir",
    blurb: "All black, big type, cream accents. Feels like Dispatch, so the brand and the back end match.",
    look: styles.lookNoir,
  },
  {
    href: "/demo-2",
    n: "02",
    name: "Cream",
    blurb: "Light, editorial and calm. Serif headlines and the rings as large artwork. Reads premium.",
    look: styles.lookCream,
  },
  {
    href: "/demo-3",
    n: "03",
    name: "Live",
    blurb: "Built around the live map. An animated route shows the driver coming to you, with the quote panel up top.",
    look: styles.lookLive,
  },
];

export default function Home() {
  return (
    <main className={styles.main}>
      <header className={styles.head}>
        <Logo size={44} />
        <div>
          <p className={styles.kicker}>Mob · Landing page</p>
          <h1>Landing page directions.</h1>
        </div>
      </header>
      <ul className={styles.grid}>
        {demos.map((d) => (
          <li key={d.href}>
            <Link href={d.href} className={styles.card}>
              <div className={`${styles.look} ${d.look}`}>
                <Logo size={56} />
              </div>
              <div className={styles.body}>
                <span className={styles.n}>{d.n}</span>
                <h2>{d.name}</h2>
                <p>{d.blurb}</p>
                <span className={styles.open}>Open demo →</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
