"use client";

import s from "../home.module.css";

/** Booking bar in the hero. Hands the trip to the full form in #book. */
export function HeroSearch() {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    window.dispatchEvent(
      new CustomEvent("mob:prefill", {
        detail: {
          pickup: String(f.get("pickup") || ""),
          dropoff: String(f.get("dropoff") || ""),
          when: String(f.get("when") || ""),
        },
      }),
    );
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  return (
    <form className={s.search} onSubmit={onSubmit}>
      <label>
        <span>From</span>
        <input name="pickup" placeholder="Address, hotel or airport" />
      </label>
      <label>
        <span>To</span>
        <input name="dropoff" placeholder="Where are you going?" />
      </label>
      <label>
        <span>When</span>
        <input name="when" type="datetime-local" />
      </label>
      <button>See my price</button>
    </form>
  );
}
