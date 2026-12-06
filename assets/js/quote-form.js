// Vanilla port of components/v1/QuoteForm.js.
// Values saved with a quote are always English; only the labels change per language.
import { t, areaName, SERVICE_NAMES_AR } from "./content/i18n.js";
import { SERVICES, AREAS, submitQuote, whatsappLink } from "./site.js";
import { esc, WhatsAppIcon } from "./ui.js";

const TYPES = {
  home: { icon: "🏠", services: ["apartment", "villa", "deep", "maids", "sofa", "carpet", "window", "sanitizing"] },
  office: { icon: "🏢", services: ["office", "deep", "sanitizing", "carpet", "window"] },
};
const SIZES_EN = t("en").quote.sizes;
const bySlug = Object.fromEntries(SERVICES.map((s) => [s.slug, s.name]));
const slugOf = (name) => Object.keys(bySlug).find((k) => bySlug[k] === name);

export function quoteForm(biz, { defaultService = "", defaultType = "home", title = "" } = {}) {
  const lang = biz.lang;
  const Q = t(lang).quote;
  const serviceLabel = (slug) => (lang === "ar" ? SERVICE_NAMES_AR[slug] : bySlug[slug]);
  const ty = TYPES[defaultType];
  const opts = (list) => list.join("");

  return `
  <form class="quote-card" data-quote data-type="${esc(defaultType)}" data-default-service="${esc(defaultService)}">
    <div class="quote-card__head">
      <h2>${esc(title || Q.title)}</h2>
      <span class="quote-card__tag">${esc(Q.tag)}</span>
    </div>

    <div class="segment" role="tablist" aria-label="${esc(Q.whatNeeds)}">
      ${Object.entries(TYPES).map(([k, v]) => `
        <button type="button" role="tab" data-seg="${k}" aria-selected="${k === defaultType}" class="${k === defaultType ? "is-on" : ""}">
          <span aria-hidden="true">${v.icon}</span> ${esc(Q.types[k])}
        </button>`).join("")}
    </div>

    <div class="grid-2">
      <label>${esc(Q.service)}
        <select required name="service" data-service>
          <option value="">${esc(Q.chooseService)}</option>
          ${opts(ty.services.map((s) => `<option value="${esc(bySlug[s])}"${bySlug[s] === defaultService ? " selected" : ""}>${esc(serviceLabel(s))}</option>`))}
        </select>
      </label>
      <label data-size-label>${esc(defaultType === "home" ? Q.homeSize : Q.officeSize)}
        <select name="property" data-property>
          <option value="">${esc(Q.select)}</option>
          ${opts(SIZES_EN[defaultType].map((s, i) => `<option value="${esc(s)}">${esc(Q.sizes[defaultType][i])}</option>`))}
        </select>
      </label>
    </div>
    <div class="grid-2">
      <label>${esc(Q.area)}
        <select required name="area">
          <option value="">${esc(Q.chooseArea)}</option>
          ${opts(AREAS.map((a) => `<option value="${esc(a)}">${esc(areaName(lang, a))}</option>`))}
          <option value="Other area in Abu Dhabi">${esc(Q.otherArea)}</option>
        </select>
      </label>
      <label>${esc(Q.date)}<input type="date" name="date"></label>
    </div>
    <div class="grid-2">
      <label>${esc(Q.name)}<input required name="name" placeholder="${esc(Q.namePh)}" autocomplete="name"></label>
      <label>${esc(Q.phone)}<input required type="tel" dir="ltr" name="phone" placeholder="+971 5X XXX XXXX" autocomplete="tel"></label>
    </div>
    <button class="btn btn--primary btn--block" data-submit>${esc(Q.submit)}</button>
    <p class="quote-card__note">${esc(Q.note)}</p>
  </form>`;
}

// Wire every form on the page. Called after each render.
export function wireQuoteForms(root, biz) {
  const lang = biz.lang;
  const Q = t(lang).quote;
  const serviceLabel = (slug) => (lang === "ar" ? SERVICE_NAMES_AR[slug] : bySlug[slug]);

  root.querySelectorAll("[data-quote]").forEach((form) => {
    const btn = form.querySelector("[data-submit]");
    // The original only renders the error paragraph when there is an error; match that exactly,
    // so the DOM is identical on a clean form.
    const clearError = () => form.querySelector(".error")?.remove();
    const showError = (msg) => {
      clearError();
      const el = document.createElement("p");
      el.className = "error";
      el.textContent = msg;
      btn.before(el);
    };
    const serviceSel = form.querySelector("[data-service]");
    const propSel = form.querySelector("[data-property]");
    const sizeLabel = form.querySelector("[data-size-label]");

    // Home / Office switch: rebuild the service and size lists, keeping a still-valid choice.
    form.querySelectorAll("[data-seg]").forEach((seg) => seg.addEventListener("click", () => {
      const next = seg.dataset.seg;
      if (next === form.dataset.type) return;
      form.dataset.type = next;
      form.querySelectorAll("[data-seg]").forEach((b) => {
        const on = b === seg;
        b.setAttribute("aria-selected", String(on));
        b.classList.toggle("is-on", on);
      });
      const keep = TYPES[next].services.includes(slugOf(serviceSel.value)) ? serviceSel.value : "";
      serviceSel.innerHTML = `<option value="">${Q.chooseService}</option>`
        + TYPES[next].services.map((s) => `<option value="${bySlug[s]}"${bySlug[s] === keep ? " selected" : ""}>${serviceLabel(s)}</option>`).join("");
      sizeLabel.childNodes[0].nodeValue = next === "home" ? Q.homeSize : Q.officeSize;
      propSel.innerHTML = `<option value="">${Q.select}</option>`
        + SIZES_EN[next].map((s, i) => `<option value="${s}">${Q.sizes[next][i]}</option>`).join("");
    }));

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const data = Object.fromEntries(new FormData(form).entries());
      clearError();
      btn.disabled = true;
      const label = btn.textContent;
      btn.textContent = Q.sending;
      const typeEn = t("en").quote.types[form.dataset.type];
      const payload = {
        ...data,
        property: `${typeEn}${data.property ? ` · ${data.property}` : ""}`,
        notes: lang === "ar" ? "(Arabic site)" : "",
      };
      try {
        await submitQuote(payload);
        form.outerHTML = `
          <div class="quote-card quote-card--done">
            <div class="check">✓</div>
            <h3>${esc(Q.thanks(String(data.name).split(" ")[0]))}</h3>
            <p>${Q.thanksText(esc(data.phone), esc(areaName(lang, data.area)))}</p>
            <a class="btn btn--whatsapp" href="${esc(whatsappLink(payload, biz.whatsapp))}" target="_blank" rel="noreferrer">${WhatsAppIcon()} ${esc(Q.faster)}</a>
          </div>`;
      } catch (err) {
        showError(err.message);
        btn.disabled = false;
        btn.textContent = label;
      }
    });
  });
}
