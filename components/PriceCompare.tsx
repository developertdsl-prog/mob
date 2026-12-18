import { exampleQuote as q } from "@/lib/site";
import styles from "./PriceCompare.module.css";

/** The Dispatch quote card, rebuilt for customers. theme: dark | light */
export function PriceCompare({ theme = "dark" }: { theme?: "dark" | "light" }) {
  const rows = [
    { name: "Mob", price: q.mob, us: true },
    { name: "Uber", price: q.uber },
    { name: "Lyft", price: q.lyft },
  ];
  const max = Math.max(...rows.map((r) => r.price));
  const cheapestApp = Math.min(q.uber, q.lyft);

  return (
    <div className={styles.card} data-theme={theme}>
      <div className={styles.route}>
        <span>{q.from}</span>
        <span className={styles.arrow} aria-hidden>→</span>
        <span>{q.to}</span>
      </div>
      <p className={styles.meta}>
        {q.vehicle} · {q.miles} mi · about {q.minutes} min
      </p>
      <p className={styles.label}>Your Mob price</p>
      <p className={styles.price}>${q.mob}</p>
      <ul className={styles.bars}>
        {rows.map((r) => (
          <li key={r.name}>
            <span>{r.name}</span>
            <span className={styles.track}>
              <span
                className={r.us ? styles.fillUs : styles.fill}
                style={{ width: `${(r.price / max) * 100}%` }}
              />
            </span>
            <span className={styles.amt}>${r.price}</span>
          </li>
        ))}
      </ul>
      <p className={styles.save}>Beats the cheapest app by ${cheapestApp - q.mob}.</p>
      <p className={styles.note}>
        Example quote. App prices are estimates from posted rates and leave out surge.
      </p>
    </div>
  );
}
