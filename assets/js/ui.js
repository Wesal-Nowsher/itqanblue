// Shared building blocks: escaping, icons, image slots, header, footer, mobile bar.
import * as S from "./site.js";

/* ---------- escaping ---------- */
export const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const attr = (v) => esc(v);

/* ---------- links ---------- */
// Every internal path is built here, so the language prefix is never forgotten.
export const path = (lang, p = "") => {
  const clean = String(p).replace(/^\/+|\/+$/g, "");
  const base = lang === "ar" ? "/ar" : "";
  return clean ? `${base}/${clean}` : base || "/";
};

/* ---------- icons ---------- */
// Every icon carries its own size, so it can never balloon in a context that forgot to style it.
// Explicit px rules in the stylesheet (.iconbtn svg, .mbar a svg, ...) still win.
const svg = (d, extra = "") => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
export const ICON = {
  phone: svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'),
  whatsapp: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.4A10 10 0 1 0 12 2zm0 2a8 8 0 0 1 0 16 8 8 0 0 1-4.2-1.2l-.4-.2-2.5.7.7-2.4-.3-.4A8 8 0 0 1 12 4zm-3.1 4c-.2 0-.5.1-.7.4-.3.3-.8.9-.8 1.9 0 1 .7 2 1 2.4.3.4 1.5 2.3 3.7 3.2 1.8.7 2.2.6 2.6.5.5 0 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-1.6-.8c-.2-.1-.4-.1-.5.1l-.6.8c-.1.2-.3.2-.5.1a6 6 0 0 1-1.8-1.1 6.6 6.6 0 0 1-1.2-1.6c-.1-.2 0-.3.1-.4l.5-.6c.1-.2.1-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.2z"/></svg>`,
  pin: svg('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>'),
  clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'),
  card: svg('<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20"/>'),
  sun: svg('<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7"/>'),
  moon: svg('<path d="M20.5 14.3A8.6 8.6 0 0 1 9.7 3.5 8.8 8.8 0 1 0 20.5 14.3z"/>'),
  menu: svg('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  chevron: svg('<path d="M6 9l6 6 6-6"/>'),
  globe: svg('<circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/>'),
  spark: svg('<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/>'),
  quote: svg('<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M9 13h6M9 17h4"/>'),
};

// The logo mark: a water drop with a sparkle, in the brand gradient.
export const logoMark = `<svg class="ico logo__ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2c3.6 4.3 6.3 7.7 6.3 11A6.3 6.3 0 0 1 12 19.5 6.3 6.3 0 0 1 5.7 13.2c0-3.3 2.7-6.7 6.3-11zm-1 7.4-1 2.6-2.6 1 2.6 1 1 2.6 1-2.6 2.6-1-2.6-1z"/></svg>`;

/* ---------- images ---------- */
// Images are optional. A missing file keeps its slot and shows a labelled placeholder,
// so the layout never collapses while you are still generating them.
const EXT = ["webp", "jpg", "jpeg", "png"];
export function img(name, alt, cls = "") {
  if (!name) return `<div class="ph ${cls}">${esc(alt || "image")}</div>`;
  const base = String(name).replace(/^v1\//, "");
  const srcs = EXT.map((e) => `/assets/images/${base}.${e}`);
  return `<img src="${attr(srcs[0])}" alt="${attr(alt || "")}" loading="lazy" decoding="async" class="${attr(cls)}"
    data-fallbacks="${attr(srcs.slice(1).join("|"))}" data-ph="${attr(alt || base)}" onerror="window.__imgFallback(this)">`;
}

/* ---------- small helpers ---------- */
export const stars = (n = 5) => `<div class="stars" aria-label="${n} out of 5">${"★".repeat(n)}</div>`;
export const initials = (name) => String(name).split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
export const tickList = (items) => `<ul class="checks">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
export const dotList = (items) => `<ul class="dots">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
export const chips = (items) => `<div class="chips">${items.map((i) => `<span class="chip">${esc(i)}</span>`).join("")}</div>`;
export const sectionHead = (eyebrow, title, text, center = true) => `
  <div class="head ${center ? "center" : ""}">
    ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ""}
    <h2 class="h2">${esc(title)}</h2>
    ${text ? `<p class="lead" style="margin-top:12px">${esc(text)}</p>` : ""}
  </div>`;

/* ---------- header ---------- */
export function header(T, services, route) {
  const lang = T.lang;
  const P = (p) => path(lang, p);
  const other = lang === "ar" ? "en" : "ar";
  // The language switch keeps you on the same page.
  const switchHref = path(other, route.pathNoLang);
  const navItem = (key, p) => `<a href="${attr(P(p))}" data-link ${route.page === (p || "home") ? 'aria-current="page"' : ""}>${esc(T.nav[key])}</a>`;

  const serviceLinks = services.map((s) => `<a href="${attr(P("services/" + s.slug))}" data-link><span class="dd__ico">${s.icon}</span>${esc(s.name)}</a>`).join("");

  return `
  <a class="skip" href="#main">${esc(T.header.skip)}</a>
  <div class="topbar"><div class="wrap">
    <span>${ICON.pin} ${esc(T.address)}</span>
    <a class="topbar__hide" href="${attr(S.telLink)}">${esc(S.PHONE)}</a>
    <a class="topbar__hide" href="${attr(S.whatsappLink())}" target="_blank" rel="noopener">${esc(T.header.whatsapp)}</a>
    <a class="sp" href="${attr(switchHref)}" data-link hreflang="${other}" title="${attr(T.switchLabel)}">${esc(T.switchTo)}</a>
  </div></div>

  <header class="site-head"><div class="wrap">
    <a class="logo" href="${attr(P())}" data-link>
      <span class="logo__mark">${logoMark}</span>
      <span><span class="logo__name">${esc(T.brand)}</span><br><span class="logo__sub">${esc(T.suffix)}</span></span>
    </a>

    <nav class="nav" aria-label="${attr(T.nav.services)}">
      <div class="dd" data-dd>
        <button type="button" data-dd-btn aria-expanded="false">${esc(T.nav.services)} ${ICON.chevron}</button>
        <div class="dd__panel">
          ${serviceLinks}
          <div class="sep"></div>
          <a href="${attr(P("services"))}" data-link><span class="dd__ico">${ICON.spark}</span>${esc(T.header.viewAll)}</a>
        </div>
      </div>
      ${navItem("about", "about")}
      ${navItem("how", "how-it-works")}
      ${navItem("areas", "areas")}
      ${navItem("faq", "faq")}
      ${navItem("contact", "contact")}
    </nav>

    <div class="head__right">
      <a class="btn btn--primary btn--sm head__cta" href="${attr(P("quote"))}" data-link>${esc(T.header.freeQuote)}</a>
      <button class="iconbtn" data-theme-btn type="button" title="${attr(T.header.theme)}" aria-label="${attr(T.header.theme)}">${ICON.sun}</button>
      <button class="iconbtn burger" data-drawer-btn type="button" aria-label="${attr(T.header.openMenu)}" aria-expanded="false">${ICON.menu}</button>
    </div>
  </div></header>

  <div class="drawer" data-drawer aria-hidden="true">
    <div class="drawer__veil" data-drawer-close></div>
    <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="${attr(T.nav.home)}">
      <div class="drawer__top">
        <a class="logo" href="${attr(P())}" data-link><span class="logo__mark">${logoMark}</span><span class="logo__name">${esc(T.brand)}</span></a>
        <button class="iconbtn" data-drawer-close type="button" aria-label="${attr(T.header.closeMenu)}">${ICON.close}</button>
      </div>
      <a href="${attr(P())}" data-link>${esc(T.nav.home)}</a>
      <a href="${attr(P("services"))}" data-link>${esc(T.nav.services)}</a>
      <a href="${attr(P("about"))}" data-link>${esc(T.nav.about)}</a>
      <a href="${attr(P("how-it-works"))}" data-link>${esc(T.nav.how)}</a>
      <a href="${attr(P("areas"))}" data-link>${esc(T.nav.areas)}</a>
      <a href="${attr(P("faq"))}" data-link>${esc(T.nav.faq)}</a>
      <a href="${attr(P("contact"))}" data-link>${esc(T.nav.contact)}</a>
      <div class="sep"></div>
      <p class="drawer__label">${esc(T.nav.services)}</p>
      ${services.map((s) => `<a href="${attr(P("services/" + s.slug))}" data-link><span class="dd__ico">${s.icon}</span>${esc(s.name)}</a>`).join("")}
      <div class="sep"></div>
      <a href="${attr(switchHref)}" data-link hreflang="${other}">${ICON.globe} ${esc(T.switchTo)}</a>
      <a class="btn btn--primary btn--block" style="margin-top:10px" href="${attr(P("quote"))}" data-link>${esc(T.header.freeQuote)}</a>
    </div>
  </div>`;
}

/* ---------- breadcrumb ---------- */
export const crumb = (T, label) => `
  <div class="wrap"><nav class="crumb" aria-label="Breadcrumb">
    <a href="${attr(path(T.lang))}" data-link>${esc(T.crumbHome)}</a><span>/</span>${esc(label)}
  </nav></div>`;

/* ---------- closing CTA band ---------- */
export const ctaBand = (T, title) => `
  <section class="section cta-band"><div class="wrap center">
    <h2 class="h2">${esc(title || T.cta.title)}</h2>
    <p style="margin-top:12px">${esc(T.cta.text)}</p>
    <div class="row" style="justify-content:center;margin-top:26px">
      <a class="btn btn--primary btn--lg" href="${attr(path(T.lang, "quote"))}" data-link>${esc(T.cta.quote)}</a>
      <a class="btn btn--ghost btn--lg" href="${attr(S.whatsappLink())}" target="_blank" rel="noopener">${ICON.whatsapp} ${esc(T.cta.whatsapp)}</a>
    </div>
  </div></section>`;

/* ---------- footer ---------- */
export function footer(T, services, areas) {
  const P = (p) => path(T.lang, p);
  const year = new Date().getFullYear();
  return `
  <footer class="site-foot"><div class="wrap">
    <div class="foot__grid">
      <div class="foot__col">
        <a class="logo" href="${attr(P())}" data-link style="margin-bottom:14px">
          <span class="logo__mark">${logoMark}</span>
          <span><span class="logo__name">${esc(T.brand)}</span><br><span class="logo__sub">${esc(T.suffix)}</span></span>
        </a>
        <p class="muted" style="font-size:.93rem;max-width:34ch">${esc(T.tagline)}</p>
        <ul class="checks" style="margin-top:14px">${T.footer.badges.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
        <div class="row" style="margin-top:18px">
          <a class="btn btn--wa btn--sm" href="${attr(S.whatsappLink())}" target="_blank" rel="noopener">${ICON.whatsapp} ${esc(T.header.whatsapp)}</a>
          <a class="btn btn--ghost btn--sm" href="${attr(S.telLink)}">${ICON.phone} ${esc(T.header.call)}</a>
        </div>
      </div>

      <div class="foot__col">
        <h4>${esc(T.footer.services)}</h4>
        <ul>${services.map((s) => `<li><a href="${attr(P("services/" + s.slug))}" data-link>${esc(s.name)}</a></li>`).join("")}</ul>
      </div>

      <div class="foot__col">
        <h4>${esc(T.footer.company)}</h4>
        <ul>
          <li><a href="${attr(P())}" data-link>${esc(T.nav.home)}</a></li>
          <li><a href="${attr(P("about"))}" data-link>${esc(T.nav.about)}</a></li>
          <li><a href="${attr(P("how-it-works"))}" data-link>${esc(T.nav.how)}</a></li>
          <li><a href="${attr(P("areas"))}" data-link>${esc(T.nav.areas)}</a></li>
          <li><a href="${attr(P("faq"))}" data-link>${esc(T.nav.faq)}</a></li>
          <li><a href="${attr(P("contact"))}" data-link>${esc(T.nav.contact)}</a></li>
          <li><a href="${attr(P("quote"))}" data-link>${esc(T.footer.freeQuote)}</a></li>
        </ul>
        <h4 style="margin-top:22px">${esc(T.footer.areas)}</h4>
        <p class="muted" style="font-size:.92rem">
          ${areas.slice(0, 6).map(esc).join(", ")} ${T.lang === "ar" ? "و" : "and "}<a href="${attr(P("areas"))}" data-link>${esc(T.footer.allCity)}</a>
        </p>
      </div>

      <div class="foot__col">
        <h4>${esc(T.footer.contact)}</h4>
        <dl class="foot__dl">
          <div><dt>${esc(T.footer.phone)}</dt><dd><a href="${attr(S.telLink)}">${esc(S.PHONE)}</a></dd></div>
          <div><dt>${esc(T.header.whatsapp)}</dt><dd><a href="${attr(S.whatsappLink())}" target="_blank" rel="noopener">${esc(S.PHONE)}</a></dd></div>
          <div><dt>${esc(T.footer.address)}</dt><dd>${esc(T.address)}</dd></div>
          <div><dt>${esc(T.footer.hours)}</dt><dd>${esc(T.hours)}</dd></div>
          <div><dt>${esc(T.footer.payment)}</dt><dd>${esc(T.payment)}</dd></div>
        </dl>
      </div>
    </div>

    <div class="foot__bar">
      <span>${esc(T.footer.rights(T.company, year))}</span>
      <span class="row" style="gap:16px">
        <a href="${attr(P("contact"))}" data-link>${esc(T.nav.contact)}</a>
        <a href="#top" data-top>${esc(T.footer.top)}</a>
      </span>
    </div>
  </div></footer>

  <nav class="mbar" aria-label="${attr(T.nav.contact)}">
    <a href="${attr(S.telLink)}">${ICON.phone}<span>${esc(T.mobileBar.call)}</span></a>
    <a href="${attr(S.whatsappLink())}" target="_blank" rel="noopener">${ICON.whatsapp}<span>${esc(T.mobileBar.whatsapp)}</span></a>
    <a class="is-cta" href="${attr(path(T.lang, "quote"))}" data-link>${ICON.quote}<span>${esc(T.mobileBar.quote)}</span></a>
  </nav>`;
}
