import Link from "next/link";
import styles from "./DemoSwitcher.module.css";

const demos = [
  { href: "/demo-1", label: "1 · Noir" },
  { href: "/demo-2", label: "2 · Cream" },
  { href: "/demo-3", label: "3 · Live" },
];

/** Floating pill so reviewers can flip between the three landing page concepts. */
export function DemoSwitcher({ current }: { current: string }) {
  return (
    <nav className={styles.switcher} aria-label="Design demos">
      <Link href="/demos" className={styles.all}>All demos</Link>
      {demos.map((d) => (
        <Link
          key={d.href}
          href={d.href}
          className={d.href === current ? styles.active : undefined}
          aria-current={d.href === current ? "page" : undefined}
        >
          {d.label}
        </Link>
      ))}
    </nav>
  );
}
