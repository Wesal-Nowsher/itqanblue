// One function per page. Each returns HTML for everything between header and footer.
import { esc, attr, path, img, ICON, stars, initials, tickList, dotList, chips, sectionHead, crumb, ctaBand } from "./ui.js";
import { quoteForm } from "./form.js";
import * as S from "./site.js";

const P = (T, p) => path(T.lang, p);

/* ---------- reusable blocks ---------- */
const serviceCard = (T, s) => `
  <a class="card" href="${attr(P(T, "services/" + s.slug))}" data-link>
    <div class="card__media">${img(s.image, s.name)}</div>
    <div class="card__body">
      <h3 class="card__title"><span>${s.icon}</span>${esc(s.name)}</h3>
      <p class="card__text">${esc(s.short)}</p>
      <span class="card__more">${esc(T.services.learnMore)}</span>
    </div>
  </a>`;

const reasonCard = (r) => `
  <div class="icard">
    <span class="icard__ico">${r.icon}</span>
    <h3 class="h3">${esc(r.title)}</h3>
    <p class="muted" style="font-size:.95rem">${esc(r.text)}</p>
  </div>`;

const reviewCard = (r) => `
  <div class="review">
    ${stars(5)}
    <p>${esc(r.text)}</p>
    <div class="review__who">
      <span class="avatar">${esc(initials(r.name))}</span>
      <span><span class="review__name">${esc(r.name)}</span><br><span class="review__area">${esc(r.area)}</span></span>
    </div>
  </div>`;

const statsBlock = (stats) => `
  <div class="stats">${stats.map((s) => `<div class="stat"><div class="stat__v">${esc(s.value)}</div><div class="stat__l">${esc(s.label)}</div></div>`).join("")}</div>`;

const accordion = (items, idPrefix = "a") => `
  <div class="acc">${items.map((it, i) => `
    <div class="acc__item" data-acc ${i === 0 ? 'data-open="true"' : ""}>
      <button class="acc__q" type="button" data-acc-btn aria-expanded="${i === 0}" aria-controls="${idPrefix}-${i}">
        <span>${esc(it.q)}</span><span class="acc__sign" aria-hidden="true">${i === 0 ? "+" : "+"}</span>
      </button>
      <div class="acc__a" id="${idPrefix}-${i}">${esc(it.a)}</div>
    </div>`).join("")}</div>`;

const beforeAfter = (T) => `
  <div class="ba" data-ba style="--split:50%">
    ${img("before", T.lang === "ar" ? "قبل" : "Before")}
    <div class="ba__after">${img("after", T.lang === "ar" ? "بعد" : "After")}</div>
    <div class="ba__bar"></div>
    <div class="ba__knob">⇄</div>
    <span class="ba__tag ba__tag--b">${T.lang === "ar" ? "قبل" : "Before"}</span>
    <span class="ba__tag ba__tag--a">${T.lang === "ar" ? "بعد" : "After"}</span>
  </div>`;

const quotePanel = (T, services, areas, id) => `<div class="quote-float">${quoteForm(T, services, areas, { id })}</div>`;

