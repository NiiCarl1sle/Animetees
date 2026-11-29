# Anime Tees — website

A multi-page static website for **Anime Tees**, a premium anime streetwear brand from Ghana. Plain HTML, CSS and JavaScript. No framework and no build step needed to run it.

## Quick start

1. Unzip the folder.
2. Open `index.html` in a browser, **or** serve it locally:
   ```bash
   python3 -m http.server 8000     # then visit http://localhost:8000
   ```
3. To publish, upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, cPanel).

Fonts (Inter, Playfair Display, DM Mono, Noto Sans JP) load from Google Fonts. Offline, the site falls back to system fonts.

## Pages

| File | What it is |
|---|---|
| `index.html` | Home: hero, ticket notice, stats, About preview, 2 drops + Drop 03, 2 looks, “To be continued” card (links to Drop 03 waitlist), past-event strip |
| `shop.html` | Drops, Drop 03 “coming soon”, collections, shipping info |
| `collection.html?c=<id>` | A drop or collection with sizes and Add to bag. ids: `team7`, `sage`, `willoffire`, `aot`, `jjk`, `ds`, `dbz`, `op` |
| `lookbook.html` | All looks, tap for a larger view |
| `events.html` | “To be continued” card, then **Past events** |
| `event.html` | Akuyaku no Yoru recap page (event ended; tickets and checkout removed) |
| `our-story.html` | About us, community sign-up (`#join`), past-event galleries (`#past-villains`, `#past-arena`, `#past-nightout`) |
| `404.html` | Not-found page |

Every inner page has a **Back to home** link, and the header has a **Home** tab.

## Folder structure

```
animetees-site/
├── *.html                  Built pages (generated from src/, safe to edit directly if you prefer)
├── css/
│   ├── tokens.css          Colours, type, spacing, radii, shadows, light + dark themes
│   ├── base.css            Reset, typography, buttons, forms, utilities
│   ├── layout.css          Header, nav, mobile menu, footer, page shell
│   ├── components.css      Cards, looks, dialogs, galleries, forms
│   └── pages.css           Shop, story and event-page sections (ticket stubs, ranks, checkout)
├── js/
│   ├── icons.js            Inline SVG icon set: <span data-icon="bag"></span>
│   ├── data.js             ALL editable content: products, collections, looks, past events, tickets
│   ├── cart.js             Bag (saved in localStorage) and bag dialog
│   ├── app.js              Shared behaviour: nav state, menu, dialogs, lightbox, newsletter
│   └── pages/              One small script per page
├── assets/
│   ├── img/                Photos and logo (WebP, plus logo.png)
│   └── icons/              Favicon, app icons, and ui/*.svg (every UI icon as its own file)
├── src/                    Page templates + shared partials (header, footer, dialogs)
├── tools/build.py          Rebuilds the pages from src/
└── site.webmanifest
```

## Editing content

- **Products, collections, looks, past events, ticket prices:** edit `js/data.js`.
  - Add a past event: add an object to `AT.data.past` and drop its photos in `assets/img/`. It appears on Events and Our Story automatically, and links work at `our-story.html#past-<id>`.
  - Set a price on Sage Mode: change `price: null` to a number in `AT.data.products.sage`.
- **Event details (date, countdown):** `AT.data.event` in `js/data.js`. Ticket wording lives in `src/pages/event.html`.
- **Shared header, footer or dialogs:** edit the files in `src/partials/`, then rebuild.
- **Rebuild pages:** `python3 tools/build.py` (needs Python 3, no packages).

## Design system

Defined once in `css/tokens.css` and followed throughout:

- One loudest element per screen; 8pt spacing; radii 24 / 16 / 8.
- Three text tiers and one primary-action colour. Dark mode follows the visitor’s system setting (no toggle).
- Soft downward shadows, hairline borders, motion 200 ms ease-out (120 ms press), reduced-motion respected.
- Native `<dialog>` for the bag and photo viewer; Esc, the close button and a backdrop click all close them.
- 44 px minimum touch targets, visible focus rings, skip link, labelled forms.
- Secondary text is `#66655e` on cream (about 5:1 contrast), a little darker than the earlier prototype.

## What is a placeholder (wire these up next)

| Area | Status |
|---|---|
| Ticket payment (Paystack) | Form validates, but no charge is made. Add your call in `js/pages/event.js` (marked `TODO`). |
| Bag checkout | Button is a placeholder. Wire it in `js/cart.js` / `js/app.js`. |
| Newsletter | Validates the email only. Connect your provider in `AT.subscribe` (`js/app.js`). |
| Support links (Contact, Shipping, Returns, Size Guide), Privacy, Terms | Footer links point to `#` |
| Past events | Two entries: *Anime Arena — In The Streets* and *Anime Night Out*. The photo grouping is a guess. Replace in `data.js`. |
| Drop 03 silhouettes | Generic cloaked figures in wide hats, drawn in SVG. Not specific characters. Swap in licensed artwork if you have it. |
| Collections other than Will of fire | Show “coming soon” until products are added in `data.js` |

## Notes

- The bag is stored in the visitor’s browser (`localStorage`) and shared across pages.
- Anime characters and artwork shown in photos and illustrations belong to their rights holders. Make sure you have the rights to use them commercially.
- Browsers: current Chrome, Edge, Safari and Firefox.
