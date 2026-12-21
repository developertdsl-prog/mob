import { NextResponse } from "next/server";

type QuoteRequest = {
  name?: string; phone?: string; pickup?: string; dropoff?: string; when?: string;
  vehicle?: string; trip?: string; hours?: string; passengers?: string; notes?: string;
};

const clean = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/**
 * Receives quote requests from the landing pages.
 * Set DISPATCH_WEBHOOK_URL in Vercel to forward each request to Mob Dispatch
 * (or Zapier / Slack / email). Without it, requests are only logged.
 */
export async function POST(req: Request) {
  let body: QuoteRequest;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const quote = {
    name: clean(body.name, 80),
    phone: clean(body.phone, 30),
    pickup: clean(body.pickup),
    dropoff: clean(body.dropoff),
    when: clean(body.when, 40),
    vehicle: clean(body.vehicle, 40),
    trip: clean(body.trip, 40),
    hours: clean(body.hours, 4),
    passengers: clean(body.passengers, 4),
    notes: clean(body.notes, 400),
    source: "website",
    receivedAt: new Date().toISOString(),
  };

  if (!quote.name || !quote.phone || !quote.pickup || !quote.when) {
    return NextResponse.json({ error: "Please fill in pickup, time, name and mobile." }, { status: 400 });
  }
  if (quote.trip !== "Hourly" && !quote.dropoff) {
    return NextResponse.json({ error: "Please add a drop-off." }, { status: 400 });
  }
  if (quote.phone.replace(/\D/g, "").length < 10) {
    return NextResponse.json({ error: "Please enter a full mobile number." }, { status: 400 });
  }

  const hook = process.env.DISPATCH_WEBHOOK_URL;
  if (hook) {
    try {
      const res = await fetch(hook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(quote),
      });
      if (!res.ok) throw new Error(`Webhook ${res.status}`);
    } catch (err) {
      console.error("Quote forward failed", err);
      return NextResponse.json({ error: "We couldn't send that. Please call or text us." }, { status: 502 });
    }
  } else {
    console.log("Quote request (no DISPATCH_WEBHOOK_URL set):", quote);
  }

  return NextResponse.json({ ok: true });
}