/* ============================================================ HOME */
export function home(T, C) {
  const H = T.home;
  const services = C.services;
  return `
  <section class="hero" id="top"><div class="wrap">
    <div>
      <div class="rating">${stars(5)} <span>${esc(H.rating)}</span></div>
      <h1 class="h1 hero__title">${esc(H.title)}</h1>
      <p class="lead">${esc(H.text)}</p>
      <div class="ticks">${H.ticks.map((t) => `<span class="tick"><span class="tick__i">✓</span>${esc(t)}</span>`).join("")}</div>
      <div class="row" style="margin-top:28px">
        <a class="btn btn--primary btn--lg" href="${attr(P(T, "quote"))}" data-link>${esc(T.cta.quote)}</a>
        <a class="btn btn--wa btn--lg" href="${attr(S.whatsappLink())}" target="_blank" rel="noopener">${ICON.whatsapp} ${esc(T.cta.whatsapp)}</a>
      </div>
      <div class="area-ticker" style="margin-top:30px" aria-hidden="true">
        <div class="area-ticker__in">
          ${[...C.areas, ...C.areas].map((a) => `<span class="chip">${ICON.pin} ${esc(a.name)}</span>`).join("")}
        </div>
      </div>
    </div>
    ${quotePanel(T, services, C.areas, "hero-quote")}
  </div></section>

  <section class="section"><div class="wrap">
    ${sectionHead(H.servicesEyebrow, H.servicesTitle)}
    <div class="grid g3">${services.map((s) => serviceCard(T, s)).join("")}</div>
    <p class="center" style="margin-top:30px"><a class="tlink" href="${attr(P(T, "services"))}" data-link>${esc(H.viewAll)}</a></p>
  </div></section>

  <section class="section section--soft"><div class="wrap">
    ${sectionHead(H.whyEyebrow, H.whyTitle)}
    <div class="grid g4">${C.REASONS.map(reasonCard).join("")}</div>
    <p class="center" style="margin-top:30px"><a class="tlink" href="${attr(P(T, "about"))}" data-link>${esc(H.aboutLink)}</a></p>
  </div></section>

  <section class="section"><div class="wrap">
    ${sectionHead(null, H.baTitle, H.baText)}
    ${beforeAfter(T)}
  </div></section>

  <section class="section section--sunk"><div class="wrap">
    ${sectionHead(null, H.howTitle)}
    <div class="grid g4">
      ${C.STEPS.map((s) => `
        <div class="icard">
          <span class="num">${esc(s.n)}</span>
          <h3 class="h3">${esc(s.title)}</h3>
          <p class="muted" style="font-size:.94rem">${esc(s.text)}</p>
        </div>`).join("")}
    </div>
    <p class="center" style="margin-top:30px"><a class="tlink" href="${attr(P(T, "how-it-works"))}" data-link>${esc(H.howLink)}</a></p>
  </div></section>

  <section class="section"><div class="wrap">
    ${sectionHead(H.reviewsEyebrow, H.reviewsTitle)}
    <div class="grid g3">${C.REVIEWS.slice(0, 3).map(reviewCard).join("")}</div>
  </div></section>

  <section class="section section--soft"><div class="wrap">
    ${sectionHead(null, H.faqTitle)}
    <div style="max-width:820px;margin-inline:auto">
      ${accordion(C.FAQ_GROUPS[0].items.slice(0, 5), "home-faq")}
      <p class="center" style="margin-top:26px"><a class="tlink" href="${attr(P(T, "faq"))}" data-link>${esc(H.faqLink)}</a></p>
    </div>
  </div></section>

  ${ctaBand(T)}`;
}

/* ============================================================ SERVICES INDEX */
export function services(T, C) {
  const V = T.services;
  const homeServices = C.services.filter((s) => s.type === "home");
  const bizServices = C.services.filter((s) => s.type === "office" || s.type === "both");
  return `
  ${crumb(T, V.crumb)}
  <section class="section section--tight"><div class="wrap">
    <p class="eyebrow">${esc(V.eyebrow)}</p>
    <h1 class="h1">${esc(V.title)}</h1>
    <p class="lead" style="margin-top:14px">${esc(V.text)}</p>
    <div class="row" style="margin-top:26px">
      <a class="btn btn--primary" href="${attr(P(T, "quote"))}" data-link>${esc(T.cta.quote)}</a>
      <a class="btn btn--ghost" href="#for-business">${esc(V.forBusiness)}</a>
    </div>
  </div></section>

  <section class="section section--tight"><div class="wrap">
    ${sectionHead(V.homeEyebrow, V.homeTitle, null, false)}
    <div class="grid g3">${homeServices.map((s) => serviceCard(T, s)).join("")}</div>
  </div></section>

  <section class="section section--soft" id="for-business"><div class="wrap">
    ${sectionHead(V.bizEyebrow, V.bizTitle, V.bizText, false)}
    <div class="grid g3">${bizServices.map((s) => serviceCard(T, s)).join("")}</div>
  </div></section>

  <section class="section"><div class="wrap">
    ${sectionHead(V.pickEyebrow, V.pickTitle)}
    <div class="grid g3">
      ${V.picks.map((p) => `
        <a class="card card--hover" href="${attr(P(T, "services/" + p.slug))}" data-link>
          <div class="card__body">
            ${p.tag ? `<span class="tag" style="align-self:flex-start">${esc(p.tag)}</span>` : ""}
            <h3 class="card__title">${esc(p.title)}</h3>
            <p class="card__text">${esc(p.text)}</p>
            <span class="card__more">${esc(V.learnMore)}</span>
          </div>
        </a>`).join("")}
    </div>
  </div></section>

  ${ctaBand(T)}`;
}

