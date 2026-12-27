# kerikko-comingsoon

Coming-soon and waitlist website for Kerikko, a ride sharing app for India. English and Malayalam.

## Run it on your computer

Needs Node.js 22 or newer.

```
npm install
npm run dev
```

Open http://localhost:4180. Local sign-ups are saved in `data/`, which is never committed.

## What is where

| Path | What it does |
| --- | --- |
| `make_page.py` | All text, styles and page scripts. Run `python make_page.py` after editing; it writes `public/index.html`, `style.css` and `app.js` |
| `public/towns.js` | Built-in town suggestions |
| `api/waitlist.js` | Saves sign-ups |
| `api/places.js` | Address suggestions |
| `export.js` | Saves the waitlist as a spreadsheet: `node export.js` (local) or `node export.js --live` |

## Put it online (Vercel)

1. Import this repository in Vercel.
2. Create a **private** Blob store and connect it to the project. Sign-ups are saved there.
3. Set `SITE_URL` to the live address, run `python make_page.py` and commit, so shared links show a picture.

## Credits

Place data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), searched with [Photon](https://photon.komoot.io). Fonts are under the SIL Open Font License; see `public/fonts`.
