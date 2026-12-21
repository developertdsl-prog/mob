# Mob landing page (3 demos)

Next.js 16 (App Router) site with three landing page directions for Mob:

| Route | Concept |
|---|---|
| `/` | Main landing page (cinematic, photo-led) |
| `/demos` | Picker page for the earlier concepts |
| `/demo-1` | **Noir**: all black, big type, matches Mob Dispatch |
| `/demo-2` | **Cream**: light, editorial, serif headlines |
| `/demo-3` | **Live**: animated live map hero, built around driver tracking |

A floating switcher at the bottom of each demo lets you jump between them. Delete
`components/DemoSwitcher.tsx` (and its usages) once a direction is chosen, and move that
demo's `page.tsx` to `app/page.tsx`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project → Import** the repo. It detects Next.js; keep the defaults.
3. (Optional) Add env var `DISPATCH_WEBHOOK_URL` so quote requests are POSTed to Dispatch,
   Zapier, Slack, etc. Without it, requests are only logged in Vercel's function logs.

Or from the terminal: `npx vercel` (preview) and `npx vercel --prod`.

## SEO

Everything is in `lib/seo.ts`: title, description, keywords, routes, service areas, FAQ and the
structured data Google reads. `/sitemap.xml` and `/robots.txt` are generated.

- Set `NEXT_PUBLIC_SITE_URL` in Vercel (for example `https://yourdomain.com`) and redeploy.
- After launch, add the domain in Google Search Console and submit `/sitemap.xml`.

## Before going live

- `lib/site.ts`: replace the placeholder phone number and email.
- `lib/site.ts`: `exampleQuote` is the SoHo → Philadelphia quote from Dispatch. Update if needed.
- `app/api/quote/route.ts`: the quote form posts here. Payload fields: name, phone, pickup,
  dropoff, when, vehicle, trip, hours, passengers, source, receivedAt.

## Live map

`app/_home/LiveMap.tsx` draws the animated city map behind the whole page. It loads after the page and
uses MapLibre with free OpenFreeMap tiles: no key or billing, but keep the credit line in the corner.
Edit `STOPS` to change the hero cities. `lib/roadLegs.ts` holds the road shapes, in the same order as
`routes` in `lib/seo.ts`. Remove `<LiveMap />` from `app/page.tsx` to go back to the photos.

## Photos

Main page photos are from Unsplash (free to use under the Unsplash License), saved in
`public/images/`. Swap in photos of your own cars when you have them; keep the same file names.

| File | Unsplash photo |
|---|---|
| hero-model-y.jpg | https://unsplash.com/photos/XyIX0HhrQcE |
| model-y-rear.jpg | https://unsplash.com/photos/7AdxBYUrKeA |
| black-suv.jpg | https://unsplash.com/photos/3ZdKPcSQRIs |
| chauffeur.jpg | images.unsplash.com/photo-1596032457104-baa1f5f9372a |
| highway.jpg | images.unsplash.com/photo-1765446607381-f904be20ba97 |
| philly-city-hall.jpg | images.unsplash.com/photo-1543372993-5fc1fc83caac |
| philly-skyline.jpg | images.unsplash.com/photo-1565656751223-cd1fc6a1d6af |
