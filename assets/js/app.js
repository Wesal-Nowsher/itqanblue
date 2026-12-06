// Router and page behaviour. Navigation uses the History API, so pages never reload
// and no ".html" ever appears in a URL.
import { content } from "./content/index.js";
import { t } from "./content/i18n.js";
import { business, PHONE, LOCATION } from "./site.js";
import { header, footer } from "./chrome.js";
import { wireQuoteForms } from "./quote-form.js";
import * as V from "./views.js";

const PAGES = ["services", "about", "how-it-works", "areas", "faq", "contact", "quote"];

/* ---------- routing ---------- */
function parse(pathname) {
  const segs = decodeURIComponent(pathname).replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
  let lang = "en";
  if (segs[0] === "ar") { lang = "ar"; segs.shift(); }
  const page = segs[0] || "home";
  const slug = segs[1] || null;
  let valid = page === "home" || PAGES.includes(page);
  if (page === "services" && slug) valid = Boolean(content(lang).getServicePage(slug));
  else if (slug) valid = false;
  if (segs.length > 2) valid = false;
  return { lang, page, slug, valid, pathname: lang === "ar" ? `/ar${segs.length ? "/" + segs.join("/") : ""}` : "/" + segs.join("/") };
}

/* ---------- <head> ---------- */
function setHead(biz, route) {
  const { T, getServicePage } = content(biz.lang);
  const M = T.meta;
  let title, desc;
  if (!route.valid) { title = T.notFound.title; desc = T.notFound.text; }
  else if (route.page === "home") { title = M.homeTitle(biz.company); desc = M.home.description; }
  else if (route.page === "services" && route.slug) {
    const s = getServicePage(route.slug);
    title = `${M.serviceTitle(s.name)} | ${biz.company}`;
    desc = s.short;
  } else {
    const m = M[route.page] || {};
    title = `${m.title || ""} | ${biz.company}`;
    desc = m.description || (route.page === "contact" ? M.contactDescription({ phone: PHONE, address: T.business.address }) : T.business.tagline);
  }
  document.title = title;
  const set = (sel, v, a = "content") => document.querySelector(sel)?.setAttribute(a, v);
  set('meta[name="description"]', desc || T.business.tagline);
  set('meta[property="og:title"]', title);
  set('meta[property="og:description"]', desc || T.business.tagline);
  set('meta[property="og:locale"]', biz.lang === "ar" ? "ar_AE" : "en_AE");

  document.documentElement.lang = biz.lang;
  document.documentElement.dir = T.dir;

  const origin = location.origin;
  const bare = route.pathname.replace(/^\/ar/, "") || "/";
  set('link[rel="canonical"]', origin + route.pathname, "href");
  document.querySelectorAll('link[rel="alternate"]').forEach((l) => {
    const hl = l.getAttribute("hreflang");
    l.setAttribute("href", origin + (hl === "ar" ? `/ar${bare === "/" ? "" : bare}` : bare));
  });
}

/* ---------- render ---------- */
function render(route) {
  const lang = route.lang;
  const { T, SERVICE_PAGES, getServicePage } = content(lang);
  const biz = business(lang, T);
  const services = SERVICE_PAGES.map(({ slug, name, icon }) => ({ slug, name, icon }));

  let body;
  if (!route.valid) body = V.notFound(biz);
  else if (route.page === "home") body = V.home(biz);
  else if (route.page === "services") body = route.slug ? V.serviceDetail(biz, getServicePage(route.slug)) : V.services(biz);
  else if (route.page === "about") body = V.about(biz);
  else if (route.page === "how-it-works") body = V.howItWorks(biz);
  else if (route.page === "areas") body = V.areas(biz);
  else if (route.page === "faq") body = V.faq(biz);
  else if (route.page === "contact") body = V.contact(biz);
  else if (route.page === "quote") body = V.quote(biz);

  const site = document.getElementById("site");
  site.className = `site site--${lang}`;
  site.setAttribute("lang", lang);
  site.setAttribute("dir", T.dir);
  site.innerHTML = `${header(biz, services, route.pathname)}<main>${body}</main>${footer(biz, services)}`;

  setHead(biz, route);
  wire(biz);
}

function go(url, { replace = false } = {}) {
  const u = new URL(url, location.origin);
  if (u.origin !== location.origin) { location.href = url; return; }
  const route = parse(u.pathname);
  history[replace ? "replaceState" : "pushState"]({}, "", u.pathname + u.search + u.hash);
  render(route);
  if (u.hash) {
    const el = document.querySelector(u.hash);
    if (el) { el.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
  }
  window.scrollTo(0, 0);
}

/* ---------- global listeners (registered once) ---------- */
document.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a) return;
  if (a.hasAttribute("data-top")) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
  const href = a.getAttribute("href") || "";
  if (href.startsWith("#")) {
    const el = href.length > 1 && document.querySelector(href);
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: "smooth", block: "start" }); }
    return;
  }
  if (!a.hasAttribute("data-link")) return;
  if (a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  closeMenu();
  go(href);
});

window.addEventListener("popstate", () => render(parse(location.pathname)));

function closeMenu() {
  const m = document.querySelector("[data-mobile-menu]");
  if (m) { m.classList.remove("is-open"); m.setAttribute("aria-hidden", "true"); }
  document.querySelector("[data-burger]")?.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

// Before/after slider: one delegated input listener for every instance.
document.addEventListener("input", (e) => {
  const range = e.target.closest(".ba input[type=range]");
  if (range) range.closest(".ba").style.setProperty("--pos", `${range.value}%`);
});

document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

/* ---------- per-render wiring ---------- */
let rotatorTimer = null;
function wire(biz) {
  // theme
  document.querySelectorAll("[data-theme-btn]").forEach((btn) => btn.addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme === "dark";
    if (dark) delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = "dark";
    try { localStorage.setItem("theme", dark ? "light" : "dark"); } catch {}
    paintTheme();
  }));
  paintTheme();

  // mobile menu
  document.querySelector("[data-burger]")?.addEventListener("click", () => {
    const m = document.querySelector("[data-mobile-menu]");
    const open = m.classList.toggle("is-open");
    m.setAttribute("aria-hidden", String(!open));
    document.querySelector("[data-burger]").setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  });

  // rotating area name in the hero
  clearInterval(rotatorTimer);
  const rot = document.querySelector("[data-rotator]");
  if (rot && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const areas = JSON.parse(rot.dataset.rotator);
    let i = 0;
    rotatorTimer = setInterval(() => {
      i = (i + 1) % areas.length;
      rot.innerHTML = `<span class="rotator__word">${areas[i]}</span>`;
    }, 2200);
  }

  wireQuoteForms(document, biz);
}

function paintTheme() {
  const dark = document.documentElement.dataset.theme === "dark";
  const sun = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`;
  const moon = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>`;
  document.querySelectorAll("[data-theme-btn]").forEach((b) => {
    b.innerHTML = dark ? sun : moon;
    b.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  });
}

render(parse(location.pathname));
