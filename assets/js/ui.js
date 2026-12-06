// Vanilla ports of components/v1/blocks.js, Logo.js and shared/ImageSlot.js + icons.js.
// Markup and class names match the original exactly, so the original stylesheet applies unchanged.
import { MANIFEST } from "./image-manifest.js";
import { t } from "./content/i18n.js";
import { whatsappLink } from "./site.js";

/* ---------- escaping ---------- */
export const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- links (components/v1/links.js) ---------- */
export const link = (biz, path = "/") => {
  const base = biz.lang === "ar" ? "/ar" : "";
  return path === "/" ? base || "/" : `${base}${path}`;
};
export function otherLanguagePath(biz, pathname) {
  if (biz.lang === "ar") return pathname.replace(/^\/ar(?=\/|$)/, "") || "/";
  return `/ar${pathname === "/" ? "" : pathname}`;
}
export const NAV = [
  { path: "/services", key: "services" },
  { path: "/about", key: "about" },
  { path: "/how-it-works", key: "how" },
  { path: "/areas", key: "areas" },
  { path: "/faq", key: "faq" },
  { path: "/contact", key: "contact" },
];

/* ---------- ImageSlot ---------- */
const EXT = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"];
const byName = new Map();
for (const file of MANIFEST) {
  const dot = file.lastIndexOf(".");
  if (EXT.includes(file.slice(dot).toLowerCase())) byName.set(file.slice(0, dot).toLowerCase(), file);
}
// Content names images "v1/hero"; the files live flat in assets/images.
const key = (name) => String(name).replace(/^v1\//, "").toLowerCase();
export const imageExists = (name) => byName.has(key(name));
const findImage = (name) => {
  const f = byName.get(key(name));
  return f ? `/assets/images/${encodeURIComponent(f)}` : null;
};

export function imageSlot(name, label, { className = "", style = "", fallback, optional = false, priority = false } = {}) {
  const src = findImage(name) || (fallback && findImage(fallback));
  if (!src && optional) return "";
  const body = src
    ? `<img src="${esc(src)}" alt="${esc(label)}" loading="${priority ? "eager" : "lazy"}"${priority ? ' fetchpriority="high"' : ""}>`
    : `<div class="image-slot__placeholder"><span>${esc(label)}</span><small>images/${esc(name)}</small></div>`;
  return `<div class="image-slot ${esc(className)}"${style ? ` style="${esc(style)}"` : ""}>${body}</div>`;
}

/* ---------- icons (components/shared/icons.js) ---------- */
export const WhatsAppIcon = (size = 18) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z"/></svg>`;
export const PhoneIcon = (size = 18) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
export const GlobeIcon = () =>
  `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/></svg>`;
export const SunIcon = () =>
  `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`;
export const MoonIcon = () =>
  `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>`;

/* ---------- logo (components/v1/logo-marks.js, LOGO_MARK = "sparkle") ---------- */
const star = (x, y, r) => `M${x} ${y - r}C${x + r * 0.18} ${y - r * 0.18} ${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y}C${x + r * 0.18} ${y + r * 0.18} ${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r}C${x - r * 0.18} ${y + r * 0.18} ${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y}C${x - r * 0.18} ${y - r * 0.18} ${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r}Z`;
export const markSvg = (id = "lm") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14c2b2"/><stop offset="1" stop-color="#0a8f84"/></linearGradient></defs><rect width="48" height="48" rx="13" fill="url(#${id})"/><path d="${star(22, 26, 14)}" fill="#fff"/><path d="${star(36, 12, 5)}" fill="#fff"/><path d="${star(37, 34, 3)}" fill="#fff" opacity=".85"/></svg>`;

export const logo = (biz, href, className = "") => {
  const inner = `<span class="logo__mark" style="--mark:44px" aria-hidden="true">${markSvg()}</span>
    <span class="logo__text"><span class="logo__name">${esc(biz.name)}</span><span class="logo__suffix">${esc(biz.suffix)}</span></span>`;
  const attrs = `class="logo ${esc(className)}" title="${esc(biz.name)} ${esc(biz.suffix)}"`;
  return href ? `<a href="${esc(href)}" data-link ${attrs}>${inner}</a>` : `<span ${attrs}>${inner}</span>`;
};

/* ---------- blocks (components/v1/blocks.js) ---------- */
export function breadcrumbs(biz, items) {
  const T = t(biz.lang);
  return `<nav class="crumbs" aria-label="Breadcrumb">
    <a href="${esc(link(biz))}" data-link>${esc(T.nav.home)}</a>
    ${items.map((it) => `<span><span aria-hidden="true"> / </span>${
      it.path ? `<a href="${esc(link(biz, it.path))}" data-link>${esc(it.label)}</a>` : `<span aria-current="page">${esc(it.label)}</span>`
    }</span>`).join("")}
  </nav>`;
}

export function pageHero(biz, { crumbs, eyebrow, title, lead, image, imageLabel, imageFallback, children = "" }) {
  return `<section class="page-hero ${image ? "page-hero--image" : ""}">
    <div class="container page-hero__inner">
      <div class="page-hero__copy">
        ${breadcrumbs(biz, crumbs)}
        ${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ""}
        <h1>${esc(title)}</h1>
        ${lead ? `<p class="page-hero__lead">${esc(lead)}</p>` : ""}
        ${children}
      </div>
      ${image ? imageSlot(image, imageLabel || title, { className: "page-hero__img", fallback: imageFallback, priority: true }) : ""}
    </div>
  </section>`;
}

export function ctaBand(biz, title, text) {
  const C = t(biz.lang).cta;
  return `<section class="cta"><div class="container cta__inner">
    <div><h2>${esc(title || C.title)}</h2><p>${esc(text || C.text)}</p></div>
    <div class="cta__btns">
      <a class="btn btn--white" href="${esc(link(biz, "/quote"))}" data-link>${esc(C.quote)}</a>
      <a class="btn btn--whatsapp" href="${esc(whatsappLink(null, biz.whatsapp))}" target="_blank" rel="noreferrer">${WhatsAppIcon()} ${esc(C.whatsapp)}</a>
    </div>
  </div></section>`;
}

export const sectionHead = (eyebrow, title, text, align = "center") => `
  <div class="section__head ${align === "left" ? "section__head--left" : ""}">
    ${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ""}
    <h2>${esc(title)}</h2>
    ${text ? `<p class="muted">${esc(text)}</p>` : ""}
  </div>`;

export const serviceCard = (biz, s) => `
  <a href="${esc(link(biz, `/services/${s.slug}`))}" data-link class="service">
    ${imageSlot(`v1/service-${s.key}`, s.name, { className: "service__img" })}
    <div class="service__body">
      <h3><span aria-hidden="true">${s.icon}</span> ${esc(s.name)}</h3>
      <p>${esc(s.short)}</p>
      <span class="service__link">${esc(t(biz.lang).card.learnMore)}</span>
    </div>
  </a>`;

export const initials = (name) => String(name).split(" ").map((w) => w[0]).join("");

export const reviews = (list) => `<div class="reviews">${list.map((r) => `
  <figure class="review">
    <div class="stars">★★★★★</div>
    <blockquote>“${esc(r.text)}”</blockquote>
    <figcaption><span class="avatar">${esc(initials(r.name))}</span><span><b>${esc(r.name)}</b><br>${esc(r.area)}</span></figcaption>
  </figure>`).join("")}</div>`;

export const faqList = (items) => `<div class="faq-list">${items.map((f) => `
  <details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}</div>`;

export function photoCard(image, label, { href, className = "", body = "" }) {
  const inner = `${imageSlot(image, label, { className: "photo-card__img" })}
    <span class="photo-card__shade" aria-hidden="true"></span>
    <div class="photo-card__body">${body}</div>`;
  return href
    ? `<a href="${esc(href)}" data-link class="photo-card ${esc(className)}">${inner}</a>`
    : `<div class="photo-card ${esc(className)}">${inner}</div>`;
}

export const stepCards = (steps) => `<div class="steps">${steps.map((s) =>
  photoCard(s.image, s.title, { className: "photo-card--step", body: `<span class="photo-card__n">${esc(s.n)}</span><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p>` })
).join("")}</div>`;

export const reasonCards = (reasons, className = "") => `<div class="reasons ${esc(className)}">${reasons.map((r) =>
  photoCard(r.image, r.title, { className: "photo-card--reason", body: `<span class="photo-card__icon" aria-hidden="true">${r.icon}</span><h4>${esc(r.title)}</h4><p>${esc(r.text)}</p>` })
).join("")}</div>`;

export const beforeAfter = (T) => `
  <div class="ba" style="--pos:50%" dir="ltr">
    <div class="ba__layer">${imageSlot("v1/after", T.ba.afterImg)}</div>
    <div class="ba__layer ba__before">${imageSlot("v1/before", T.ba.beforeImg)}</div>
    <span class="ba__tag ba__tag--l">${esc(T.ba.before)}</span>
    <span class="ba__tag ba__tag--r">${esc(T.ba.after)}</span>
    <div class="ba__handle" aria-hidden="true"><span>⟷</span></div>
    <input type="range" min="0" max="100" value="50" aria-label="${esc(T.ba.drag)}">
  </div>`;
