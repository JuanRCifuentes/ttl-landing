export const locales = ["es", "en", "fr", "pt"] as const;
export type Lang = (typeof locales)[number];

/** Spanish is served without a URL prefix; every other locale lives under /<lang>/. */
export const defaultLang: Lang = "es";

/** Locales whose translations live in `<lang>/` subfolders next to the Spanish content. */
export const translatedLocales = locales.filter((l) => l !== defaultLang);

/** `dateLocale` formats dates; Spanish keeps es-ES, the format the site used before i18n. */
export const localeInfo: Record<Lang, { label: string; short: string; bcp47: string; og: string; dateLocale: string }> = {
  es: { label: "Español", short: "ES", bcp47: "es-CO", og: "es_CO", dateLocale: "es-ES" },
  en: { label: "English", short: "EN", bcp47: "en-US", og: "en_US", dateLocale: "en-US" },
  fr: { label: "Français", short: "FR", bcp47: "fr-FR", og: "fr_FR", dateLocale: "fr-FR" },
  pt: { label: "Português", short: "PT", bcp47: "pt-BR", og: "pt_BR", dateLocale: "pt-BR" },
};

export function isLang(value: string | undefined): value is Lang {
  return locales.includes(value as Lang);
}

/** Detect the locale from the first path segment (`/en/about` → `en`). */
export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split("/");
  return isLang(first) ? first : defaultLang;
}

/** Frontmatter dates are parsed as UTC midnight, so format in UTC to show the date as written. */
export function formatDate(date: Date, lang: Lang, month: "long" | "short" = "long"): string {
  return date.toLocaleDateString(localeInfo[lang].dateLocale, { year: "numeric", month, day: "numeric", timeZone: "UTC" });
}