/* ============================================================ SERVICE DETAIL */
export function serviceDetail(T, C, s) {
  const V = T.service;
  const related = (s.related || []).map((slug) => C.services.find((x) => x.slug === slug)).filter(Boolean);
  return `
  ${crumb(T, s.name)}
  <section class="section section--tight"><div class="wrap">
    <div class="split split--wide">
      <div>
        <p class="eyebrow">${s.icon} ${esc(T.services.eyebrow)}</p>
        <h1 class="h1">${esc(s.name)}</h1>
        <p class="lead" style="margin-top:14px">${esc(s.lead)}</p>
        ${tickList(s.highlights || [])}
        <div class="row" style="margin-top:26px">
          <a class="btn btn--primary btn--lg" href="${attr(P(T, "quote"))}" data-link>${esc(V.quoteCta)}</a>
          <a class="btn btn--wa btn--lg" href="${attr(S.whatsappLink())}" target="_blank" rel="noopener">${ICON.whatsapp} ${esc(T.cta.whatsapp)}</a>
        </div>
      </div>
      <div class="media">${img(s.image, s.name)}</div>
    </div>
  </div></section>

  <section class="section section--soft"><div class="wrap">
    ${sectionHead(V.includedEyebrow, V.included, null, false)}
    <div class="grid g2">
      ${(s.included || []).map((g) => `
        <div class="panel">
          <h3 class="h3">${esc(g.title)}</h3>
          ${tickList(g.items)}
        </div>`).join("")}
    </div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="split">
      <div class="media media--tall">${img(s.image2 || s.image, s.name)}</div>
      <div>
        ${sectionHead(V.whyEyebrow, V.why, null, false)}
        <div class="stack" style="gap:20px">
          ${(s.why || []).map((w, i) => `
            <div class="row" style="align-items:flex-start;gap:14px;flex-wrap:nowrap">
              <span class="num">${i + 1}</span>
              <div><h3 class="h3" style="margin-bottom:5px">${esc(w.title)}</h3><p class="muted" style="font-size:.95rem">${esc(w.text)}</p></div>
            </div>`).join("")}
        </div>
      </div>
    </div>
  </div></section>

  <section class="section section--sunk"><div class="wrap">
    ${sectionHead(V.frequencyEyebrow, V.frequency)}
    <div class="grid g4">
      ${(s.frequency || []).map((f) => `
        <div class="icard">
          <h3 class="h3">${esc(f.name)}</h3>
          <p class="muted" style="font-size:.94rem">${esc(f.text)}</p>
        </div>`).join("")}
    </div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="split">
      <div>
        ${sectionHead(V.priceEyebrow, V.price, null, false)}
        ${dotList(s.priceFactors || [])}
        <div class="pricebar" style="margin-top:20px">${ICON.spark} ${esc(V.priceNote)}</div>
      </div>
      <div class="panel">
        <h3 class="h3" style="margin-bottom:14px">${esc(V.addons)}</h3>
        ${chips(s.addons || [])}
        <a class="btn btn--primary btn--block" style="margin-top:22px" href="${attr(P(T, "quote"))}" data-link>${esc(T.cta.quote)}</a>
      </div>
    </div>
  </div></section>

  ${(s.faqs || []).length ? `
  <section class="section section--soft"><div class="wrap">
    ${sectionHead(null, V.faqs)}
    <div style="max-width:820px;margin-inline:auto">${accordion(s.faqs, "svc-faq")}</div>
  </div></section>` : ""}

  ${related.length ? `
  <section class="section"><div class="wrap">
    ${sectionHead(V.relatedEyebrow, V.related)}
    <div class="grid g3">${related.map((r) => serviceCard(T, r)).join("")}</div>
  </div></section>` : ""}

  ${ctaBand(T)}`;
}

