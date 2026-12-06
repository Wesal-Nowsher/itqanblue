// Builds the view model for one language: English is the base, Arabic overrides text only,
// so images, icons, slugs and links are shared and can never drift apart.
import { DATA } from "./content.js";
import { t, SERVICE_NAMES_AR } from "./i18n.js";
import { SERVICE_ORDER } from "./site.js";

const merge = (base, over) => base.map((item, i) => ({ ...item, ...(over?.[i] || {}) }));

function build(lang) {
  const T = t(lang);
  const ar = lang === "ar";

  // Services, in nav order, with image names derived from the key.
  const services = SERVICE_ORDER.map((slug) => {
    const base = DATA.SERVICE_PAGES.find((s) => s.slug === slug);
    const over = ar ? DATA.SERVICE_TEXT_AR[slug] : null;
    return {
      ...base, ...(over || {}),
      nameEn: base.name,                       // what gets saved with a quote
      shortName: ar ? SERVICE_NAMES_AR[slug] || base.name : base.name,
      image: `service-${base.key}`,
      image2: `service-${base.key}-2`,
    };
  });

  const P = ar ? DATA.PAGES_AR : null;
  const page = (key) => (ar ? merge(DATA.PAGES[key], P[key]) : DATA.PAGES[key]);

  const AREA_INFO = page("AREA_INFO").map((a, i) => ({
    ...a,
    name: DATA.PAGES.AREA_INFO[i].name,                            // English, always
    label: ar ? DATA.AREA_NAMES_AR[DATA.PAGES.AREA_INFO[i].name] || DATA.PAGES.AREA_INFO[i].name : DATA.PAGES.AREA_INFO[i].name,
  }));

  return {
    T, lang,
    services,
    getService: (slug) => services.find((s) => s.slug === slug),
    REASONS: page("REASONS"),
    VALUES: page("VALUES"),
    STATS: page("STATS"),
    STEPS: page("STEPS").map((s, i) => ({ ...s, n: DATA.PAGES.STEPS[i].n, image: DATA.PAGES.STEPS[i].image })),
    PEOPLE: page("PEOPLE"),
    REVIEWS: page("REVIEWS"),
    PREP: ar ? DATA.PAGES_AR.PREP : DATA.PAGES.PREP,
    FAQ_GROUPS: ar ? DATA.PAGES_AR.FAQ_GROUPS : DATA.PAGES.FAQ_GROUPS,
    AREA_INFO,
    MORE_AREAS: ar ? DATA.PAGES.MORE_AREAS.map((a) => DATA.AREA_NAMES_AR[a] || a) : DATA.PAGES.MORE_AREAS,
    // For the quote dropdown: label in the reading language, value always English.
    areas: AREA_INFO.map((a) => ({ name: a.label, nameEn: a.name })),
  };
}

const CACHE = { en: build("en"), ar: build("ar") };
export const model = (lang = "en") => CACHE[lang] || CACHE.en;
