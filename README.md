# Itqan Blue Cleaning Services LLC - Abu Dhabi

A standalone marketing site in plain HTML, CSS and JavaScript. No framework, no build
step, no admin system, no database. Open `index.html` through any static server and it runs.

- **Client-side routing.** Moving between pages never reloads the document.
- **Clean URLs.** No `.html` appears in any address: `/services/villa-cleaning`, not `/services/villa-cleaning.html`.
- **Bilingual.** Every page exists in English and in Arabic under `/ar`, with full RTL layout.
- **Light and dark themes**, remembered between visits.
- **No images required to launch.** Any picture you have not generated yet shows a labelled placeholder.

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

The site needs a server that serves `index.html` for unknown paths, because the routes are
virtual. Opening `index.html` straight off the disk works for the homepage only.

```bash
npx serve . --single
```

Then visit http://localhost:3000.

## Deploying

Push the folder as-is. The rewrite rules are already written:

- **Vercel** reads `vercel.json`.
- **Netlify** reads `netlify.toml`.
- **GitHub Pages** and similar hosts fall back to `404.html`, which is a copy of `index.html`.

If you move to another host, give it one rule: serve `/index.html` for any path that is not a
real file. Without it, a visitor who opens `/about` directly gets a 404.

## Adding the images

1. Generate them from `image-prompts/prompts.md`. Every prompt names the file to save.
2. Drop them in `assets/images/`.
3. Refresh. There is nothing to rebuild.

`.webp`, `.jpg`, `.jpeg` and `.png` all work: each slot tries the extensions in that order and
falls back to a placeholder. Expected names:

```
hero  before  after  about-team  about-story  process-arrival
service-{villa,apartment,office,maids,deep,sanitizing,sofa,carpet,window}
service-{...}-2     (the taller photo on each service page)
```

## Changing the content

| What | Where |
|---|---|
| Phone, WhatsApp, address, hours, company name | `assets/js/site.js` |
| Buttons, labels, headings, page intros (both languages) | `assets/js/i18n.js` |
| Service pages, areas, FAQs, reviews, steps | `assets/js/content.js` |
| Layout of a page | `assets/js/views.js` |
| Colours, spacing, typography | `assets/css/styles.css` |

`assets/js/site.js` is the one to edit first: it feeds the header, the footer, every call
button and the WhatsApp links.

### How the two languages fit together

English is the base. Arabic overrides **text only**, so images, icons, slugs and links are
shared and cannot drift apart. `assets/js/model.js` merges the two.

Quote submissions are always recorded in English, even from the Arabic site, so your inbox
stays consistent: a visitor who picks "جزيرة الريم" sends you `Al Reem Island`.

Adding any new string means adding it in both `en` and `ar` in `assets/js/i18n.js`.

## Where the quote form goes

There is no backend. A submission opens WhatsApp with the message already filled in.

To send it somewhere else instead, set `SUBMIT_URL` at the top of `assets/js/form.js` to your
endpoint (Formspree, your own API, anything that takes a JSON POST). WhatsApp then stays as the
fallback if that request fails.

## Structure

```
index.html          the only HTML page; everything renders into it
404.html            a copy, for hosts that fall back to it
vercel.json         rewrite + caching rules
netlify.toml        the same for Netlify
sitemap.xml         34 URLs, both languages, with hreflang
assets/
  css/styles.css    the whole stylesheet
  favicon.svg
  images/           your generated photos go here
  js/
    app.js          router, navigation, theme, menus, accordions, slider
    model.js        merges English and Arabic into one view model
    content.js      all page copy, both languages
    i18n.js         interface text, both languages
    site.js         business details
    ui.js           header, footer, icons, image slots, shared markup
    views.js        one function per page
    form.js         the quote form
image-prompts/      prompts for generating the photos
```

## Notes

- The "4.9 rating", the review quotes and the "2,500+ homes" figure came across from the
  previous site. Replace them with real numbers before you advertise the site.
- `sitemap.xml` and the `<link rel="canonical">` tags use `https://itqanblue.ae`. Change that
  to the real domain once you have it.
