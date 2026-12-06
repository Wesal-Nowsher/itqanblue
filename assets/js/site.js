// All business details live here - edit once and the whole site updates.
export const BRAND = "Itqan Blue";
export const LEGAL_SUFFIX = "Cleaning Services LLC";
export const CITY = "Abu Dhabi";
export const LOCATION = "Abu Dhabi, UAE";
export const PHONE = "+971 54 728 4556";
export const PHONE_TEL = "+971547284556";
export const WHATSAPP = "971547284556";          // country code + number, no "+"

// Area order matches AREA_INFO in content/pages.js.
export const AREAS = [
  "Al Reem Island", "Al Raha Beach", "Al Maryah Island", "Corniche", "Masdar City", "Saadiyat Island",
  "Al Bateen", "Al Mushrif", "Khalifa City", "Yas Island", "Al Reef", "Mohammed Bin Zayed City",
];

export const SERVICES = [
  { slug: "villa", name: "Villa Cleaning" },
  { slug: "apartment", name: "Apartment Cleaning" },
  { slug: "office", name: "Office Cleaning" },
  { slug: "maids", name: "Maids Services" },
  { slug: "deep", name: "Deep Cleaning" },
  { slug: "sanitizing", name: "Sanitizing & Disinfecting" },
  { slug: "sofa", name: "Sofa Cleaning" },
  { slug: "carpet", name: "Carpet Cleaning" },
  { slug: "window", name: "Window Cleaning" },
];

// The business object every component reads, in the page's language.
export function business(lang, T) {
  return {
    lang,
    name: BRAND,
    suffix: LEGAL_SUFFIX,
    company: T.business.company(BRAND),
    address: T.business.address,
    hours: T.business.hours,
    payment: T.business.payment,
    tagline: T.business.tagline,
    phone: PHONE,
    phoneTel: PHONE_TEL,
    whatsapp: WHATSAPP,
  };
}

export function whatsappLink(form, number = WHATSAPP) {
  const msg = form
    ? `Hello, I'd like a quotation.\nName: ${form.name}\nService: ${form.service}\nProperty: ${form.property || "-"}\nArea: ${form.area || "-"}\nDate: ${form.date || "-"}\nNotes: ${form.notes || "-"}`
    : "Hello, I'd like a cleaning quotation.";
  return `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
}

// No backend on this static site. Set SUBMIT_URL to your own endpoint to receive quotes by
// POST; until then a submission hands the filled-in request to WhatsApp.
export const SUBMIT_URL = "";

export async function submitQuote(form) {
  if (!SUBMIT_URL) { window.open(whatsappLink(form), "_blank", "noopener"); return; }
  const res = await fetch(SUBMIT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(form),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.ok === false) throw new Error(json.error || "Something went wrong. Please try WhatsApp.");
}
