// Vanilla ports of components/v1/views/*.js. Structure and class names match the originals.
import { content } from "./content/index.js";
import { areaName } from "./content/i18n.js";
import { AREAS, LOCATION, whatsappLink, SERVICES } from "./site.js";
import { quoteForm } from "./quote-form.js";
import {
  esc, link, imageSlot, WhatsAppIcon, PhoneIcon,
  breadcrumbs, pageHero, ctaBand, sectionHead, serviceCard, reviews, faqList,
  photoCard, stepCards, reasonCards, beforeAfter, initials,
} from "./ui.js";

/* ============================================================ HOME */
export function home(biz) {
  const { T, SERVICE_PAGES, REASONS, STEPS, REVIEWS, FAQ_GROUPS } = content(biz.lang);
  const H = T.home;
  const areas = AREAS.map((a) => areaName(biz.lang, a));
  const topFaqs = FAQ_GROUPS.flatMap((g) => g.items).slice(0, 5);
  return `
  <section class="hero">
    ${imageSlot("v1/hero", H.heroImg, { className: "hero__bg", priority: true })}
    <div class="container hero__inner">
      <div class="hero__copy">
        <span class="pill">${esc(H.rating)}</span>
        <h1>${esc(H.title)} <span class="rotator" data-rotator='${esc(JSON.stringify(areas))}' aria-label="${esc(H.acrossCity)}"><span class="rotator__word">${esc(areas[0])}</span></span></h1>
        <p>${esc(H.lead)}</p>
        <ul class="hero__ticks">${H.ticks.map((x) => `<li>✓ ${esc(x)}</li>`).join("")}</ul>
        <figure class="hero__review">
          <span class="avatar">${biz.lang === "ar" ? "س" : "SK"}</span>
          <div><blockquote>${esc(H.review)}</blockquote><figcaption>${esc(H.reviewBy)}</figcaption></div>
        </figure>
      </div>
      <div id="top-quote">${quoteForm(biz)}</div>
    </div>
  </section>

  <section class="areas-strip" aria-label="${esc(H.areasLabel)}">
    <div class="areas-strip__track">${[...areas, ...areas].map((a) => `<span>📍 ${esc(a)}</span>`).join("")}</div>
  </section>

  <section class="section"><div class="container">
    ${sectionHead(H.servicesEyebrow, H.servicesTitle, H.servicesText)}
    <div class="services">${SERVICE_PAGES.map((s) => serviceCard(biz, s)).join("")}</div>
    <p class="center-link"><a class="btn btn--ghost" href="${esc(link(biz, "/services"))}" data-link>${esc(H.viewAll)}</a></p>
  </div></section>

  <section class="section section--tint"><div class="container why">
    <div>
      <span class="eyebrow">${esc(H.whyEyebrow)}</span>
      <h2>${esc(H.whyTitle)}</h2>
      <p class="muted">${esc(H.whyText)}</p>
      ${reasonCards(REASONS)}
      <a class="text-link" href="${esc(link(biz, "/about"))}" data-link>${esc(H.moreAbout)}</a>
    </div>
    ${imageSlot("v1/about-team", H.teamImg, { className: "why__img" })}
  </div></section>

  <section class="section"><div class="container">
    ${sectionHead(H.baEyebrow, H.baTitle)}
    ${beforeAfter(T)}
  </div></section>

  <section class="section section--tint"><div class="container">
    ${sectionHead(H.stepsEyebrow, H.stepsTitle)}
    ${stepCards(STEPS)}
    <p class="center-link"><a class="text-link" href="${esc(link(biz, "/how-it-works"))}" data-link>${esc(H.fullProcess)}</a></p>
  </div></section>

  <section class="section"><div class="container">
    ${sectionHead(H.reviewsEyebrow, H.reviewsTitle)}
    ${reviews(REVIEWS.slice(0, 3))}
  </div></section>

  <section class="section section--tint"><div class="container narrow">
    ${sectionHead(H.faqEyebrow, H.faqTitle)}
    ${faqList(topFaqs)}
    <p class="center-link"><a class="text-link" href="${esc(link(biz, "/faq"))}" data-link>${esc(H.allFaq)}</a></p>
  </div></section>

  ${ctaBand(biz)}`;
}

