// The quote form. Rendered as markup, wired up after it lands in the DOM.
// There is no backend, so a submission opens a prefilled WhatsApp message.
// Point SUBMIT_URL at your own endpoint if you add one later.
import { esc, attr, path, ICON } from "./ui.js";
import { DICT } from "./i18n.js";
import * as S from "./site.js";

// Quote values are stored in English whatever the visitor reads, so your inbox is consistent.
const EN_SIZES = DICT.en.quote.sizes;

export const SUBMIT_URL = ""; // e.g. "https://formspree.io/f/xxxx" or your own API

export function quoteForm(T, services, areas, { id = "qf", compact = false } = {}) {
  const Q = T.quote;
  const opt = (v, label) => `<option value="${attr(v)}">${esc(label)}</option>`;
  return `
  <form class="qf" id="${attr(id)}" data-quote-form novalidate>
    <div class="qf__head">
      <h2 class="h3">${esc(Q.title)}</h2>
      <span class="qf__tag">${esc(Q.tag)}</span>
    </div>

    <div class="field">
      <label>${esc(Q.whatNeeds)}</label>
      <div class="seg" role="group">
        <button type="button" data-type="home" aria-pressed="true">🏠 ${esc(Q.types.home)}</button>
        <button type="button" data-type="office" aria-pressed="false">🏢 ${esc(Q.types.office)}</button>
      </div>
    </div>

    <div class="fields fields--2">
      <div class="field">
        <label for="${attr(id)}-service">${esc(Q.service)}</label>
        <select id="${attr(id)}-service" name="service" required>
          <option value="">${esc(Q.chooseService)}</option>
          ${services.map((s) => opt(s.nameEn, s.name)).join("")}
        </select>
      </div>
      <div class="field">
        <label for="${attr(id)}-size" data-size-label>${esc(Q.homeSize)}</label>
        <select id="${attr(id)}-size" name="size" data-size>
          <option value="">${esc(Q.select)}</option>
          ${Q.sizes.home.map((label, i) => opt(EN_SIZES.home[i], label)).join("")}
        </select>
      </div>
    </div>

    <div class="fields fields--2">
      <div class="field">
        <label for="${attr(id)}-area">${esc(Q.area)}</label>
        <select id="${attr(id)}-area" name="area" required>
          <option value="">${esc(Q.chooseArea)}</option>
          ${areas.map((a) => opt(a.nameEn, a.name)).join("")}
          ${opt("Other", Q.otherArea)}
        </select>
      </div>
      <div class="field">
        <label for="${attr(id)}-date">${esc(Q.date)}</label>
        <input id="${attr(id)}-date" name="date" type="date">
      </div>
    </div>

    <div class="fields fields--2">
      <div class="field">
        <label for="${attr(id)}-name">${esc(Q.name)}</label>
        <input id="${attr(id)}-name" name="name" type="text" autocomplete="name" placeholder="${attr(Q.namePlaceholder)}" required>
      </div>
      <div class="field">
        <label for="${attr(id)}-phone">${esc(Q.phone)}</label>
        <input id="${attr(id)}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="${attr(Q.phonePlaceholder)}" required>
      </div>
    </div>

    <div data-qf-error hidden></div>
    <button class="btn btn--primary btn--block btn--lg" type="submit">${esc(Q.submit)}</button>
    <p class="qf__note">${esc(Q.note)}</p>
  </form>

  <div class="qf__done fade" data-qf-done hidden>
    <div class="qf__done__ico">✓</div>
    <h2 class="h3">${esc(Q.sentTitle)}</h2>
    <p class="muted" style="max-width:44ch">${esc(Q.sentText)}</p>
    <div class="row" style="justify-content:center">
      <a class="btn btn--wa" data-qf-wa href="${attr(S.whatsappLink())}" target="_blank" rel="noopener">${ICON.whatsapp} ${esc(T.cta.whatsapp)}</a>
      <a class="btn btn--ghost" href="${attr(S.telLink)}">${ICON.phone} ${esc(S.PHONE)}</a>
    </div>
    <button class="tlink" type="button" data-qf-reset style="background:none;border:0;cursor:pointer;color:var(--accent)">${esc(Q.again)}</button>
  </div>`;
}

// Wire a rendered form. Called by the router after each render.
export function wireQuoteForms(root, T) {
  root.querySelectorAll("[data-quote-form]").forEach((form) => {
    const Q = T.quote;
    const scope = form.parentElement;
    const done = scope.querySelector("[data-qf-done]");
    const errBox = form.querySelector("[data-qf-error]");
    const sizeSel = form.querySelector("[data-size]");
    const sizeLabel = form.querySelector("[data-size-label]");

    // Home / Office switch also swaps the size options.
    form.querySelectorAll("[data-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const kind = btn.dataset.type;
        form.querySelectorAll("[data-type]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        sizeLabel.textContent = kind === "office" ? Q.officeSize : Q.homeSize;
        sizeSel.innerHTML = `<option value="">${Q.select}</option>`
          + Q.sizes[kind].map((label, i) => `<option value="${EN_SIZES[kind][i]}">${label}</option>`).join("");
        form.dataset.kind = kind;
      });
    });

    const showError = (msg) => { errBox.hidden = false; errBox.className = "qf__err"; errBox.textContent = msg; };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      errBox.hidden = true;
      const data = Object.fromEntries(new FormData(form).entries());
      let bad = false;
      ["service", "area", "name", "phone"].forEach((k) => {
        const el = form.elements[k];
        const empty = !String(data[k] || "").trim();
        el.closest(".field")?.classList.toggle("field--bad", empty);
        if (empty) bad = true;
      });
      if (bad) return showError(Q.required);

      data.kind = form.dataset.kind || "home";
      const wa = S.whatsappLink(data);

      if (SUBMIT_URL) {
        const btn = form.querySelector('[type="submit"]');
        const label = btn.textContent;
        btn.disabled = true; btn.textContent = Q.sending;
        try {
          const res = await fetch(SUBMIT_URL, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
          if (!res.ok) throw new Error("bad response");
        } catch {
          btn.disabled = false; btn.textContent = label;
          window.open(wa, "_blank", "noopener");
          return;
        }
        btn.disabled = false; btn.textContent = label;
      } else {
        // No endpoint configured: hand the request to WhatsApp, already filled in.
        window.open(wa, "_blank", "noopener");
      }

      scope.querySelector("[data-qf-wa]")?.setAttribute("href", wa);
      form.hidden = true;
      if (done) { done.hidden = false; done.scrollIntoView({ block: "center", behavior: "smooth" }); }
    });

    scope.querySelector("[data-qf-reset]")?.addEventListener("click", () => {
      form.reset(); form.hidden = false;
      if (done) done.hidden = true;
      form.querySelectorAll(".field--bad").forEach((f) => f.classList.remove("field--bad"));
      form.scrollIntoView({ block: "center", behavior: "smooth" });
    });
  });
}