/* ============================================================ ABOUT */
export function about(T, C) {
  const A = T.about;
  return `
  ${crumb(T, A.crumb)}
  <section class="section section--tight"><div class="wrap">
    <div class="split split--wide">
      <div>
        <p class="eyebrow">${esc(A.eyebrow)}</p>
        <h1 class="h1">${esc(A.title)}</h1>
        <p class="lead" style="margin-top:14px">${esc(A.text)}</p>
        <div class="row" style="margin-top:26px">
          <a class="btn btn--primary" href="${attr(P(T, "quote"))}" data-link>${esc(T.cta.quote)}</a>
          <a class="btn btn--ghost" href="${attr(P(T, "how-it-works"))}" data-link>${esc(T.nav.how)}</a>
        </div>
      </div>
      <div class="media">${img("about-story", A.imageAlt)}</div>
    </div>
    <div style="margin-top:clamp(30px,4vw,54px)">${statsBlock(C.STATS)}</div>
  </div></section>

  <section class="section section--soft"><div class="wrap">
    <div class="split">
      <div class="media media--tall">${img("about-team", A.imageAlt)}</div>
      <div>
        <p class="eyebrow">${esc(A.storyEyebrow)}</p>
        <h2 class="h2">${esc(A.storyTitle)}</h2>
        <div class="stack" style="gap:14px;margin-top:18px">
          ${A.story.map((p) => `<p class="muted">${esc(p)}</p>`).join("")}
        </div>
        <a class="btn btn--primary" style="margin-top:24px" href="${attr(P(T, "quote"))}" data-link>${esc(T.cta.quote)}</a>
      </div>
    </div>
  </div></section>

  <section class="section"><div class="wrap">
    ${sectionHead(A.valuesEyebrow, A.valuesTitle)}
    <div class="grid g4">
      ${C.VALUES.map((v, i) => `
        <div class="card">
          <div class="card__media">${img(v.image, v.title)}</div>
          <div class="card__body">
            <span class="num">${String(i + 1).padStart(2, "0")}</span>
            <h3 class="card__title">${esc(v.title)}</h3>
            <p class="card__text">${esc(v.text)}</p>
          </div>
        </div>`).join("")}
    </div>
  </div></section>

  <section class="section section--sunk"><div class="wrap">
    ${sectionHead(A.whyEyebrow, A.whyTitle)}
    <div class="grid g4">${C.REASONS.map(reasonCard).join("")}</div>
  </div></section>

  <section class="section"><div class="wrap">
    ${sectionHead(A.peopleEyebrow, A.peopleTitle)}
    <div class="grid g4">
      ${C.PEOPLE.map((p) => `
        <div class="card">
          <div class="card__media">${img(p.image, p.title)}</div>
          <div class="card__body">
            <h3 class="card__title">${esc(p.title)}</h3>
            <p class="card__text">${esc(p.text)}</p>
          </div>
        </div>`).join("")}
    </div>
  </div></section>

  <section class="section section--soft"><div class="wrap">
    ${sectionHead(A.reviewsEyebrow, A.reviewsTitle)}
    <div class="grid g3">${C.REVIEWS.map(reviewCard).join("")}</div>
  </div></section>

  ${ctaBand(T)}`;
}

