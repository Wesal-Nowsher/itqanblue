// Every business detail lives here. Change it once and the whole site updates.
export const BRAND = "Itqan Blue";
export const LEGAL_SUFFIX = "Cleaning Services LLC";
export const COMPANY = "Itqan Blue Cleaning Services LLC";
export const BRAND_AR = "إتقان بلو";
export const COMPANY_AR = "إتقان بلو لخدمات التنظيف ذ.م.م";

export const CITY = "Abu Dhabi";
export const CITY_AR = "أبو ظبي";
export const LOCATION = "Abu Dhabi, UAE";
export const LOCATION_AR = "أبو ظبي، الإمارات العربية المتحدة";

export const PHONE = "+971 54 728 4556";
export const PHONE_TEL = "+971547284556";
export const WHATSAPP = "971547284556";

export const HOURS = "Open 7 days a week, 7am - 10pm";
export const HOURS_AR = "مفتوح 7 أيام في الأسبوع، من 7 صباحاً إلى 10 مساءً";
export const PAYMENT = "Card, bank transfer or cash";
export const PAYMENT_AR = "بطاقة أو تحويل بنكي أو نقداً";

export const PROPERTY_TYPES = ["Villa", "Apartment", "Office", "Shop / Commercial", "Other"];

// Service order in the nav, footer and quote dropdown.
export const SERVICE_ORDER = [
  "villa-cleaning", "apartment-cleaning", "office-cleaning", "maids-services", "deep-cleaning",
  "sanitizing-disinfecting", "sofa-cleaning", "carpet-cleaning", "window-cleaning",
];

export function whatsappLink(form) {
  const msg = form
    ? `Hello, I'd like a quotation.\nName: ${form.name || "-"}\nService: ${form.service || "-"}\nSize: ${form.size || "-"}\nArea: ${form.area || "-"}\nDate: ${form.date || "-"}\nPhone: ${form.phone || "-"}`
    : "Hello, I'd like a cleaning quotation.";
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}
export const telLink = `tel:${PHONE_TEL}`;
