"use client";

import { useEffect, useState } from "react";
import styles from "./QuoteForm.module.css";

type Status = "idle" | "sending" | "sent" | "error";
const VEHICLES = ["Tesla Model Y", "Black SUV"] as const;
const TRIPS = ["Point to point", "Hourly"] as const;

/** Customer quote request. Posts to /api/quote, which forwards to Dispatch when configured. */
export function QuoteForm({ theme = "dark", title = "Get a quote" }: { theme?: "dark" | "light" | "premium" | "paper" | "cinema"; title?: string | null }) {
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [when, setWhen] = useState("");
  const [vehicle, setVehicle] = useState<(typeof VEHICLES)[number]>("Tesla Model Y");
  const [trip, setTrip] = useState<(typeof TRIPS)[number]>("Point to point");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  // The hero booking bar sends pickup / drop-off here.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const d = (e as CustomEvent<{ pickup?: string; dropoff?: string; vehicle?: string; when?: string }>).detail;
      if (d.pickup) setPickup(d.pickup);
      if (d.dropoff) setDropoff(d.dropoff);
      if (d.when) setWhen(d.when);
      if (d.vehicle === "Black SUV" || d.vehicle === "Tesla Model Y") setVehicle(d.vehicle);
      setStatus("idle");
    };
    window.addEventListener("mob:prefill", onPrefill);
    return () => window.removeEventListener("mob:prefill", onPrefill);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, vehicle, trip }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Try again.");
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className={styles.form} data-theme={theme}>
        <div className={styles.done}>
          <p className={styles.doneTitle}>Request received.</p>
          <p>We'll text you your price shortly.</p>
          <button className={styles.ghost} onClick={() => setStatus("idle")}>Quote another trip</button>
        </div>
      </div>
    );
  }

  return (
    <form className={styles.form} data-theme={theme} onSubmit={onSubmit}>
      {title && (
        <div className={styles.head}>
          <h3>{title}</h3>
          <span className={styles.live}><i /> Dispatch online</span>
        </div>
      )}

      <label className={styles.field}>
        <span>Pickup</span>
        <input name="pickup" required placeholder="Address, hotel or airport" autoComplete="street-address" value={pickup} onChange={(e) => setPickup(e.target.value)} />
      </label>
      {trip === "Point to point" && (
        <label className={styles.field}>
          <span>Drop-off</span>
          <input name="dropoff" required placeholder="Where are you going?" value={dropoff} onChange={(e) => setDropoff(e.target.value)} />
        </label>
      )}

      <div className={styles.field}>
        <span>Vehicle</span>
        <div className={styles.toggle} role="radiogroup" aria-label="Vehicle">
          {VEHICLES.map((v) => (
            <button type="button" key={v} role="radio" aria-checked={vehicle === v}
              className={vehicle === v ? styles.on : undefined} onClick={() => setVehicle(v)}>{v}</button>
          ))}
        </div>
      </div>
      <div className={styles.field}>
        <span>Trip type</span>
        <div className={styles.toggle} role="radiogroup" aria-label="Trip type">
          {TRIPS.map((t) => (
            <button type="button" key={t} role="radio" aria-checked={trip === t}
              className={trip === t ? styles.on : undefined} onClick={() => setTrip(t)}>{t}</button>
          ))}
        </div>
      </div>

      <div className={styles.row}>
        <label className={styles.field}>
          <span>When</span>
          <input name="when" type="datetime-local" required value={when} onChange={(e) => setWhen(e.target.value)} />
        </label>
        {trip === "Hourly" ? (
          <label className={styles.field}>
            <span>Hours</span>
            <input name="hours" type="number" min={2} max={12} defaultValue={3} required />
          </label>
        ) : (
          <label className={styles.field}>
            <span>Passengers</span>
            <input name="passengers" type="number" min={1} max={6} defaultValue={1} />
          </label>
        )}
      </div>
      <div className={styles.row}>
        <label className={styles.field}>
          <span>Name</span>
          <input name="name" required autoComplete="name" />
        </label>
        <label className={styles.field}>
          <span>Mobile</span>
          <input name="phone" type="tel" required autoComplete="tel" placeholder="We text your quote" />
        </label>
      </div>

      <label className={styles.field}>
        <span>Flight number or notes (optional)</span>
        <input name="notes" maxLength={400} placeholder="AA 1847, extra stop, car seat…" />
      </label>

      {status === "error" && <p className={styles.error}>{error}</p>}
      <button className={styles.submit} disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Text me my price"}
      </button>
      <p className={styles.fine}>No account, no app. Your driver's live location comes by text.</p>
    </form>
  );
}
