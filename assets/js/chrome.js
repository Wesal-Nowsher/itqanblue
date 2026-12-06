// Vanilla ports of Shell.js, Header.js, Footer.js and LangSwitch.js.
import { t, areaName } from "./content/i18n.js";
import { AREAS, whatsappLink } from "./site.js";
import { esc, link, otherLanguagePath, NAV, logo, WhatsAppIcon, PhoneIcon, GlobeIcon, MoonIcon } from "./ui.js";

const langSwitch = (biz, pathname, className = "") => {
  const T = t(biz.lang);
  const other = biz.lang === "ar" ? "en" : "ar";
  return `<a href="${esc(otherLanguagePath(biz, pathname))}" data-link class="lang-switch ${esc(className)}"
    hreflang="${other}" lang="${other}" aria-label="${esc(T.switchLabel)}" title="${esc(T.switchLabel)}">
    ${GlobeIcon()}<span class="lang-switch__long">${esc(T.switchTo)}</span><span class="lang-switch__short" aria-hidden="true">${esc(T.switchShort)}</span>
  </a>`;
};

export function header(biz, services, pathname) {
  const T = t(biz.lang);
  const isActive = (path) => pathname === link(biz, path) || pathname.startsWith(`${link(biz, path)}/`);

  const navLinks = NAV.map((item) => item.path === "/services"
    ? `<div class="nav__dropdown" data-dropdown>
         <a href="${esc(link(biz, item.path))}" data-link class="${isActive(item.path) ? "is-active" : ""}">${esc(T.nav.services)} <span aria-hidden="true">▾</span></a>
         <div class="nav__menu">
           ${services.map((s) => `<a href="${esc(link(biz, `/services/${s.slug}`))}" data-link><span aria-hidden="true">${s.icon}</span>${esc(s.name)}</a>`).join("")}
           <a href="${esc(link(biz, "/services"))}" data-link class="nav__menu-all">${esc(T.header.viewAll)}</a>
         </div>
       </div>`
    : `<a href="${esc(link(biz, item.path))}" data-link class="${isActive(item.path) ? "is-active" : ""}">${esc(T.nav[item.key])}</a>`
  ).join("");

  return `
  <div class="topbar"><div class="container topbar__inner">
    <span class="topbar__addr">📍 ${esc(biz.address)}</span>
    <div class="topbar__actions">
      <a class="topbar__link topbar__call" href="tel:${esc(biz.phoneTel)}" aria-label="${esc(T.header.call(biz.phone))}">${PhoneIcon(15)}<span dir="ltr">${esc(biz.phone)}</span></a>
      <a class="topbar__link topbar__wa" href="${esc(whatsappLink(null, biz.whatsapp))}" target="_blank" rel="noreferrer" aria-label="${esc(T.header.whatsappUs)}">${WhatsAppIcon(15)}<span>${esc(T.header.whatsapp)}</span></a>
      ${langSwitch(biz, pathname, "topbar__lang")}
    </div>
  </div></div>

  <header class="nav"><div class="container nav__inner">
    ${logo(biz, link(biz))}
    <nav class="nav__links" aria-label="Main">${navLinks}</nav>
    <div class="nav__actions">
      <button type="button" class="theme-toggle" data-theme-btn aria-label="Switch theme" title="${esc(T.header.theme)}">${MoonIcon()}</button>
      <button type="button" class="nav__burger" data-burger aria-label="${esc(T.header.openMenu)}" aria-expanded="false"><span></span><span></span><span></span></button>
    </div>
  </div></header>

  <div class="mobile-menu" data-mobile-menu aria-hidden="true"><nav aria-label="Mobile">
    <a href="${esc(link(biz))}" data-link>${esc(T.nav.home)}</a>
    ${NAV.map((i) => `<a href="${esc(link(biz, i.path))}" data-link>${esc(T.nav[i.key])}</a>`).join("")}
    <p class="mobile-menu__label">${esc(T.nav.services)}</p>
    <div class="mobile-menu__services">
      ${services.map((s) => `<a href="${esc(link(biz, `/services/${s.slug}`))}" data-link>${s.icon} ${esc(s.name)}</a>`).join("")}
    </div>
    <div class="mobile-menu__theme"><span>${esc(T.header.theme)}</span>
      <button type="button" class="theme-toggle" data-theme-btn aria-label="Switch theme">${MoonIcon()}</button></div>
    <a class="btn btn--primary btn--block" href="${esc(link(biz, "/quote"))}" data-link>${esc(T.header.freeQuote)}</a>
  </nav></div>`;
}