/* ============================================================ SERVICES */
export function services(biz) {
  const { T, SERVICE_PAGES } = content(biz.lang);
  const S = T.services;
  const homeS = SERVICE_PAGES.filter((s) => s.type !== "office");
  const bizS = SERVICE_PAGES.filter((s) => s.type !== "home");
  return `
  ${pageHero(biz, { crumbs: [{ label: S.crumb }], eyebrow: S.eyebrow, title: S.title, lead: S.lead, children: `
    <div class="page-hero__btns">
      <a class="btn btn--primary" href="${esc(link(biz, "/quote"))}" data-link>${esc(T.cta.quote)}</a>
      <a class="btn btn--ghost" href="#for-business">${esc(S.forBusiness)}</a>
    </div>` })}

  <section class="section"><div class="container">
    ${sectionHead(S.homeEyebrow, S.homeTitle, null, "left")}
    <div class="services">${homeS.map((s) => serviceCard(biz, s)).join("")}</div>
  </div></section>

  <section id="for-business" class="section section--tint"><div class="container">
    ${sectionHead(S.bizEyebrow, S.bizTitle, S.bizText, "left")}
    <div class="services">${bizS.map((s) => serviceCard(biz, s)).join("")}</div>
  </div></section>

  <section class="section"><div class="container compare">
    ${sectionHead(S.notSure, S.whichTitle)}
    <div class="compare__grid">
      ${S.compare.map((c) => photoCard(c.image, c.title, {
        href: link(biz, `/services/${c.slug}`),
        className: `photo-card--tall ${c.hot ? "photo-card--hot" : ""}`,
        body: `${c.hot ? `<span class="photo-card__badge">${esc(c.hot)}</span>` : ""}<h3>${esc(c.title)}</h3><p>${esc(c.text)}</p><span class="photo-card__link">${esc(c.link)}</span>`,
      })).join("")}
    </div>
  </div></section>

  ${ctaBand(biz)}`;
}

