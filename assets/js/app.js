// Router and page behaviour.
// Navigation uses the History API: no reloads, and no ".html" anywhere in a URL.
import { model } from "./model.js";
import { header, footer, path } from "./ui.js";
import { wireQuoteForms } from "./form.js";
import * as V from "./views.js";
import * as S from "./site.js";

const PAGES = ["services", "about", "how-it-works", "areas", "faq", "contact", "quote"];

/* ---------- image fallback: try each extension, then show a placeholder ---------- */
window.__imgFallback = function (el) {
  const left = (el.dataset.fallbacks || "").split("|").filter(Boolean);
  if (left.length) {
    el.dataset.fallbacks = left.slice(1).join("|");
    el.src = left[0];
    return;
  }
  const ph = document.createElement("div");
  ph.className = "ph " + el.className;
  ph.textContent = el.dataset.ph || "image";
  el.replaceWith(ph);
};

/* ---------- route parsing ---------- */
function parse(pathname) {
  const segs = decodeURIComponent(pathname).replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
  let lang = "en";
  if (segs[0] === "ar") { lang = "ar"; segs.shift(); }
  const pathNoLang = segs.join("/");
  const page = segs[0] || "home";
  const slug = segs[1] || null;

  let valid = page === "home" || PAGES.includes(page);
  if (page === "services" && slug) valid = Boolean(model(lang).getService(slug));
  else if (slug && page !== "services") valid = false;
  if (segs.length > 2) valid = false;

  return { lang, page, slug, pathNoLang, valid };
}

/* ---------- head ---------- */
function setHead(T, route, C) {
  const M = T.meta;
  let title, desc;
  if (route.page === "home") [title, desc] = M.home(T.company);
  else if (route.page === "services" && route.slug) {
    const s = C.getService(route.slug);
    title = `${M.serviceTitle(s.name)} | ${T.company}`;
    desc = s.short;
  } else if (!route.valid) {
    title = `${T.notFound.title} | ${T.company}`;
    desc = T.notFound.text;
  } else {
    const [t0, d0] = M[route.page] || ["", ""];
    title = `${t0} | ${T.company}`;
    desc = d0 || T.tagline;
  }

  document.title = title;
  const set = (sel, val, attrName = "content") => { const el = document.querySelector(sel); if (el) el.setAttribute(attrName, val); };
  set('meta[name="description"]', desc || T.tagline);
  set('meta[property="og:title"]', title);
  set('meta[property="og:description"]', desc || T.tagline);
  set('meta[property="og:locale"]', T.lang === "ar" ? "ar_AE" : "en_AE");

  const html = document.documentElement;
  html.lang = T.lang;
  html.dir = T.dir;

  // Canonical plus the other language, so each page is findable in both.
  const origin = location.origin;
  set('link[rel="canonical"]', origin + path(T.lang, route.pathNoLang), "href");
  document.querySelectorAll('link[rel="alternate"]').forEach((l) => {
    const target = l.hreflang === "ar" ? "ar" : "en";
    l.setAttribute("href", origin + path(target, route.pathNoLang));
  });
}

/* ---------- render ---------- */
function render(route) {
  const C = model(route.lang);
  const T = C.T;

  let body;
  if (!route.valid) body = V.notFound(T);
  else if (route.page === "home") body = V.home(T, C);
  else if (route.page === "services") body = route.slug ? V.serviceDetail(T, C, C.getService(route.slug)) : V.services(T, C);
  else if (route.page === "about") body = V.about(T, C);
  else if (route.page === "how-it-works") body = V.howItWorks(T, C);
  else if (route.page === "areas") body = V.areas(T, C);
  else if (route.page === "faq") body = V.faq(T, C);
  else if (route.page === "contact") body = V.contact(T, C);
  else if (route.page === "quote") body = V.quote(T, C);

  document.getElementById("head-slot").innerHTML = header(T, C.services, route);
  const main = document.getElementById("main");
  main.innerHTML = body;
  main.classList.remove("fade"); void main.offsetWidth; main.classList.add("fade");
  document.getElementById("foot-slot").innerHTML = footer(T, C.services, C.areas.map((a) => a.name));

  setHead(T, route, C);
  wire(T);
}

/* ---------- navigation ---------- */
function go(url, { replace = false, keepScroll = false } = {}) {
  const u = new URL(url, location.origin);
  if (u.origin !== location.origin) { location.href = url; return; }
  const route = parse(u.pathname);
  if (replace) history.replaceState({}, "", u.pathname + u.search);
  else history.pushState({}, "", u.pathname + u.search);
  render(route);
  if (u.hash) {
    const el = document.querySelector(u.hash);
    if (el) { el.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
  }
  if (!keepScroll) window.scrollTo({ top: 0, behavior: "instant" in document.documentElement.style ? "instant" : "auto" });
}

document.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a) return;

  if (a.hasAttribute("data-top")) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }

  const href = a.getAttribute("href") || "";
  // Same-page anchors scroll; they never route.
  if (href.startsWith("#")) {
    const el = document.querySelector(href);
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: "smooth", block: "start" }); }
    return;
  }
  // Leave tel:, mailto:, wa.me and new-tab links alone.
  if (!a.hasAttribute("data-link")) return;
  if (a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

  e.preventDefault();
  closeDrawer();
  go(href);
});

