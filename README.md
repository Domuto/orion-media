# Orion Media — portfolio site

Next.js 15 (App Router) + plain CSS. No Tailwind, no UI library, no build plugins —
one stylesheet and one content file, so everything is editable without hunting.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
```

```bash
npm run build && npm start   # production check
```

## Where things live

```
data/site.js              ← ALL copy, projects, photos, services, testimonials
app/globals.css           ← design tokens + every style, in labelled sections
app/page.jsx              ← homepage section order
app/work/[slug]/page.jsx  ← project detail template (one per project, auto-generated)
app/api/contact/route.js  ← contact endpoint (currently logs; wire up mail here)
components/               ← Nav, Hero, WorkGrid, ClientStrip, Gallery, ContactForm, Belt, Reveal, Footer
```

**You will mostly edit `data/site.js`.** Adding a project there creates its card,
its detail page, and its sitemap entry — no other file needs touching.

## The design, briefly

- **Palette** — deep night navy (`--ink`) against warm bone (`--bone`), with a single
  ember accent (`--ember`) sampled from the golden-hour light in the existing photography.
  The page alternates dark → light → dark so it has a rhythm instead of one long scroll.
- **Type** — Anton (condensed display, poster scale) over Space Grotesk (body). Loaded
  from Google Fonts via a stylesheet link in `app/layout.jsx`.
- **Signature** — Orion's Belt. Three diamonds set on the constellation's actual slight
  diagonal, used as the nav mark, section mark, and card accent (`components/Belt.jsx`).
- **Hero** — the headline is filled with Orion's own photography via `background-clip: text`,
  cross-fading every 6s. The agency's product literally forms the words. There is a
  solid-colour fallback for browsers without `background-clip`, and the animation is
  disabled under `prefers-reduced-motion`.

All colours and sizes are CSS custom properties at the top of `globals.css` — change
`--ember` there and it updates everywhere.

## Photos

Images currently load from the Wix CDN using the `img()` helper in `data/site.js`,
which lets you request any size:

```js
img("72c67e_abc123~mv2.jpg", 1600, 900, "fp_0.43_0.31")
//   media id                 w     h     optional focal point
```

**Before going live you should host them yourself** — the CDN URLs are outside your
control and could change. Download the originals, drop them in `public/work/<slug>/`,
and replace the `img(...)` calls with `"/work/<slug>/name.jpg"`. Nothing else changes.
If you do that, swap the `<img>` tags for `next/image` to get automatic optimisation
(`next.config.mjs` already allows the Wix hostname for the meantime).

## Contact form

Posts to `/api/contact`, which validates and logs. If the request fails it falls back to
opening the visitor's mail client so nothing is lost. To actually send mail, follow the
comment block at the top of `app/api/contact/route.js` — it has a Resend example. Set
`site.email` in `data/site.js` to the real inbox.

## Deploy

Push to GitHub, import in Vercel, done — no environment variables needed until you wire
up mail. Framework preset auto-detects as Next.js.

## Known gaps

- **Precision Concrete** and **Diamond Kitchen & Bath** had no photography on the old
  site. They render as typographic tiles and turn into normal photo cards the moment you
  add anything to their `images` arrays.
- Several **client logos** were unnamed files on the old site. They are in the strip with
  `name: "Client"` — rename them in `clientLogos` as you identify them (only affects alt text).
- **Project summaries** for Oakley, Atlanta Helicopters, Live! At The Battery, and Avery
  Northwinds were written to match the work, since the old site had photos but no copy for
  them. Worth a read-through before launch.
- `site.email` is a placeholder.
