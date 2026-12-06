# Itqan Blue Cleaning Services LLC - Abu Dhabi

A standalone static site in plain HTML, CSS and JavaScript. No framework, no build step, no
admin system, no database.

This is a faithful port of the existing Next.js site, not a redesign. The stylesheet is the
original `app/(v1)/globals.css` copied verbatim, the page copy is the original content modules
copied verbatim, and the React components were rewritten as plain template functions that emit
the same markup and the same class names. Two things changed: the photos, and every Dubai
reference became an Abu Dhabi one.

Verified against the live original: all 18 pages (9 English, 9 Arabic) render an **identical DOM
tree** - same node count, same tags, same classes, in the same order.

- **Client-side routing.** Moving between pages never reloads the document.
- **Clean URLs.** No `.html` in any address: `/services/villa-cleaning`.
- **Bilingual.** Every page exists in English and Arabic under `/ar`, with full RTL.
- **Light and dark themes**, remembered between visits.

## Pages

| English | Arabic |
|---|---|
| `/` | `/ar` |
| `/services` | `/ar/services` |
| `/services/<slug>` (9 services) | `/ar/services/<slug>` |
| `/about` | `/ar/about` |
| `/how-it-works` | `/ar/how-it-works` |
| `/areas` | `/ar/areas` |
| `/faq` | `/ar/faq` |
| `/contact` | `/ar/contact` |
| `/quote` | `/ar/quote` |

Service slugs: `villa-cleaning`, `apartment-cleaning`, `office-cleaning`, `maids-services`,
`deep-cleaning`, `sanitizing-disinfecting`, `sofa-cleaning`, `carpet-cleaning`, `window-cleaning`.

## Running it locally

The routes are virtual, so you need a server that serves `index.html` for unknown paths.
Opening `index.html` off the disk works for the homepage only.

```bash
npx serve . --single
```

Then visit http://localhost:3000.

## Deploying

Push the folder as-is. The rewrite rules are already written:

- **Vercel** reads `vercel.json`.
- **Netlify** reads `netlify.toml`.
- **GitHub Pages** and similar hosts fall back to `404.html`, a copy of `index.html`.

On any other host, give it one rule: serve `/index.html` for any path that is not a real file.
Without it, a visitor who opens `/about` directly gets a 404.

## The images

All 24 are in `assets/images/`. To replace one, drop in a file with the same name - there is
nothing to rebuild. `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif` and `.gif` all work.

If you add or rename files, update the list in `assets/js/image-manifest.js`:

```bash
ls assets/images | sed 's/^/  "/;s/$/",/'
```

A name not in that manifest renders a labelled placeholder rather than a broken image.
The prompts the photos came from are in `image-prompts/`.

## Changing the content

| What | Where |
|---|---|
| Phone, WhatsApp, company name, area list | `assets/js/site.js` |
| Every interface string, both languages | `assets/js/content/i18n.js` |
| Service pages | `assets/js/content/services.js` + `content/ar/services.js` |
| Areas, FAQs, reviews, steps, values | `assets/js/content/pages.js` + `content/ar/pages.js` |
| Page layout | `assets/js/views.js` |
| Header and footer | `assets/js/chrome.js` |
| Colours, spacing, typography | `assets/css/styles.css` |

`assets/js/site.js` is the one to edit first: it feeds the header, the footer, every call button
and the WhatsApp links.

### How the two languages fit together

English is the base. Arabic overrides **text only**, so images, icons, slugs and links are shared
and cannot drift apart - `assets/js/content/index.js` merges them.

Quote submissions are always recorded in English, even from the Arabic site: a visitor who picks
"جزيرة الريم" sends you `Al Reem Island`. Any new string has to be added to both `en` and `ar`
in `content/i18n.js`.

## Where the quote form goes

There is no backend. A submission opens WhatsApp with the message already filled in.

To send it somewhere else, set `SUBMIT_URL` in `assets/js/site.js` to your endpoint (Formspree,
your own API, anything that accepts a JSON POST).

## Structure

```
index.html            the only HTML page; everything renders into it
404.html              a copy, for hosts that fall back to it
vercel.json           rewrite + caching rules
netlify.toml          the same for Netlify
sitemap.xml           34 URLs, both languages, with hreflang
assets/
  css/fonts.css       the font variables Next used to supply
  css/styles.css      the original stylesheet, unchanged
  favicon.svg
  images/             the 24 photos
  js/
    app.js            router, navigation, theme, menu, rotator
    chrome.js         header, footer, mobile bar
    views.js          one function per page
    ui.js             image slots, icons, logo, shared blocks
    quote-form.js     the quote form
    site.js           business details
    image-manifest.js which image files exist
    content/          all page copy, English and Arabic
image-prompts/        the prompts the photos came from
```

## Notes

- The "4.9 rating", the review quotes and the "2,500+ homes" figure came across from the previous
  site. Replace them with real numbers before you advertise this.
- `sitemap.xml` and the canonical tags use `https://itqanblue.ae`. Change that to the real domain.