/* ============================================================ SERVICE DETAIL */
export function serviceDetail(biz, s) {
  const { T, STEPS, getServicePage } = content(biz.lang);
  const D = T.service;
  const related = s.related.map(getServicePage).filter(Boolean);
  const quoteType = s.type === "office" ? "office" : "home";
  const englishName = SERVICES.find((x) => x.slug === s.key)?.name || "";
  return `
  ${pageHero(biz, {
    crumbs: [{ label: T.nav.services, path: "/services" }, { label: s.name }],
    eyebrow: `${s.icon} ${s.type === "office" ? D.forBusiness : D.serviceTag}`,
    title: D.title(s.name), lead: s.lead, image: `v1/service-${s.key}`, imageLabel: s.name,
    children: `
      <ul class="page-hero__ticks">${s.highlights.map((h) => `<li>✓ ${esc(h)}</li>`).join("")}</ul>
      <div class="page-hero__btns">
        <a class="btn btn--primary" href="#quote">${esc(D.getPrice(s.name))}</a>
        <a class="btn btn--whatsapp" href="${esc(whatsappLink(null, biz.whatsapp))}" target="_blank" rel="noreferrer">${WhatsAppIcon()} ${esc(T.header.whatsapp)}</a>
      </div>`,
  })}

  <section class="section"><div class="container">
    ${sectionHead(D.includedEyebrow, D.includedTitle(s.name), D.includedText)}
    <div class="included included--${s.included.length}">
      ${s.included.map((g) => `<div class="included__card"><h3>${esc(g.title)}</h3>
        <ul>${g.items.map((it) => `<li><span aria-hidden="true">✓</span>${esc(it)}</li>`).join("")}</ul></div>`).join("")}
    </div>
  </div></section>

  <section class="section section--tint"><div class="container why">
    <div>
      <span class="eyebrow">${esc(D.whyEyebrow)}</span>
      <h2>${esc(D.whyTitle(s.name))}</h2>
      <div class="why__list">
        ${s.why.map((w) => `<div class="why__item"><h4>${esc(w.title)}</h4><p>${esc(w.text)}</p></div>`).join("")}
      </div>
    </div>
    ${imageSlot(`v1/service-${s.key}-2`, D.detailImg(s.name), { className: "why__img", fallback: "v1/about-team" })}
  </div></section>

  <section class="section"><div class="container two-col">
    <div>
      ${sectionHead(D.oftenEyebrow, D.oftenTitle, null, "left")}
      <div class="freq">${s.frequency.map((f) => `<div class="freq__item"><h4>${esc(f.name)}</h4><p>${esc(f.text)}</p></div>`).join("")}</div>
    </div>
    <div>
      ${sectionHead(D.priceEyebrow, D.priceTitle, null, "left")}
      <ul class="price-factors">${s.priceFactors.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      <p class="muted small">${esc(D.priceNote)}</p>
      <h4 class="addons__title">${esc(D.addons)}</h4>
      <div class="chips">${s.addons.map((a) => `<span class="chip">+ ${esc(a)}</span>`).join("")}</div>
    </div>
  </div></section>

  <section class="section section--tint"><div class="container">
    ${sectionHead(D.stepsEyebrow, D.stepsTitle)}
    ${stepCards(STEPS)}
  </div></section>

  <section id="quote" class="section"><div class="container quote-split">
    <div>
      <span class="eyebrow">${esc(D.quoteEyebrow)}</span>
      <h2>${esc(D.quoteTitle(s.name))}</h2>
      <p class="muted">${esc(D.quoteText)}</p>
      <ul class="hero__ticks hero__ticks--stack">${D.quoteTicks.map((x) => `<li>✓ ${esc(x)}</li>`).join("")}</ul>
    </div>
    ${quoteForm(biz, { defaultService: englishName, defaultType: quoteType, title: T.quote.serviceQuote(s.name) })}
  </div></section>

  <section class="section section--tint"><div class="container narrow">
    ${sectionHead(D.faqEyebrow, D.faqTitle(s.name))}
    ${faqList(s.faqs)}
  </div></section>

  <section class="section"><div class="container">
    ${sectionHead(D.relatedEyebrow, D.relatedTitle)}
    <div class="services">${related.map((r) => serviceCard(biz, r)).join("")}</div>
    <p class="center-link"><a class="text-link" href="${esc(link(biz, "/services"))}" data-link>${esc(D.allServices)}</a></p>
  </div></section>

  ${ctaBand(biz, D.ctaTitle(s.name))}`;
}

