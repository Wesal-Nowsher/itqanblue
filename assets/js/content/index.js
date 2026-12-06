// All v1 page content for one language. English is the base; Arabic replaces only the text,
// so images, icons, slugs and links stay shared.
import { SERVICE_PAGES as SERVICES_EN } from "./services.js";
import * as PAGES_EN from "./pages.js";
import { SERVICE_TEXT_AR } from "./ar/services.js";
import { PAGES_AR } from "./ar/pages.js";
import { t, areaName } from "./i18n.js";

const mergeList = (base, text) => base.map((item, i) => ({ ...item, ...(text?.[i] || {}) }));

function build(lang) {
  if (lang !== "ar") {
    return { ...PAGES_EN, SERVICE_PAGES: SERVICES_EN };
  }
  const SERVICE_PAGES = SERVICES_EN.map((s) => ({ ...s, ...SERVICE_TEXT_AR[s.slug] }));
  const out = { SERVICE_PAGES };
  for (const key of ["REASONS", "VALUES", "STATS", "STEPS", "AREA_INFO", "REVIEWS", "PEOPLE"]) out[key] = mergeList(PAGES_EN[key], PAGES_AR[key]);
  out.AREA_INFO = out.AREA_INFO.map((a) => ({ ...a, label: areaName("ar", a.name) }));
  out.PREP = PAGES_AR.PREP;
  out.MORE_AREAS = PAGES_EN.MORE_AREAS.map((a) => areaName("ar", a));
  out.FAQ_GROUPS = PAGES_AR.FAQ_GROUPS;
  return out;
}

const CACHE = { en: build("en"), ar: build("ar") };

export function content(lang = "en") {
  const c = CACHE[lang] || CACHE.en;
  return { ...c, T: t(lang), lang, getServicePage: (slug) => c.SERVICE_PAGES.find((s) => s.slug === slug) };
}