/* ============================================================ HOW IT WORKS */
export function howItWorks(T, C) {
  const W = T.how;
  return `
  ${crumb(T, W.crumb)}
  <section class="section section--tight"><div class="wrap center">
    <p class="eyebrow">${esc(W.eyebrow)}</p>
    <h1 class="h1">${esc(W.title)}</h1>
    <p class="lead" style="margin-top:14px">${esc(W.text)}</p>
    <a class="btn btn--primary btn--lg" style="margin-top:26px" href="${attr(P(T, "quote"))}" data-link>${esc(W.start)}</a>
  </div></section>

  <section class="section section--tight"><div class="wrap">
    ${C.STEPS.map((s) => `
      <div class="step">
        <div>
          <p class="step__n">${esc(s.n)}</p>
          <h2 class="h2">${esc(s.title)}</h2>
          <p class="muted" style="margin-top:12px">${esc(s.text)}</p>
          ${tickList(s.detail || [])}
        </div>
        <div class="step__media">${img(s.image, s.title)}</div>
      </div>`).join("")}
  </div></section>

  <section class="section section--soft"><div class="wrap">
    <div class="split">
      <div>
        ${sectionHead(W.dayEyebrow, W.dayTitle, null, false)}
        <div class="stack" style="gap:14px">${W.day.map((p) => `<p class="muted">${esc(p)}</p>`).join("")}</div>
      </div>
      <div class="media media--tall">${img("process-arrival", W.dayImageAlt)}</div>
    </div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="split">
      <div class="panel">
        <p class="eyebrow">${esc(W.prepEyebrow)}</p>
        <h2 class="h3">${esc(W.prepTitle)}</h2>
        ${tickList(C.PREP)}
      </div>
      <div class="callout">
        <h2 class="h3">🔁 ${esc(W.promiseTitle)}</h2>
        <p class="muted">${esc(W.promiseText)}</p>
        <a class="tlink" href="${attr(P(T, "faq"))}" data-link>${esc(W.promiseLink)}</a>
      </div>
    </div>
  </div></section>

  ${ctaBand(T, W.ctaTitle)}`;
}

/* ============================================================ AREAS */
export function areas(T, C) {
  const A = T.areas;
  return `
  ${crumb(T, A.crumb)}
  <section class="section section--tight"><div class="wrap center">
    <p class="eyebrow">${esc(A.eyebrow)}</p>
    <h1 class="h1">${esc(A.title)}</h1>
    <p class="lead" style="margin-top:14px">${esc(A.text)}</p>
  </div></section>

  <section class="section section--tight"><div class="wrap">
    ${sectionHead(A.popularEyebrow, A.popularTitle)}
    <div class="grid g3">
      ${C.AREA_INFO.map((a) => `
        <a class="card" href="${attr(P(T, "quote"))}" data-link>
          <div class="card__media">${img(a.image, a.label || a.name)}</div>
          <div class="card__body">
            <h3 class="card__title">${ICON.pin} ${esc(a.label || a.name)}</h3>
            <p class="card__text">${esc(a.text)}</p>
            <span class="card__more">${esc(A.quoteIn(a.label || a.name))}</span>
          </div>
        </a>`).join("")}
    </div>
  </div></section>

  <section class="section section--soft"><div class="wrap center">
    ${sectionHead(A.moreEyebrow, A.moreTitle)}
    <div class="chips" style="justify-content:center">${C.MORE_AREAS.map((a) => `<span class="chip">${ICON.pin} ${esc(a)}</span>`).join("")}</div>
    <p class="muted" style="margin-top:26px">${esc(A.moreText)}</p>
  </div></section>

  ${ctaBand(T, A.ctaTitle)}`;
}

/* ============================================================ FAQ */
export function faq(T, C) {
  const F = T.faq;
  return `
  ${crumb(T, F.crumb)}
  <section class="section section--tight"><div class="wrap center">
    <p class="eyebrow">${esc(F.eyebrow)}</p>
    <h1 class="h1">${esc(F.title)}</h1>
    <p class="lead" style="margin-top:14px">${esc(F.text)}</p>
  </div></section>

  <section class="section section--tight"><div class="wrap">
    <div class="jump" style="justify-content:center">
      ${C.FAQ_GROUPS.map((g, i) => `<a class="chip" href="#faq-${i}">${esc(g.title)}</a>`).join("")}
    </div>
    <div class="stack" style="gap:clamp(30px,4vw,52px);max-width:860px;margin-inline:auto">
      ${C.FAQ_GROUPS.map((g, i) => `
        <div id="faq-${i}" style="scroll-margin-top:90px">
          <h2 class="h3" style="margin-bottom:16px">${esc(g.title)}</h2>
          ${accordion(g.items, `faq-g${i}`)}
        </div>`).join("")}
    </div>
  </div></section>

  ${ctaBand(T, F.ctaTitle)}`;
}