window.addEventListener("popstate", () => { render(parse(location.pathname)); });

/* ---------- interactions ---------- */
function closeDrawer() {
  const d = document.querySelector("[data-drawer]");
  if (d) { d.dataset.open = "false"; d.setAttribute("aria-hidden", "true"); }
  document.querySelector("[data-drawer-btn]")?.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

function wire(T) {
  // theme
  const themeBtn = document.querySelector("[data-theme-btn]");
  const paint = () => {
    const dark = document.documentElement.dataset.theme === "dark";
    if (themeBtn) themeBtn.innerHTML = dark
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M20.5 14.3A8.6 8.6 0 0 1 9.7 3.5 8.8 8.8 0 1 0 20.5 14.3z"/></svg>`;
  };
  paint();
  themeBtn?.addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme === "dark";
    document.documentElement.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("ib-theme", dark ? "light" : "dark"); } catch {}
    paint();
  });

  // services dropdown
  const dd = document.querySelector("[data-dd]");
  const ddBtn = document.querySelector("[data-dd-btn]");
  ddBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = dd.dataset.open === "true";
    dd.dataset.open = String(!open);
    ddBtn.setAttribute("aria-expanded", String(!open));
  });

  // mobile drawer
  const drawer = document.querySelector("[data-drawer]");
  document.querySelector("[data-drawer-btn]")?.addEventListener("click", () => {
    const open = drawer.dataset.open === "true";
    drawer.dataset.open = String(!open);
    drawer.setAttribute("aria-hidden", String(open));
    document.querySelector("[data-drawer-btn]").setAttribute("aria-expanded", String(!open));
    document.body.style.overflow = open ? "" : "hidden";
  });
  drawer?.querySelectorAll("[data-drawer-close]").forEach((b) => b.addEventListener("click", closeDrawer));

  // accordions
  document.querySelectorAll("[data-acc]").forEach((item) => {
    const btn = item.querySelector("[data-acc-btn]");
    btn?.addEventListener("click", () => {
      const open = item.dataset.open === "true";
      item.dataset.open = String(!open);
      btn.setAttribute("aria-expanded", String(!open));
    });
  });

  // before / after slider: the element only tracks itself; the drag listeners are global and set up once.
  document.querySelectorAll("[data-ba]").forEach((ba) => {
    const start = (e) => { dragTarget = ba; baMove(ba, e.touches ? e.touches[0].clientX : e.clientX); };
    ba.addEventListener("mousedown", start);
    ba.addEventListener("touchstart", start, { passive: true });
    ba.addEventListener("click", (e) => baMove(ba, e.clientX));
  });

  // quote forms
  wireQuoteForms(document, T);
}

/* ---------- global listeners: registered once, never per render ---------- */
let dragTarget = null;
function baMove(ba, clientX) {
  const r = ba.getBoundingClientRect();
  let pct = ((clientX - r.left) / r.width) * 100;
  if (document.documentElement.dir === "rtl") pct = 100 - pct;
  ba.style.setProperty("--split", Math.max(2, Math.min(98, pct)) + "%");
}
const onDrag = (e) => { if (dragTarget) baMove(dragTarget, e.touches ? e.touches[0].clientX : e.clientX); };
window.addEventListener("mousemove", onDrag);
window.addEventListener("touchmove", onDrag, { passive: true });
window.addEventListener("mouseup", () => { dragTarget = null; });
window.addEventListener("touchend", () => { dragTarget = null; });

// Close the services dropdown on any click outside it.
document.addEventListener("click", (e) => {
  const dd = document.querySelector("[data-dd]");
  if (dd && dd.dataset.open === "true" && !dd.contains(e.target)) {
    dd.dataset.open = "false";
    document.querySelector("[data-dd-btn]")?.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  closeDrawer();
  const dd = document.querySelector("[data-dd]");
  if (dd) { dd.dataset.open = "false"; document.querySelector("[data-dd-btn]")?.setAttribute("aria-expanded", "false"); }
});

/* ---------- boot ---------- */
try {
  const saved = localStorage.getItem("ib-theme");
  if (saved) document.documentElement.dataset.theme = saved;
  else if (window.matchMedia("(prefers-color-scheme: dark)").matches) document.documentElement.dataset.theme = "dark";
} catch {}

render(parse(location.pathname));
