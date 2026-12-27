# kerikko-comingsoon

Coming-soon and waitlist website for Kerikko, a ride sharing app for India. English and Malayalam.

## Run it on your computer

Needs Node.js 22 or newer.

```
npm install
npm run dev
```

Open http://localhost:4180. Local sign-ups are saved in `data/`, which is never committed. To send them to the Google Sheet instead, create `.env.local` with `SHEET_URL=<web app link>`.

## What is where

| Path | What it does |
| --- | --- |
| `make_page.py` | All text, styles and page scripts. Run `python make_page.py` after editing; it writes `public/index.html`, `style.css` and `app.js` |
| `public/towns.js` | Built-in town suggestions |
| `api/waitlist.js` | Saves sign-ups |
| `sheet/Code.gs` | Google Apps Script that writes sign-ups to a Google Sheet |
| `api/places.js` | Address suggestions |
| `export.js` | Saves the waitlist as a spreadsheet: `node export.js` (local) or `node export.js --live` |

## Put it online (Vercel)

1. Import this repository in Vercel.
2. Choose where sign-ups go. **Google Sheet:** in the sheet, open Extensions > Apps Script, paste `sheet/Code.gs`, run `setup`, deploy it as a web app (Execute as: Me, Access: Anyone) and save its link in Vercel as the `SHEET_URL` environment variable. Keep that link private. **Or Vercel Blob:** create a private Blob store and connect it to the project.
3. Set `SITE_URL` to the live address, run `python make_page.py` and commit, so shared links show a picture.

## Credits

Place data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), searched with [Photon](https://photon.komoot.io). Fonts are under the SIL Open Font License; see `public/fonts`.