/* ============================================================ CONTACT */
export function contact(T, C) {
  const K = T.contact;
  const card = (ico, title, main, note, href, blank) => `
    <div class="panel contact-card">
      <span class="contact-card__ico">${ico}</span>
      <div>
        <h3 class="h3" style="font-size:1.02rem">${esc(title)}</h3>
        ${href ? `<a href="${attr(href)}" ${blank ? 'target="_blank" rel="noopener"' : ""} style="font-weight:750">${esc(main)}</a>` : `<p style="font-weight:750">${esc(main)}</p>`}
        <p class="faint">${esc(note)}</p>
      </div>
    </div>`;
  return `
  ${crumb(T, K.crumb)}
  <section class="section section--tight"><div class="wrap">
    <p class="eyebrow">${esc(K.eyebrow)}</p>
    <h1 class="h1">${esc(K.title)}</h1>
    <p class="lead" style="margin-top:14px">${esc(K.text)}</p>
    <div class="grid g3" style="margin-top:clamp(26px,3.4vw,42px)">
      ${card(ICON.whatsapp, K.whatsappTitle, S.PHONE, K.whatsappNote, S.whatsappLink(), true)}
      ${card(ICON.phone, K.callTitle, S.PHONE, T.hours, S.telLink, false)}
      ${card(ICON.pin, K.addressTitle, T.address, K.addressNote, null, false)}
    </div>
  </div></section>

  <section class="section section--soft"><div class="wrap">
    <div class="split">
      <div>
        ${sectionHead(null, K.formTitle, K.formText, false)}
        ${tickList(T.quotePage.ticks)}
        <div class="callout" style="margin-top:26px">
          <div class="row" style="gap:10px">${ICON.clock}<strong>${esc(T.hours)}</strong></div>
          <div class="row" style="gap:10px">${ICON.card}<span class="muted">${esc(T.payment)}</span></div>
        </div>
      </div>
      ${quotePanel(T, C.services, C.areas, "contact-quote")}
    </div>
  </div></section>`;
}

/* ============================================================ QUOTE */
export function quote(T, C) {
  const Q = T.quotePage;
  const review = C.REVIEWS[0];
  return `
  ${crumb(T, Q.crumb)}
  <section class="section section--tight"><div class="wrap">
    <div class="split split--wide">
      <div>
        <p class="eyebrow">${esc(Q.eyebrow)}</p>
        <h1 class="h1">${esc(Q.title)}</h1>
        <p class="lead" style="margin-top:14px">${esc(Q.text)}</p>
        ${tickList(Q.ticks)}
        <div class="review" style="margin-top:28px;max-width:420px">
          ${stars(5)}
          <p>${esc(review.text)}</p>
          <div class="review__who">
            <span class="avatar">${esc(initials(review.name))}</span>
            <span><span class="review__name">${esc(review.name)}</span><br><span class="review__area">${esc(review.area)}</span></span>
          </div>
        </div>
      </div>
      ${quotePanel(T, C.services, C.areas, "page-quote")}
    </div>
  </div></section>`;
}

/* ============================================================ 404 */
export function notFound(T) {
  return `
  <section class="section"><div class="wrap center" style="padding-block:clamp(40px,8vw,90px)">
    <p class="eyebrow">404</p>
    <h1 class="h1">${esc(T.notFound.title)}</h1>
    <p class="lead" style="margin-top:14px">${esc(T.notFound.text)}</p>
    <a class="btn btn--primary btn--lg" style="margin-top:26px" href="${attr(P(T, ""))}" data-link>${esc(T.notFound.home)}</a>
  </div></section>`;
}