export function footer(biz, services) {
  const T = t(biz.lang);
  const F = T.footer;
  const year = new Date().getFullYear();
  return `
  <footer class="sf">
    <div class="sf__grid">
      <div class="sf__col sf__about">
        ${logo(biz, link(biz), "logo--footer")}
        <p>${esc(biz.tagline)}</p>
        <ul class="sf__badges">${F.badges.map((b) => `<li>✓ ${esc(b)}</li>`).join("")}</ul>
        <div class="sf__actions">
          <a class="sf__btn sf__btn--wa" href="${esc(whatsappLink(null, biz.whatsapp))}" target="_blank" rel="noreferrer">${WhatsAppIcon()} ${esc(T.header.whatsapp)}</a>
          <a class="sf__btn" href="tel:${esc(biz.phoneTel)}">${PhoneIcon()} ${esc(F.call)}</a>
        </div>
      </div>

      <nav class="sf__col" aria-label="${esc(F.services)}">
        <h4>${esc(F.services)}</h4>
        <ul class="sf__list">${services.map((s) => `<li><a href="${esc(link(biz, `/services/${s.slug}`))}" data-link>${esc(s.name)}</a></li>`).join("")}</ul>
      </nav>

      <nav class="sf__col" aria-label="${esc(F.company)}">
        <h4>${esc(F.company)}</h4>
        <ul class="sf__list sf__list--single">
          <li><a href="${esc(link(biz))}" data-link>${esc(T.nav.home)}</a></li>
          ${NAV.filter((n) => n.path !== "/services").map((n) => `<li><a href="${esc(link(biz, n.path))}" data-link>${esc(T.nav[n.key])}</a></li>`).join("")}
          <li><a href="${esc(link(biz, "/quote"))}" data-link>${esc(T.nav.quote)}</a></li>
        </ul>
        <h4 class="sf__subhead">${esc(F.areas)}</h4>
        <p class="sf__small">${esc(F.areasLine(AREAS.slice(0, 6).map((a) => areaName(biz.lang, a)).join(" · ")))}<a href="${esc(link(biz, "/areas"))}" data-link>${esc(F.allCity)}</a>.</p>
      </nav>

      <div class="sf__col">
        <h4>${esc(F.contact)}</h4>
        <ul class="sf__contact">
          <li><span>${esc(F.phone)}</span><a href="tel:${esc(biz.phoneTel)}" dir="ltr">${esc(biz.phone)}</a></li>
          <li><span>${esc(T.header.whatsapp)}</span><a href="${esc(whatsappLink(null, biz.whatsapp))}" target="_blank" rel="noreferrer" dir="ltr">${esc(biz.phone)}</a></li>
          <li><span>${esc(F.address)}</span>${esc(biz.address)}</li>
          <li><span>${esc(F.hours)}</span>${esc(biz.hours)}</li>
          <li><span>${esc(F.payment)}</span>${esc(biz.payment)}</li>
        </ul>
        <a class="sf__quote" href="${esc(link(biz, "/quote"))}" data-link>${esc(F.freeQuote)}</a>
      </div>
    </div>

    <div class="sf__bottom">
      <span>${esc(F.rights(biz.company, year))}</span>
      <span class="sf__links">
        <a href="${esc(link(biz, "/contact"))}" data-link>${esc(T.nav.contact)}</a>
        <a href="#" data-top>${esc(F.top)}</a>
      </span>
    </div>
  </footer>

  <div class="mobile-bar">
    <a href="tel:${esc(biz.phoneTel)}">📞 ${esc(T.mobileBar.call)}</a>
    <a href="${esc(whatsappLink(null, biz.whatsapp))}" target="_blank" rel="noreferrer">💬 ${esc(T.mobileBar.whatsapp)}</a>
    <a class="is-primary" href="${esc(link(biz, "/quote"))}" data-link>${esc(T.mobileBar.quote)}</a>
  </div>`;
}