/* ============================================================ ABOUT */
export function about(biz) {
  const { T, REASONS, VALUES, STATS, REVIEWS, PEOPLE } = content(biz.lang);
  const A = T.about;
  return `
  ${pageHero(biz, { crumbs: [{ label: A.crumb }], eyebrow: A.eyebrow, title: A.title(biz.name), lead: A.lead,
    image: "v1/about-story", imageLabel: A.heroImg, imageFallback: "v1/about-team" })}

  <section class="stats"><div class="container stats__inner">
    ${STATS.map((s) => `<div><b dir="ltr">${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("")}
  </div></section>

  <section class="section"><div class="container why">
    ${imageSlot("v1/about-team", T.home.teamImg, { className: "why__img" })}
    <div>
      <span class="eyebrow">${esc(A.storyEyebrow)}</span>
      <h2>${esc(A.storyTitle)}</h2>
      <p class="muted">${esc(A.story1)}</p>
      <p class="muted">${esc(A.story2)}</p>
      <a class="btn btn--primary" href="${esc(link(biz, "/quote"))}" data-link>${esc(A.quote)}</a>
    </div>
  </div></section>

  <section class="section section--tint"><div class="container">
    ${sectionHead(A.valuesEyebrow, A.valuesTitle)}
    <div class="values-grid">
      ${VALUES.map((v, i) => photoCard(v.image, v.title, {
        body: `<span class="photo-card__n">0${i + 1}</span><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p>` })).join("")}
    </div>
  </div></section>

  <section class="section"><div class="container">
    ${sectionHead(A.reasonsEyebrow, A.reasonsTitle)}
    ${reasonCards(REASONS, "reasons--4")}
  </div></section>

  <section class="section section--tint"><div class="container">
    ${sectionHead(A.peopleEyebrow, A.peopleTitle)}
    <div class="people">
      ${PEOPLE.map((p) => photoCard(p.image, p.title, { body: `<h4>${esc(p.title)}</h4><p>${esc(p.text)}</p>` })).join("")}
    </div>
  </div></section>

  <section class="section"><div class="container">
    ${sectionHead(A.reviewsEyebrow, A.reviewsTitle)}
    ${reviews(REVIEWS)}
  </div></section>

  ${ctaBand(biz)}`;
}

/* ============================================================ HOW IT WORKS */
export function howItWorks(biz) {
  const { T, STEPS, PREP } = content(biz.lang);
  const W = T.how;
  return `
  ${pageHero(biz, { crumbs: [{ label: W.crumb }], eyebrow: W.eyebrow, title: W.title, lead: W.lead, children: `
    <div class="page-hero__btns"><a class="btn btn--primary" href="${esc(link(biz, "/quote"))}" data-link>${esc(W.start)}</a></div>` })}

  <section class="section"><div class="container timeline">
    ${STEPS.map((s) => `
      <div class="timeline__item">
        ${photoCard(s.image, s.title, { className: "timeline__photo", body: `<span class="photo-card__n">${esc(s.n)}</span>` })}
        <div>
          <h3>${esc(s.title)}</h3>
          <p class="muted">${esc(s.text)}</p>
          <ul>${s.detail.map((d) => `<li>✓ ${esc(d)}</li>`).join("")}</ul>
        </div>
      </div>`).join("")}
  </div></section>

  <section class="section section--tint"><div class="container why">
    <div>
      <span class="eyebrow">${esc(W.dayEyebrow)}</span>
      <h2>${esc(W.dayTitle)}</h2>
      <p class="muted">${esc(W.day1)}</p>
      <p class="muted">${esc(W.day2)}</p>
    </div>
    ${imageSlot("v1/process-arrival", W.dayImg, { className: "why__img", fallback: "v1/about-team" })}
  </div></section>

  <section class="section"><div class="container two-col">
    <div>
      ${sectionHead(W.prepEyebrow, W.prepTitle, null, "left")}
      <ul class="price-factors">${PREP.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    </div>
    <div class="promise-box">
      <span class="promise-box__icon" aria-hidden="true">🔁</span>
      <h3>${esc(W.promiseTitle)}</h3>
      <p>${esc(W.promiseText)}</p>
      <a class="text-link" href="${esc(link(biz, "/faq"))}" data-link>${esc(W.readFaq)}</a>
    </div>
  </div></section>

  ${ctaBand(biz, W.ctaTitle)}`;
}

/* ============================================================ AREAS */
export function areas(biz) {
  const { T, AREA_INFO, MORE_AREAS } = content(biz.lang);
  const A = T.areas;
  return `
  ${pageHero(biz, { crumbs: [{ label: A.crumb }], eyebrow: A.eyebrow, title: A.title, lead: A.lead })}

  <section class="section"><div class="container">
    ${sectionHead(A.popularEyebrow, A.popularTitle)}
    <div class="area-grid">
      ${AREA_INFO.map((a) => {
        const name = a.label || a.name;
        return photoCard(a.image, name, {
          href: link(biz, "/quote"),
          body: `<h3>📍 ${esc(name)}</h3><p>${esc(a.text)}</p><span class="photo-card__link">${esc(A.quoteIn(name))}</span>`,
        });
      }).join("")}
    </div>
  </div></section>

  <section class="section section--tint"><div class="container narrow center">
    ${sectionHead(A.moreEyebrow, A.moreTitle)}
    <div class="chips chips--center">${MORE_AREAS.map((a) => `<span class="chip">${esc(a)}</span>`).join("")}</div>
    <p class="muted area-note">${esc(A.note)}</p>
  </div></section>

  ${ctaBand(biz, A.ctaTitle, A.ctaText)}`;
}

/* ============================================================ FAQ */
export function faq(biz) {
  const { T, FAQ_GROUPS } = content(biz.lang);
  const F = T.faq;
  return `
  ${pageHero(biz, { crumbs: [{ label: F.crumb }], eyebrow: F.eyebrow, title: F.title, lead: F.lead })}
  <section class="section"><div class="container faq-page">
    <nav class="faq-page__nav" aria-label="${esc(F.topics)}">
      ${FAQ_GROUPS.map((g, i) => `<a href="#faq-${i}">${esc(g.title)}</a>`).join("")}
    </nav>
    <div>
      ${FAQ_GROUPS.map((g, i) => `<div id="faq-${i}" class="faq-group"><h2>${esc(g.title)}</h2>${faqList(g.items)}</div>`).join("")}
    </div>
  </div></section>
  ${ctaBand(biz, F.ctaTitle, F.ctaText)}`;
}

/* ============================================================ CONTACT */
export function contact(biz) {
  const { T } = content(biz.lang);
  const C = T.contact;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(LOCATION)}&hl=${biz.lang}&output=embed`;
  return `
  ${pageHero(biz, { crumbs: [{ label: C.crumb }], eyebrow: C.eyebrow, title: C.title, lead: C.lead })}

  <section class="section"><div class="container contact-grid">
    <a class="contact-card contact-card--wa" href="${esc(whatsappLink(null, biz.whatsapp))}" target="_blank" rel="noreferrer">
      ${WhatsAppIcon(28)}<h3>${esc(C.whatsapp)}</h3><p dir="ltr">${esc(biz.phone)}</p><span>${esc(C.fastest)}</span>
    </a>
    <a class="contact-card" href="tel:${esc(biz.phoneTel)}">
      ${PhoneIcon(28)}<h3>${esc(C.call)}</h3><p dir="ltr">${esc(biz.phone)}</p><span>${esc(biz.hours)}</span>
    </a>
    <div class="contact-card">
      <span class="contact-card__icon" aria-hidden="true">📍</span>
      <h3>${esc(C.address)}</h3><p>${esc(biz.address)}</p><span>${esc(C.serving)}</span>
    </div>
  </div></section>

  <section class="section section--tint"><div class="container quote-split">
    <div>
      <h2>${esc(C.formTitle)}</h2>
      <p class="muted">${esc(C.formText)}</p>
      <iframe class="map" title="${esc(C.map(biz.address))}" src="${esc(mapSrc)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
    </div>
    ${quoteForm(biz)}
  </div></section>`;
}

/* ============================================================ QUOTE */
export function quote(biz) {
  const { T, REVIEWS } = content(biz.lang);
  const Q = T.quotePage;
  const r = REVIEWS[0];
  return `
  <section class="section quote-page"><div class="container quote-split">
    <div>
      ${breadcrumbs(biz, [{ label: Q.crumb }])}
      <span class="eyebrow">${esc(Q.eyebrow)}</span>
      <h1>${esc(Q.title)}</h1>
      <p class="muted">${esc(Q.text)}</p>
      <ul class="hero__ticks hero__ticks--stack">${Q.ticks.map((x) => `<li>✓ ${esc(x)}</li>`).join("")}</ul>
      <figure class="hero__review">
        <span class="avatar">${esc(initials(r.name))}</span>
        <div><blockquote>“${esc(r.text)}”</blockquote><figcaption>${esc(r.name)} · ${esc(r.area)}</figcaption></div>
      </figure>
    </div>
    ${quoteForm(biz)}
  </div></section>`;
}

/* ============================================================ 404 */
export function notFound(biz) {
  const { T } = content(biz.lang);
  return `
  <section class="section"><div class="container narrow center">
    <h1>${esc(T.notFound.title)}</h1>
    <p class="muted">${esc(T.notFound.text)}</p>
    <p class="center-link"><a class="btn btn--primary" href="${esc(link(biz))}" data-link>${esc(T.nav.home)}</a></p>
  </div></section>`;
}
