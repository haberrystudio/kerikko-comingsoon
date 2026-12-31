# Kerikko website

Coming-soon and waitlist website for Kerikko, a ride sharing app for India. English and Malayalam. Built with Next.js (App Router), React and TypeScript.

## Run it on your computer

Needs Node.js 22 or newer.

```
npm install
npm run dev
```

Open http://localhost:4180. Local sign-ups are saved in `data/`, which is never committed. To send them to the Google Sheet instead, create `.env.local` with `SHEET_URL=<web app link>`.

## What is where

| Path                                        | What it does                                                                                       |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `content/`                                  | All wording, districts, cities, states, routes and questions, in both languages                    |
| `app/(en)`, `app/(ml)`                      | The pages: English at `/`, Malayalam at `/ml`                                                      |
| `components/`                               | Page layouts, the waitlist ticket and address suggestions                                          |
| `app/globals.css`                           | Styles                                                                                             |
| `app/api/waitlist`, `lib/store.ts`          | Saves sign-ups                                                                                     |
| `app/api/places`, `lib/towns.ts`            | Address suggestions                                                                                |
| `lib/seo.ts`, `app/sitemap.ts`, `robots.ts` | Titles, language links, structured data, sitemap                                                   |
| `sheet/Code.gs`                             | Google Apps Script that writes sign-ups to a Google Sheet                                          |
| `lib/demand.ts`, `lib/live-demand.ts`        | The route graph: matches typed places to states, districts and cities, and counts them                                 |
| `scripts/export.mjs`                        | Saves the waitlist as a spreadsheet: `npm run export` (local) or `npm run export -- --live` (Blob) |

## The route graph

The home page shows where in India people start from and go to: a map shaded by state, and the top places (Kerala by district, other states by city, at most 4 from one state). A place or state appears from its third sign-up. The site asks `sheet/Code.gs` for totals at most every 10 minutes. The script never reads the contact column, and the page only ever shows our own place names and numbers, never what someone typed. Until the sheet runs a version of the script that has `doGet`, the graph shows the first count, saved in `content/demand.ts`. To count a new spelling, add it to `EXTRA` (Kerala) or `EXTRA_CITIES` in `lib/demand.ts`.

After changing `sheet/Code.gs`: paste it into Apps Script, then Deploy > Manage deployments > Edit > New version. That keeps the same link. A new deployment would get a different one.

## Put it online (Vercel)

1. Import this repository in Vercel. It detects Next.js by itself; keep the build settings as they are.
2. Add `SHEET_URL` as an environment variable **before** deploying. To get the link: in the Google Sheet, open Extensions > Apps Script, paste `sheet/Code.gs`, run `setup`, and deploy it as a web app (Execute as: Me, Access: Anyone). Keep that link private. Without `SHEET_URL`, sign-ups need a private Vercel Blob store connected to the project.
3. Add `kerikko.com` as the primary domain. If the address ever changes, set `SITE_URL`.
4. Add the site to Google Search Console and submit `https://kerikko.com/sitemap.xml`.

Every city is listed on the Kerala and India pages. Avoid adding one near-identical page per city: Google treats those as spam. Add a city page only when it has something real of its own, such as live rides.

## Credits

Place data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), searched with [Photon](https://photon.komoot.io). Map of India made from [States](https://projects.datameet.org/maps/) by DataMeet India, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), simplified. Fonts are under the SIL Open Font License; see `public/fonts`.
